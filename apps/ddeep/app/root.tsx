import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { LinksFunction, MetaFunction } from "react-router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ContactModalProvider } from "./context/ContactModalContext";
import "./app.css";

export const links: LinksFunction = () => [
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
];

export const meta: MetaFunction = () => {
  return [
    { title: "D DEEP Cleaning Services | Deep Cleaning in Manchester & Greater Manchester" },
    { name: "description", content: "Professional deep cleaning across Manchester & Greater Manchester. End of tenancy, office, carpet & oven cleaning. Fully insured, vetted teams." },
    { name: "robots", content: "index, follow" },
    { rel: "canonical", href: "https://www.ddeepcleaningservices.com/" },
    { property: "og:title", content: "D DEEP Cleaning Services | Deep Cleaning in Manchester & Greater Manchester" },
    { property: "og:description", content: "Professional deep cleaning across Manchester & Greater Manchester. End of tenancy, office, carpet & oven cleaning." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://www.ddeepcleaningservices.com/" },
    { property: "og:site_name", content: "D Deep Cleaning Services" },
  ];
};

export default function App() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <ContactModalProvider>
          <Navbar />
          <Outlet />
          <Footer />
        </ContactModalProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
