import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { formatPKR } from "../components/PriceTag.jsx";
import { openWhatsApp } from "../utils/whatsapp.js";
import api from "../services/api.js";

const Checkout = () => {
  const { cartItems, itemsPrice, shippingPrice, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || "",
    address: user?.address?.address || "",
    city: user?.address?.city || "",
    postalCode: user?.address?.postalCode || "",
    country: user?.address?.country || "Pakistan",
    phone: user?.phone || "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  if (cartItems.length === 0) {
    return (
      <div className="container-px mx-auto max-w-7xl py-24 text-center">
        <p className="font-display text-2xl text-mold">Nothing to check out</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Shop the collection</Link>
      </div>
    );
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleOrderOnWhatsApp = () => {
    const itemLines = cartItems
      .map((item) => `• ${item.name} × ${item.qty} — ${formatPKR(item.price * item.qty)}`)
      .join("\n");
    const message = `Hi! I'd like to place this order:\n\n${itemLines}\n\nTotal: ${formatPKR(totalPrice)}\n\nName: ${form.fullName || "—"}\nAddress: ${form.address || "—"}, ${form.city || "—"}\nPhone: ${form.phone || "—"}\n\nPlease confirm and let me know next steps.`;
    openWhatsApp(message);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");
    setPlacing(true);
    try {
      const orderItems = cartItems.map((item) => ({ product: item.product, name: item.name, qty: item.qty }));
      const { data } = await api.post("/orders", {
        orderItems,
        shippingAddress: form,
        paymentMethod,
      });
      clearCart();
      navigate(`/orders/${data.order._id}`, { state: { justPlaced: true } });
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-12">
      <span className="eyebrow">Last step</span>
      <h1 className="mt-3 text-3xl font-medium mb-10">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-[1fr_360px] gap-10">
        <div className="flex flex-col gap-6">
          <div className="card-relief p-7">
            <h3 className="font-display text-lg mb-5">Shipping address</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="field-label">Full name</label>
                <input name="fullName" required value={form.fullName} onChange={handleChange} className="field-input" />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Street address</label>
                <input name="address" required value={form.address} onChange={handleChange} className="field-input" />
              </div>
              <div>
                <label className="field-label">City</label>
                <input name="city" required value={form.city} onChange={handleChange} className="field-input" />
              </div>
              <div>
                <label className="field-label">Postal code</label>
                <input name="postalCode" value={form.postalCode} onChange={handleChange} className="field-input" />
              </div>
              <div>
                <label className="field-label">Country</label>
                <input name="country" value={form.country} onChange={handleChange} className="field-input" />
              </div>
              <div>
                <label className="field-label">Phone</label>
                <input name="phone" required value={form.phone} onChange={handleChange} className="field-input" />
              </div>
            </div>
          </div>

          <div className="card-relief p-7">
            <h3 className="font-display text-lg mb-5">Payment method</h3>
            <div className="flex flex-col gap-3">
              {[
                { value: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives" },
                { value: "bank-transfer", label: "Bank Transfer", desc: "Details sent to your email after ordering" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-center gap-4 p-4 rounded-organic-sm border cursor-pointer transition-colors ${
                    paymentMethod === opt.value ? "border-bronze bg-bronze/5" : "border-mold/15"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === opt.value}
                    onChange={() => setPaymentMethod(opt.value)}
                    className="accent-bronze"
                  />
                  <div>
                    <p className="text-sm font-medium text-mold">{opt.label}</p>
                    <p className="text-xs text-clay-muted">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="card-relief p-7 h-fit sticky top-24">
          <h3 className="font-display text-lg mb-5">Order summary</h3>
          <div className="flex flex-col gap-3 max-h-64 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.product} className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-organic-sm object-contain bg-plaster-deep" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-mold line-clamp-1">{item.name}</p>
                  <p className="text-xs text-clay-muted">Qty {item.qty}</p>
                </div>
                <p className="text-sm text-mold">{formatPKR(item.price * item.qty)}</p>
              </div>
            ))}
          </div>
          <div className="hairline my-4" />
          <div className="flex flex-col gap-2 text-sm text-clay-text/80">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(itemsPrice)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shippingPrice === 0 ? "Free" : formatPKR(shippingPrice)}</span></div>
          </div>
          <div className="hairline my-4" />
          <div className="flex justify-between font-display text-lg text-mold mb-6">
            <span>Total</span><span>{formatPKR(totalPrice)}</span>
          </div>
          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
          <button type="submit" disabled={placing} className="btn-primary w-full">
            <FiCheckCircle /> {placing ? "Placing order..." : "Place order"}
          </button>

          <button
            type="button"
            onClick={handleOrderOnWhatsApp}
            className="mt-3 w-full flex items-center justify-center gap-2 py-3 rounded-organic-sm border border-[#25D366]/40 text-[#1f9e54] dark:text-[#3ddc84] text-sm font-medium hover:bg-[#25D366]/10 transition-colors"
          >
            <FaWhatsapp size={18} /> Or order via WhatsApp instead
          </button>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
