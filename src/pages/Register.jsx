import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("talent");
  const [skills, setSkills] = useState("");
  const [err, setErr] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await register(email, password, name, role, skills);
      navigate("/");
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-sm p-6 bg-white rounded-lg shadow border border-slate-200">
        <h1 className="text-xl font-semibold text-slate-800 mb-4">
          TalentX — Sign Up
        </h1>
        <p className="text-sm text-slate-600 mb-4">
          Create an account and select your role:
        </p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
            required
          />
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
            required
          />
          <div>
            <label className="block text-sm text-slate-600 mb-1">I am a</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
            >
              <option value="employer">Employer</option>
              <option value="talent">Talent</option>
            </select>
          </div>
          {role === "talent" && (
            <input
              placeholder="Skills (comma-separated, for AI matching)"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded text-slate-800"
            />
          )}
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button
            type="submit"
            className="w-full py-2 bg-slate-800 text-white rounded font-medium"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-3 text-sm text-slate-600">
          Have an account?{" "}
          <Link to="/login" className="text-slate-800 underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
