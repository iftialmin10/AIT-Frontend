import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export default function JobNew() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [techStack, setTechStack] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [generating, setGenerating] = useState(false);
  const [err, setErr] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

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

  async function handleGenerateJD() {
    if (!title.trim()) return;
    setGenerating(true);
    setErr("");
    try {
      const { description: desc } = await api.jobs.generateDescription(
        title,
        techStack
      );
      setDescription(desc);
    } catch (e) {
      setErr(e.message);
    } finally {
      setGenerating(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      const job = await api.jobs.create({
        title,
        company,
        tech_stack: techStack || null,
        application_deadline: deadline || null,
        description,
      });
      navigate(`/jobs/${job.id}`);
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-4 py-3">
        <Link to="/" className="text-slate-800 hover:underline">
          ← Back
        </Link>
      </header>
      <main className="max-w-xl mx-auto px-4 py-6">
        <h1 className="text-lg font-semibold text-slate-800 mb-4">
          Create a Job
        </h1>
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
            placeholder="Tech stack (comma-separated, e.g. React, Node.js)"
            value={techStack}
            onChange={(e) => setTechStack(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
          />
          <div>
            <label className="block text-sm text-slate-600 mb-1">
              Application deadline
            </label>
            <input
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">
              Job description (use AI to generate)
            </label>
            <div className="flex gap-2 mb-2">
              <button
                type="button"
                onClick={handleGenerateJD}
                disabled={generating || !title.trim()}
                className="px-3 py-1 bg-slate-600 text-white rounded text-sm disabled:opacity-50"
              >
                {generating ? "Generating..." : "Generate with AI"}
              </button>
            </div>
            <textarea
              placeholder="Job description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800 min-h-[120px]"
            />
          </div>
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button
            type="submit"
            className="px-4 py-2 bg-slate-800 text-white rounded font-medium"
          >
            Post Job
          </button>
        </form>
      </main>
    </div>
  );
}
