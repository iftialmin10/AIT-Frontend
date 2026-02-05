import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";
import JobNew from "./pages/JobNew";
import JobEdit from "./pages/JobEdit";
import JobApplicants from "./pages/JobApplicants";
import Invitations from "./pages/Invitations";
import TalentsMatched from "./pages/TalentsMatched";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/jobs/new" element={<JobNew />} />
          <Route path="/jobs/:id/applicants" element={<JobApplicants />} />
          <Route path="/jobs/:id/matched" element={<TalentsMatched />} />
          <Route path="/jobs/:id/edit" element={<JobEdit />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/invitations" element={<Invitations />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
