const API_BASE = "/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = res.status === 204 ? {} : await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

export const api = {
  auth: {
    login: (email, password) =>
      request("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    register: (email, password, name, role, skills) =>
      request("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password, name, role, skills }),
      }),
    me: () => request("/auth/me"),
  },
  jobs: {
    list: (params) => {
      const q = new URLSearchParams(params).toString();
      return request(`/jobs${q ? `?${q}` : ""}`);
    },
    get: (id) => request(`/jobs/${id}`),
    create: (data) =>
      request("/jobs", { method: "POST", body: JSON.stringify(data) }),
    update: (id, data) =>
      request(`/jobs/${id}`, { method: "PUT", body: JSON.stringify(data) }),
    delete: (id) => request(`/jobs/${id}`, { method: "DELETE" }),
    apply: (id, coverLetter) =>
      request(`/jobs/${id}/apply`, {
        method: "POST",
        body: JSON.stringify({ cover_letter: coverLetter }),
      }),
    applications: (id) => request(`/jobs/${id}/applications`),
    invite: (id, talentEmail, message) =>
      request(`/jobs/${id}/invite`, {
        method: "POST",
        body: JSON.stringify({ talent_email: talentEmail, message }),
      }),
  },
  talents: {
    matched: (jobId) => request(`/talents/matched?job_id=${jobId}`),
  },
  invitations: {
    list: () => request("/invitations"),
    accept: (id) => request(`/invitations/${id}/accept`, { method: "POST" }),
    decline: (id) => request(`/invitations/${id}/decline`, { method: "POST" }),
  },
};
