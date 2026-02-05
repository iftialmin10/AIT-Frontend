import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function TalentsMatched() {
  const { id: jobId } = useParams();
  const [talents, setTalents] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!jobId) {
      setLoading(false);
      return;
    }
    api.jobs
      .get(jobId)
      .then(setJob)
      .catch(() => setJob(null));
    api.talents
      .matched(jobId)
      .then(({ talents: t }) => setTalents(t))
      .catch(() => setTalents([]))
      .finally(() => setLoading(false));
  }, [jobId]);

  if (user?.role !== "employer") {
    return (
      <div className="p-4">
        <p className="text-slate-600">
          Employers only. <Link to="/">Back</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-4 py-3">
        <Link
          to={jobId ? `/jobs/${jobId}` : "/"}
          className="text-slate-800 hover:underline"
        >
          ← Back
        </Link>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        <h1 className="text-lg font-semibold text-slate-800 mb-4">
          Top Matched Talents {job && `— ${job.title}`}
        </h1>

        {loading ? (
          <p className="text-slate-500">Loading...</p>
        ) : talents.length === 0 ? (
          <p className="text-slate-500">
            No talents found. Add a job to see matches.
          </p>
        ) : (
          <ul className="space-y-3">
            {talents.map((t) => (
              <li
                key={t.id}
                className="bg-white rounded border border-slate-200 p-4 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium text-slate-800">{t.name}</p>
                  <p className="text-sm text-slate-600">{t.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-slate-800">
                    {t.match_score}
                  </p>
                  <p className="text-xs text-slate-500">AI match score</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
