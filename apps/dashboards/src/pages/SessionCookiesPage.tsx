import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { Cookie, Upload, Trash2, RefreshCw } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://core.franciscodes.com';

interface SessionCookie {
  id: number;
  name: string;
  domain: string;
  path: string;
  http_only: boolean;
  secure: boolean;
  same_site: string;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
}

export default function SessionCookiesPage() {
  const [cookies, setCookies] = useState<SessionCookie[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/api/session-cookies/`);
      setCookies(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      setMessage('Could not load session cookies.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleUpload = async (file: File) => {
    setUploading(true);
    setMessage(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const payload = Array.isArray(parsed) ? parsed : (parsed.cookies || parsed);
      const res = await axios.post(`${API_BASE}/api/session-cookies/`, payload);
      setMessage(`Uploaded: ${res.data.created || 0} new, ${res.data.updated || 0} updated.`);
      await load();
    } catch (e) {
      setMessage('Upload failed — check the file is a valid cookie JSON export.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`${API_BASE}/api/session-cookies/${id}/`);
      setCookies((prev) => prev.filter((c) => c.id !== id));
    } catch (e) {
      setMessage('Could not delete cookie.');
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Cookie className="w-6 h-6 text-blue-600" />
          <h1 className="text-2xl font-bold">Session Cookies</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={load}
            className="flex items-center gap-1 px-3 py-2 text-sm rounded-lg border border-slate-200 hover:bg-slate-50"
          >
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-1 px-3 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Upload className="w-4 h-4" /> {uploading ? 'Uploading…' : 'Upload cookies'}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,.txt"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUpload(f); }}
          />
        </div>
      </div>

      {message && (
        <div className="mb-4 px-4 py-2 rounded-lg bg-blue-50 text-blue-800 text-sm">{message}</div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left px-4 py-3">Name</th>
              <th className="text-left px-4 py-3">Domain</th>
              <th className="text-left px-4 py-3">Path</th>
              <th className="text-left px-4 py-3">Expiry</th>
              <th className="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-400">Loading…</td></tr>
            ) : cookies.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-400">No session cookies stored yet.</td></tr>
            ) : cookies.map((c) => (
              <tr key={c.id} className="border-t border-slate-100">
                <td className="px-4 py-3 font-medium text-slate-800">{c.name}</td>
                <td className="px-4 py-3 text-slate-600">{c.domain}</td>
                <td className="px-4 py-3 text-slate-500">{c.path}</td>
                <td className="px-4 py-3 text-slate-500">
                  {c.expires_at ? new Date(c.expires_at).toLocaleDateString() : 'Session'}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="inline-flex items-center gap-1 text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" /> Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
