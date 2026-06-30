import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-px mx-auto max-w-md py-20">
      <div className="text-center mb-10">
        <span className="eyebrow justify-center">Welcome back</span>
        <h1 className="mt-3 text-3xl font-medium">Sign in to your account</h1>
      </div>

      <form onSubmit={handleSubmit} className="card-relief p-8 flex flex-col gap-5">
        <div>
          <label className="field-label">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="field-input"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="field-label">Password</label>
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="field-input"
            placeholder="••••••••"
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary mt-1">
          {loading ? "Signing in..." : "Sign in"}
        </button>
        <p className="text-center text-sm text-clay-muted">
          Don't have an account? <Link to="/register" className="text-bronze-dark underline">Create one</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
