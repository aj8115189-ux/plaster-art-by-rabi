import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiPackage, FiHeart, FiSave } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

const Dashboard = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: {
      address: user?.address?.address || "",
      city: user?.address?.city || "",
      postalCode: user?.address?.postalCode || "",
      country: user?.address?.country || "Pakistan",
    },
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [stats, setStats] = useState({ orders: 0, wishlist: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const [ordersRes, wishlistRes] = await Promise.all([
          api.get("/orders/my"),
          api.get("/wishlist"),
        ]);
        setStats({
          orders: ordersRes.data.orders.length,
          wishlist: wishlistRes.data.wishlist.length,
        });
      } catch {
        // ignore
      }
    };
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container-px mx-auto max-w-6xl py-12">
      <span className="eyebrow">My account</span>
      <h1 className="mt-3 text-3xl font-medium">Welcome back, {user?.name?.split(" ")[0]}</h1>

      <div className="grid sm:grid-cols-3 gap-5 mt-9">
        <div className="card-relief p-6 flex items-center gap-4">
          <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center"><FiPackage /></span>
          <div>
            <p className="font-display text-2xl text-mold">{stats.orders}</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Orders placed</p>
          </div>
        </div>
        <div className="card-relief p-6 flex items-center gap-4">
          <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center"><FiHeart /></span>
          <div>
            <p className="font-display text-2xl text-mold">{stats.wishlist}</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Saved pieces</p>
          </div>
        </div>
        <div className="card-relief p-6 flex items-center gap-4">
          <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center"><FiUser /></span>
          <div>
            <p className="font-display text-base text-mold truncate max-w-[140px]">{user?.email}</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Account email</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_280px] gap-8 mt-10">
        <form onSubmit={handleSave} className="card-relief p-8 flex flex-col gap-5">
          <h2 className="font-display text-xl mb-1">Profile details</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="field-label">Full name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field-input" />
            </div>
            <div>
              <label className="field-label">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="field-input" />
            </div>
          </div>

          <div className="hairline my-2" />
          <h3 className="font-mono text-xs uppercase tracking-wider text-clay-muted">Shipping address</h3>

          <div>
            <label className="field-label">Street address</label>
            <input
              value={form.address.address}
              onChange={(e) => setForm({ ...form, address: { ...form.address, address: e.target.value } })}
              className="field-input"
            />
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            <div>
              <label className="field-label">City</label>
              <input
                value={form.address.city}
                onChange={(e) => setForm({ ...form, address: { ...form.address, city: e.target.value } })}
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Postal code</label>
              <input
                value={form.address.postalCode}
                onChange={(e) => setForm({ ...form, address: { ...form.address, postalCode: e.target.value } })}
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Country</label>
              <input
                value={form.address.country}
                onChange={(e) => setForm({ ...form, address: { ...form.address, country: e.target.value } })}
                className="field-input"
              />
            </div>
          </div>

          <button type="submit" disabled={saving} className="btn-primary self-start mt-2">
            <FiSave /> {saving ? "Saving..." : saved ? "Saved!" : "Save changes"}
          </button>
        </form>

        <div className="flex flex-col gap-4">
          <Link to="/orders" className="card-relief p-5 flex items-center gap-3 hover:-translate-y-0.5 transition-transform">
            <FiPackage className="text-bronze-dark" /> <span>View order history</span>
          </Link>
          <Link to="/wishlist" className="card-relief p-5 flex items-center gap-3 hover:-translate-y-0.5 transition-transform">
            <FiHeart className="text-bronze-dark" /> <span>View wishlist</span>
          </Link>
          <Link to="/shop" className="card-relief p-5 flex items-center gap-3 hover:-translate-y-0.5 transition-transform">
            <FiUser className="text-bronze-dark" /> <span>Continue shopping</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
