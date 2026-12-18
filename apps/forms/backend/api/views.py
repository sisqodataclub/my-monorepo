# api/views.py
import os
import re
import stripe
from datetime import timedelta



from rest_framework.response import Response
from .bigquery_client import fetch_ga4_funnel



from django.contrib.auth.models import User
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.utils import timezone
from django.db.models import Sum, Count
from django.views.decorators.csrf import csrf_exempt
from django.views.generic import TemplateView
from django.conf import settings
from django.core.cache import cache

from rest_framework import generics, permissions, status
from rest_framework.exceptions import PermissionDenied
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.throttling import ScopedRateThrottle

from .models import Note, Blog, Booking, ContactMessage, Comment, BookingSnapshot
from .serializers import (
    NoteSerializer, BlogSerializer, UserSerializer, UserCreateSerializer,
    ContactMessageSerializer, CommentSerializer, BookingSerializer, BookingSnapshotSerializer
)

# 🌟 IMPORT CELERY TASKS
from .tasks import send_async_email, refresh_uk_economy_cache

stripe.api_key = os.environ.get("STRIPE_SECRET_KEY")

# ==========================================
# DASHBOARD & KPIs
# ==========================================
class KPIDashboardView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        now = timezone.now()

        # 1. This Year
        start_of_year = now.replace(month=1, day=1, hour=0, minute=0, second=0, microsecond=0)
        year_qs = Booking.objects.filter(created_at__gte=start_of_year)
        year_revenue = year_qs.aggregate(total=Sum('total'))['total'] or 0
        year_count = year_qs.count()

        # 2. This Month
        start_of_month = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
        month_qs = Booking.objects.filter(created_at__gte=start_of_month)
        month_revenue = month_qs.aggregate(total=Sum('total'))['total'] or 0
        month_count = month_qs.count()

        # 3. This Week (Starting Monday)
        start_of_week = (now - timedelta(days=now.weekday())).replace(hour=0, minute=0, second=0, microsecond=0)
        week_qs = Booking.objects.filter(created_at__gte=start_of_week)
        week_revenue = week_qs.aggregate(total=Sum('total'))['total'] or 0
        week_count = week_qs.count()

        kpi_data = [
            {"id": "year", "title": "This Year", "revenue": f"£{year_revenue:,.2f}", "bookings": year_count},
            {"id": "month", "title": "This Month", "revenue": f"£{month_revenue:,.2f}", "bookings": month_count},
            {"id": "week", "title": "This Week", "revenue": f"£{week_revenue:,.2f}", "bookings": week_count}
        ]
        return Response(kpi_data)

class ReactAppView(TemplateView):
    template_name = "index.html"

# ==========================================
# CONTACT MESSAGES
# ==========================================
class ContactMessageListCreate(generics.ListCreateAPIView):
    queryset = ContactMessage.objects.all().order_by('-created')
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'contact_limit'

    def perform_create(self, serializer):
        author = self.request.user if self.request.user.is_authenticated else None
        contact_message = serializer.save(author=author)

        total_quote = None
        match = re.search(r'£(\d+(?:\.\d+)?)', contact_message.message)
        if match:
            total_quote = match.group(1)

        latest_booking = Booking.objects.filter(email=contact_message.email).order_by('-created_at').first()
        booking_items = latest_booking.quantities if latest_booking else None

        context = {
            'contact': contact_message,
            'booking_items': booking_items,
            'total_quote': total_quote,
            'phone': getattr(latest_booking, 'phone', None) if latest_booking else None,
            'parking': getattr(latest_booking, 'parking', None) if latest_booking else None,
            'furnished': getattr(latest_booking, 'furnished_status', None) if latest_booking else None,
            'booking_id': latest_booking.id if latest_booking else None,
        }

        subject = 'Enquiry Confirmation!'
        html_message = render_to_string('thankyou.html', context)
        plain_message = strip_tags(html_message)

        send_async_email.delay(
            subject=subject,
            message=plain_message,
            recipient_list=[contact_message.email, 'francis@dataclubcenter.com'],
            html_message=html_message
        )

