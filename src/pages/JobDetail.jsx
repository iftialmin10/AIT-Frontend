import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function JobDetail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [applying, setApplying] = useState(false);
  const [err, setErr] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.jobs
      .get(id)
      .then(setJob)
      .catch(() => setJob(null));
  }, [id]);

  const deadlinePassed =
    job?.application_deadline &&
    new Date(job.application_deadline) < new Date();

  async function handleApply(e) {
    e.preventDefault();
    if (user?.role !== "talent") return;
    setApplying(true);
    setErr("");
    try {
      await api.jobs.apply(id, coverLetter);
      navigate("/");
    } catch (e) {
      setErr(e.message);
    } finally {
      setApplying(false);
    }
  }

  if (!job) return <div className="p-4 text-slate-500">Loading...</div>;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-4 py-3">
        <Link to="/" className="text-slate-800 hover:underline">
          ← Back to jobs
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded border border-slate-200 p-6">
          <h1 className="text-xl font-semibold text-slate-800">{job.title}</h1>
          <p className="text-slate-600 mt-1">
            {job.company} · {job.location || "Remote"}
          </p>
          {job.tech_stack && (
            <p className="text-sm text-slate-500 mt-1">
              Tech: {job.tech_stack}
            </p>
          )}
          {job.application_deadline && (
            <p className="text-sm text-slate-500 mt-1">
              Deadline: {new Date(job.application_deadline).toLocaleString()}
              {deadlinePassed && (
                <span className="text-red-600 ml-1">(Passed)</span>
              )}
            </p>
          )}
          {job.salary_min && (
            <p className="text-sm text-slate-500 mt-1">
              ${job.salary_min?.toLocaleString()} – $
              {job.salary_max?.toLocaleString()}
            </p>
          )}
          <div className="mt-4 prose prose-sm text-slate-700">
            <p className="whitespace-pre-wrap">{job.description}</p>
            {job.requirements && (
              <>
                <h3 className="font-medium mt-4">Requirements</h3>
                <p className="whitespace-pre-wrap">{job.requirements}</p>
              </>
            )}
          </div>

          {user?.role === "talent" && (
            <div className="mt-6 pt-4 border-t border-slate-200">
              {deadlinePassed ? (
                <p className="text-slate-500">
                  Application deadline has passed. Apply button is disabled.
                </p>
              ) : (
                <form onSubmit={handleApply}>
                  <textarea
                    placeholder="Cover letter (optional)"
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800 min-h-[80px]"
                  />
                  {err && <p className="text-sm text-red-600 mt-1">{err}</p>}
                  <button
                    type="submit"
                    disabled={applying}
                    className="mt-2 px-4 py-2 bg-slate-800 text-white rounded font-medium disabled:opacity-50"
                  >
                    {applying ? "Applying..." : "Apply"}
                  </button>
                </form>
              )}
            </div>
          )}

          {user?.role === "employer" && job.posted_by === user.id && (
            <div className="mt-4 flex gap-4">
              <Link
                to={`/jobs/${id}/edit`}
                className="text-sm text-slate-600 hover:underline"
              >
                Edit job
              </Link>
              <Link
                to={`/jobs/${id}/applicants`}
                className="text-sm text-slate-600 hover:underline"
              >
                View applicants
              </Link>
              <Link
                to={`/jobs/${id}/matched`}
                className="text-sm text-slate-600 hover:underline"
              >
                Top matched talents
              </Link>
            </div>
          )}

          {!user && (
            <p className="mt-4 text-sm text-slate-600">
              <Link to="/login" className="underline">
                Login
              </Link>{" "}
              as Talent to apply.
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
