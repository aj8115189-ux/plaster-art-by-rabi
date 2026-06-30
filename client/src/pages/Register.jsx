import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-px mx-auto max-w-md py-20">
      <div className="text-center mb-10">
        <span className="eyebrow justify-center">Join the studio</span>
        <h1 className="mt-3 text-3xl font-medium">Create your account</h1>
      </div>

      <form onSubmit={handleSubmit} className="card-relief p-8 flex flex-col gap-5">
        <div>
          <label className="field-label">Full name</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field-input" placeholder="Your name" />
        </div>
        <div>
          <label className="field-label">Email</label>
          <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field-input" placeholder="you@example.com" />
        </div>
        <div>
          <label className="field-label">Phone</label>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="field-input" placeholder="03xx xxxxxxx" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="field-label">Password</label>
            <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="field-input" placeholder="••••••••" />
          </div>
          <div>
            <label className="field-label">Confirm</label>
            <input type="password" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} className="field-input" placeholder="••••••••" />
          </div>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary mt-1">
          {loading ? "Creating account..." : "Create account"}
        </button>
        <p className="text-center text-sm text-clay-muted">
          Already have an account? <Link to="/login" className="text-bronze-dark underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