@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
@authentication_classes([])
def contact_view(request):
    name = request.data.get("name")
    email = request.data.get("email")
    message = request.data.get("message")

    try:
        send_async_email.delay(
            subject=f"New Contact Form Submission from {name}",
            message=f"You have a new inquiry!\n\nName: {name}\nEmail: {email}\n\nMessage:\n{message}",
            recipient_list=["francis@dataclubcenter.com"],
        )

        if email:
            send_async_email.delay(
                subject="Thank you for contacting Ddeep Cleaning Services!",
                message=f"Hi {name},\n\nThank you for reaching out! We have received your message and will get back to you as soon as possible with a quote.\n\nYour message:\n{message}\n\nBest regards,\nDdeep Cleaning Services",
                recipient_list=[email],
            )

        return Response({"message": "Emails are being sent in the background."}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# ==========================================
# NOTES
# ==========================================
class NoteListCreate(generics.ListCreateAPIView):
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Note.objects.filter(author=self.request.user)

    def perform_create(self, serializer):
        note = serializer.save(author=self.request.user)
        try:
            subject = 'New Note Created'
            html_message = render_to_string('quote.html', {
                'name': self.request.user.get_full_name() or self.request.user.username,
                'email': self.request.user.email,
                'note_title': note.title,
                'note_content': note.content,
            })
            plain_message = strip_tags(html_message)

            send_async_email.delay(
                subject=subject,
                message=plain_message,
                recipient_list=[self.request.user.email, 'francis@dataclubcenter.com'],
                html_message=html_message
            )
        except Exception as e:
            print(f"Failed to queue email: {e}")

class NoteDelete(generics.DestroyAPIView):
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Note.objects.filter(author=self.request.user)

# ==========================================
# BLOGS & COMMENTS
# ==========================================
class BlogListCreate(generics.ListCreateAPIView):
    serializer_class = BlogSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = Blog.objects.prefetch_related('blocks', 'comments').all()
        author_id = self.request.query_params.get('author')
        tag = self.request.query_params.get('tag')

        if author_id:
            queryset = queryset.filter(author__id=author_id)
        if tag:
            queryset = queryset.filter(tag__icontains=tag)

        return queryset

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

class BlogRetrieveUpdateDestroy(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = BlogSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        return Blog.objects.prefetch_related('blocks', 'comments').all()

    def perform_update(self, serializer):
        if self.request.user != self.get_object().author:
            raise PermissionDenied("Cannot edit another user's blog.")
        serializer.save()

    def perform_destroy(self, instance):
        if self.request.user != instance.author:
            raise PermissionDenied("Cannot delete another user's blog.")
        instance.delete()

class CommentListCreate(generics.ListCreateAPIView):
    serializer_class = CommentSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Comment.objects.filter(blog_id=self.kwargs["pk"])

    def perform_create(self, serializer):
        blog = Blog.objects.get(pk=self.kwargs["pk"])
        user = self.request.user if self.request.user.is_authenticated else None
        guest_label = f"Guest {timezone.now():%Y-%m-%d %H:%M}" if not user else ""
        serializer.save(blog=blog, author=user, guest_name=guest_label)

# ==========================================
# USERS
# ==========================================
class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]

class CurrentUserView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserCreateSerializer(request.user)
        return Response(serializer.data)

# ==========================================
# BOOKINGS & PAYMENTS
# ==========================================
class BookingCreateView(generics.CreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [AllowAny]
    authentication_classes = []
    queryset = Booking.objects.all()

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'booking_limit'

@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
@authentication_classes([])
def booking_snapshot(request):
    session_id = request.data.get("session_id")
    if not session_id:
        return Response({"error": "session_id is required"}, status=400)

    snapshot = BookingSnapshot.objects.filter(session_id=session_id, is_final=False).last()

    if snapshot:
        serializer = BookingSnapshotSerializer(snapshot, data=request.data, partial=True)
    else:
        serializer = BookingSnapshotSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"status": "saved", "snapshot_id": serializer.instance.id}, status=200)

    return Response(serializer.errors, status=400)

