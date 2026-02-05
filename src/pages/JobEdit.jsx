import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function JobEdit() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [techStack, setTechStack] = useState("");
  const [deadline, setDeadline] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [err, setErr] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.jobs
      .get(id)
      .then((job) => {
        setTitle(job.title);
        setCompany(job.company);
        setTechStack(job.tech_stack || "");
        setDeadline(
          job.application_deadline ? job.application_deadline.slice(0, 16) : ""
        );
        setLocation(job.location || "");
        setDescription(job.description || "");
        setRequirements(job.requirements || "");
        setSalaryMin(job.salary_min ? String(job.salary_min) : "");
        setSalaryMax(job.salary_max ? String(job.salary_max) : "");
      })
      .catch(() => navigate("/"));
  }, [id, navigate]);

  if (user?.role !== "employer") {
    return (
      <div className="p-4">
        <p className="text-slate-600">
          Employers only.{" "}
          <Link to="/" className="underline">
            Back
          </Link>
        </p>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await api.jobs.update(id, {
        title,
        company,
        tech_stack: techStack || null,
        application_deadline: deadline || null,
        location,
        description,
        requirements,
        salary_min: salaryMin ? parseInt(salaryMin, 10) : null,
        salary_max: salaryMax ? parseInt(salaryMax, 10) : null,
      });
      navigate(`/jobs/${id}`);
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-4 py-3">
        <Link to={`/jobs/${id}`} className="text-slate-800 hover:underline">
          ← Back
        </Link>
      </header>
      <main className="max-w-xl mx-auto px-4 py-6">
        <h1 className="text-lg font-semibold text-slate-800 mb-4">Edit Job</h1>
        <form
          onSubmit={handleSubmit}
          className="space-y-3 bg-white p-6 rounded border border-slate-200"
        >
          <input
            placeholder="Job title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
            required
          />
          <input
            placeholder="Company *"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
            required
          />
          <input
            placeholder="Tech stack (comma-separated)"
            value={techStack}
            onChange={(e) => setTechStack(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
          />
          <input
            type="datetime-local"
            placeholder="Application deadline"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
          />
          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800 min-h-[100px]"
          />
          <textarea
            placeholder="Requirements"
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800 min-h-[80px]"
          />
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min salary"
              value={salaryMin}
              onChange={(e) => setSalaryMin(e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-300 rounded text-slate-800"
            />
            <input
              type="number"
              placeholder="Max salary"
              value={salaryMax}
              onChange={(e) => setSalaryMax(e.target.value)}
              className="flex-1 px-3 py-2 border border-slate-300 rounded text-slate-800"
            />
          </div>
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button
            type="submit"
            className="px-4 py-2 bg-slate-800 text-white rounded font-medium"
          >
            Save
          </button>
        </form>
      </main>
    </div>
  );
}
