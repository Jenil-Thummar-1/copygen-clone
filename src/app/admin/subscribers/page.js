"use client";
import { useEffect, useState } from "react";

export default function SubscribersAdminPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [key, setKey] = useState("");

  const fetchSubs = async (adminKey) => {
    setLoading(true);
    setErr("");

    try {
      const res = await fetch("/api/subscribers?key=" + encodeURIComponent(adminKey));
      const json = await res.json();

      if (!res.ok) throw new Error(json.message || "Failed");
      setData(json.data || []);
    } catch (e) {
      setErr(e.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const k = params.get("key");

    if (!k) {
      setErr("Access denied ❌ (key missing)");
      setLoading(false);
      return;
    }

    setKey(k);
    fetchSubs(k);
  }, []);

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-extrabold">Subscribers</h1>

          <button
            onClick={() => fetchSubs(key)}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
          >
            Refresh
          </button>
        </div>

        <p className="mt-2 text-gray-600">
          Total subscribers: <b>{data.length}</b>
        </p>

        {loading && <p className="mt-6">Loading...</p>}
        {err && <p className="mt-6 text-red-600">Error: {err}</p>}

        {!loading && !err && (
          <div className="mt-8 overflow-x-auto border rounded-2xl">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 border-b">
                <tr>
                  <th className="text-left p-4">#</th>
                  <th className="text-left p-4">Email</th>
                  <th className="text-left p-4">Subscribed At</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item, idx) => (
                  <tr key={item._id} className="border-b">
                    <td className="p-4">{idx + 1}</td>
                    <td className="p-4 font-medium">{item.email}</td>
                    <td className="p-4 text-gray-600">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
