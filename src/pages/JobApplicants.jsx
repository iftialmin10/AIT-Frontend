import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function JobApplicants() {
  const { id } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [job, setJob] = useState(null);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteMsg, setInviteMsg] = useState("");
  const [inviting, setInviting] = useState(false);
  const [err, setErr] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    api.jobs
      .get(id)
      .then(setJob)
      .catch(() => setJob(null));
    api.jobs
      .applications(id)
      .then(setApplicants)
      .catch(() => setApplicants([]));
  }, [id]);

  if (user?.role !== "employer") {
    return (
      <div className="p-4">
        <p className="text-slate-600">
          Employers only. <Link to="/">Back</Link>
        </p>
      </div>
    );
  }

  async function handleInvite(e) {
    e.preventDefault();
    setErr("");
    setInviting(true);
    try {
      await api.jobs.invite(id, inviteEmail, inviteMsg);
      setInviteEmail("");
      setInviteMsg("");
    } catch (e) {
      setErr(e.message);
    } finally {
      setInviting(false);
    }
  }

  const deadlinePassed =
    job?.application_deadline &&
    new Date(job.application_deadline) < new Date();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-4 py-3">
        <Link to={`/jobs/${id}`} className="text-slate-800 hover:underline">
          ← Back to job
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-lg font-semibold text-slate-800 mb-4">
          Applicants {job && `— ${job.title}`}
        </h1>
        <Link
          to={`/jobs/${id}/matched`}
          className="text-sm text-slate-600 hover:underline mb-4 inline-block"
        >
          View top matched talents
        </Link>

        <div className="bg-white rounded border border-slate-200 p-4 mb-6">
          <h2 className="font-medium text-slate-800 mb-2">Invite talent</h2>
          {deadlinePassed ? (
            <p className="text-sm text-slate-500">
              Application deadline has passed. Invitations are disabled.
            </p>
          ) : (
            <form onSubmit={handleInvite} className="space-y-2">
              <input
                type="email"
                placeholder="Talent email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
                required
              />
              <textarea
                placeholder="Message (optional)"
                value={inviteMsg}
                onChange={(e) => setInviteMsg(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800 min-h-[60px]"
              />
              {err && <p className="text-sm text-red-600">{err}</p>}
              <button
                type="submit"
                disabled={inviting}
                className="px-4 py-2 bg-slate-800 text-white rounded font-medium disabled:opacity-50"
              >
                {inviting ? "Inviting..." : "Invite"}
              </button>
            </form>
          )}
        </div>

        <div className="space-y-3">
          {applicants.length === 0 ? (
            <p className="text-slate-500">No applicants yet.</p>
          ) : (
            applicants.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded border border-slate-200 p-4"
              >
                <p className="font-medium text-slate-800">{a.talent_name}</p>
                <p className="text-sm text-slate-600">{a.talent_email}</p>
                <p className="text-sm text-slate-500 mt-1">
                  Source: {a.source === "invitation" ? "Invitation" : "Manual"}
                </p>
                <p className="text-sm text-slate-500">Status: {a.status}</p>
                {a.cover_letter && (
                  <p className="text-sm text-slate-600 mt-2">
                    {a.cover_letter}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