@csrf_exempt
@api_view(["POST"])
@permission_classes([AllowAny])
@authentication_classes([])
def payment_link(request):
    try:
        total = request.data.get("total")
        if not total:
            return Response({"error": "Total is required"}, status=400)

        amount = int(float(total) * 100)

        session = stripe.checkout.Session.create(
            success_url="http://localhost:3000/success",
            cancel_url="http://localhost:3000/cancel",
            payment_method_types=["card"],
            line_items=[{
                "price_data": {
                    "currency": "gbp",
                    "unit_amount": amount,
                    "product_data": {"name": "Cleaning Booking Payment"},
                },
                "quantity": 1,
            }],
            mode="payment",
        )
        return Response({"paymentlink": session.url}, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# ==========================================
# UK ECONOMY DASHBOARD (EVENT-DRIVEN)
# ==========================================
from django.utils.decorators import method_decorator

@method_decorator(csrf_exempt, name='dispatch')
class UKEconomyDashboardView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        # 1. Instantly pull from memory (Zero wait time)
        cached_dashboard = cache.get("uk_economy_dashboard_data")
        
        if cached_dashboard:
            return Response(cached_dashboard, status=status.HTTP_200_OK)

        # 2. Failsafe: If cache is empty (e.g. Redis restarted), fire task and return loading state
        refresh_uk_economy_cache.delay()
        
        return Response({
            "status": "loading", 
            "message": "Dashboard data is syncing. Please refresh in a few seconds."
        }, status=status.HTTP_202_ACCEPTED)

# ==========================================
# AIRFLOW WEBHOOK (TRIGGERS CELERY TASK)
# ==========================================
@method_decorator(csrf_exempt, name='dispatch')
class SupersetRefreshWebhookView(APIView):
    """
    Airflow will hit this endpoint when a DAG completes to trigger a background 
    cache rebuild, keeping the dashboard 100% real-time and event-driven.
    """
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        # Simple Bearer Token security to prevent public spamming
        expected_token = os.environ.get("AIRFLOW_WEBHOOK_SECRET", "airflow-secret-key-123")
        auth_header = request.headers.get("Authorization", "")

        if auth_header != f"Bearer {expected_token}":
            return Response({"error": "Unauthorized"}, status=status.HTTP_403_FORBIDDEN)

        # Trigger the Celery background worker
        refresh_uk_economy_cache.delay()
        
        return Response({"message": "Cache rebuild triggered successfully"}, status=status.HTTP_202_ACCEPTED)








@api_view(['GET'])
@permission_classes([AllowAny]) # Allowing any for now so we can test it easily
def get_ecommerce_funnel(request):
    """
    API Endpoint: /api/ecommerce/funnel/
    Fetches the live GA4 conversion funnel from BigQuery.
    """
    result = fetch_ga4_funnel()
    
    if result['status'] == 'success':
        return Response(result['data'], status=200)
    else:
        return Response({"error": result['message']}, status=500)


# ==========================================
# SESSION COOKIES
# ==========================================
from .models import SessionCookie
from .serializers import SessionCookieSerializer
from datetime import datetime, timezone as dt_timezone


class SessionCookieListCreate(APIView):
    """GET: list cookie metadata (no raw values). POST: upload cookies."""
    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        qs = SessionCookie.objects.all()
        domain = request.query_params.get("domain")
        if domain:
            qs = qs.filter(domain__icontains=domain)
        data = SessionCookieSerializer(qs, many=True).data
        return Response(data, status=status.HTTP_200_OK)

    def post(self, request):
        payload = request.data
        # Accept either a JSON array of cookies or {"cookies": [...]}
        if isinstance(payload, dict) and "cookies" in payload:
            items = payload["cookies"]
        elif isinstance(payload, list):
            items = payload
        else:
            items = [payload]

        if not isinstance(items, list) or not items:
            return Response({"error": "No cookie data supplied"}, status=400)

        created = 0
        updated = 0
        for item in items:
            if not isinstance(item, dict):
                continue
            name = item.get("name")
            domain = item.get("domain")
            value = item.get("value")
            if not name or not domain or value is None:
                continue
            expires_raw = item.get("expirationDate") or item.get("expires_at")
            expires_at = None
            if expires_raw:
                try:
                    expires_at = datetime.fromtimestamp(float(expires_raw), tz=dt_timezone.utc)
                except (ValueError, TypeError, OSError):
                    expires_at = None
            defaults = {
                "value": value,
                "http_only": bool(item.get("httpOnly", False)),
                "secure": bool(item.get("secure", False)),
                "same_site": item.get("sameSite", "") or "",
                "expires_at": expires_at,
            }
            obj, was_created = SessionCookie.objects.update_or_create(
                name=name,
                domain=domain,
                path=item.get("path", "/") or "/",
                defaults=defaults,
            )
            if was_created:
                created += 1
            else:
                updated += 1

        return Response({
            "status": "ok",
            "created": created,
            "updated": updated,
        }, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)


class SessionCookieDelete(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def delete(self, request, pk):
        try:
            obj = SessionCookie.objects.get(pk=pk)
        except SessionCookie.DoesNotExist:
            return Response({"error": "Not found"}, status=404)
        obj.delete()
        return Response({"status": "deleted"}, status=200)
