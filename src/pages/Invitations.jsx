import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function Invitations() {
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    api.invitations
      .list()
      .then(setInvitations)
      .catch(() => setInvitations([]))
      .finally(() => setLoading(false));
  }, []);

  async function handleAccept(id) {
    try {
      await api.invitations.accept(id);
      setInvitations((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "accepted" } : i))
      );
    } catch (e) {
      alert(e.message);
    }
  }

  async function handleDecline(id) {
    try {
      await api.invitations.decline(id);
      setInvitations((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status: "declined" } : i))
      );
    } catch (e) {
      alert(e.message);
    }
  }

  if (user?.role !== "talent") {
    return (
      <div className="p-4">
        <p className="text-slate-600">
          Talents only. <Link to="/">Back</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-slate-800 hover:underline">
          ← Back to jobs
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-lg font-semibold text-slate-800 mb-4">
          Invitations
        </h1>

        {loading ? (
          <p className="text-slate-500">Loading...</p>
        ) : invitations.length === 0 ? (
          <p className="text-slate-500">No invitations.</p>
        ) : (
          <ul className="space-y-3">
            {invitations.map((inv) => (
              <li
                key={inv.id}
                className="bg-white rounded border border-slate-200 p-4"
              >
                <h3 className="font-medium text-slate-800">{inv.job_title}</h3>
                <p className="text-sm text-slate-600">
                  {inv.company} · from {inv.employer_name}
                </p>
                {inv.message && (
                  <p className="text-sm text-slate-600 mt-2">{inv.message}</p>
                )}
                <p className="text-sm text-slate-500 mt-1">
                  Status:{" "}
                  {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                </p>
                {inv.status === "pending" && (
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => handleAccept(inv.id)}
                      className="px-3 py-1 bg-slate-800 text-white rounded text-sm"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleDecline(inv.id)}
                      className="px-3 py-1 border border-slate-300 rounded text-sm text-slate-700"
                    >
                      Decline
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
