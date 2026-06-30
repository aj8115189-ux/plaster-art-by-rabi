import { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { FiCheckCircle, FiPackage } from "react-icons/fi";
import api from "../services/api.js";
import { formatPKR } from "../components/PriceTag.jsx";
import Loader from "../components/Loader.jsx";

const OrderDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  const fetchOrder = async () => {
    try {
      const { data } = await api.get(`/orders/${id}`);
      setOrder(data.order);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleCancel = async () => {
    setCancelling(true);
    try {
      await api.put(`/orders/${id}/cancel`);
      fetchOrder();
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <Loader fullScreen />;
  if (error || !order) {
    return (
      <div className="container-px mx-auto max-w-7xl py-24 text-center">
        <p className="font-display text-2xl text-mold">Order not found</p>
        <Link to="/orders" className="btn-primary mt-6 inline-flex">Back to orders</Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto max-w-4xl py-12">
      {location.state?.justPlaced && (
        <div className="card-relief p-6 flex items-center gap-4 mb-8 bg-green-50/60">
          <FiCheckCircle className="text-green-600 text-2xl shrink-0" />
          <div>
            <p className="font-display text-mold">Order placed successfully!</p>
            <p className="text-sm text-clay-muted">We'll start preparing your piece(s) right away.</p>
          </div>
        </div>
      )}

      <span className="eyebrow">Order #{order._id.slice(-8).toUpperCase()}</span>
      <h1 className="mt-3 text-3xl font-medium mb-8">Order details</h1>

      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        <div className="flex flex-col gap-4">
          {order.orderItems.map((item, i) => (
            <div key={i} className="card-relief p-5 flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-organic-sm object-contain bg-plaster-deep" />
              <div className="flex-1">
                <p className="text-mold font-medium">{item.name}</p>
                <p className="text-sm text-clay-muted">Qty {item.qty} × {formatPKR(item.price)}</p>
              </div>
              <p className="font-display text-mold">{formatPKR(item.price * item.qty)}</p>
            </div>
          ))}

          <div className="card-relief p-6 mt-2">
            <h3 className="font-display text-base mb-3">Shipping to</h3>
            <p className="text-sm text-clay-text/80 leading-relaxed">
              {order.shippingAddress.fullName}<br />
              {order.shippingAddress.address}, {order.shippingAddress.city}<br />
              {order.shippingAddress.postalCode} {order.shippingAddress.country}<br />
              {order.shippingAddress.phone}
            </p>
          </div>
        </div>

        <div className="card-relief p-7 h-fit">
          <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center mb-4">
            <FiPackage />
          </span>
          <p className="font-mono text-[11px] uppercase tracking-wider text-clay-muted">Status</p>
          <p className="font-display text-lg text-mold capitalize mb-5">{order.status}</p>

          <div className="hairline mb-4" />
          <div className="flex flex-col gap-2 text-sm text-clay-text/80">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(order.itemsPrice)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{order.shippingPrice === 0 ? "Free" : formatPKR(order.shippingPrice)}</span></div>
          </div>
          <div className="hairline my-4" />
          <div className="flex justify-between font-display text-lg text-mold mb-2">
            <span>Total</span><span>{formatPKR(order.totalPrice)}</span>
          </div>
          <p className="text-xs text-clay-muted font-mono uppercase tracking-wider mb-5">
            Payment: {order.paymentMethod === "cod" ? "Cash on delivery" : "Bank transfer"}
          </p>

          {["pending", "processing"].includes(order.status) && (
            <button onClick={handleCancel} disabled={cancelling} className="btn-outline btn-sm w-full">
              {cancelling ? "Cancelling..." : "Cancel order"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
