import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api.jobs
      .list({ q: q || undefined })
      .then(({ jobs: data, total: t }) => {
        if (!cancelled) {
          setJobs(data);
          setTotal(t);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [q]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-lg font-semibold text-slate-800">
          TalentX
        </Link>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-slate-600">
                {user.name} ({user.role})
              </span>
              {user.role === "employer" && (
                <Link
                  to="/jobs/new"
                  className="text-sm px-3 py-1 bg-slate-800 text-white rounded"
                >
                  Post Job
                </Link>
              )}
              {user.role === "talent" && (
                <Link
                  to="/invitations"
                  className="text-sm text-slate-600 hover:text-slate-800"
                >
                  Invitations
                </Link>
              )}
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  window.location.reload();
                }}
                className="text-sm text-slate-600 hover:text-slate-800"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-slate-600 hover:text-slate-800"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm px-3 py-1 bg-slate-800 text-white rounded"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-4">
          <input
            type="search"
            placeholder="Search jobs..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded text-slate-800"
          />
        </div>

        {loading ? (
          <p className="text-slate-500">Loading...</p>
        ) : (
          <ul className="space-y-3">
            {jobs.map((job) => (
              <li
                key={job.id}
                className="bg-white rounded border border-slate-200 p-4"
              >
                <Link to={`/jobs/${job.id}`} className="block">
                  <h3 className="font-medium text-slate-800">{job.title}</h3>
                  <p className="text-sm text-slate-600">
                    {job.company} · {job.location || "Remote"}
                  </p>
                  {job.tech_stack && (
                    <p className="text-sm text-slate-500">{job.tech_stack}</p>
                  )}
                  {job.salary_min && (
                    <p className="text-sm text-slate-500 mt-1">
                      ${job.salary_min?.toLocaleString()} – $
                      {job.salary_max?.toLocaleString()}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {!loading && jobs.length === 0 && (
          <p className="text-slate-500 text-center py-8">No jobs found.</p>
        )}
      </main>
    </div>
  );
}
