import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiPackage, FiChevronRight } from "react-icons/fi";
import api from "../services/api.js";
import { formatPKR } from "../components/PriceTag.jsx";
import Loader from "../components/Loader.jsx";

const statusStyles = {
  pending: "bg-bronze/15 text-bronze-dark",
  processing: "bg-sage/15 text-sage",
  shipped: "bg-mold/10 text-mold",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-600",
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/orders/my");
        setOrders(data.orders);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader fullScreen />;

  return (
    <div className="container-px mx-auto max-w-5xl py-12">
      <span className="eyebrow">Order history</span>
      <h1 className="mt-3 text-3xl font-medium mb-10">Your orders</h1>

      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <FiPackage className="text-4xl text-clay-muted mx-auto mb-4" />
          <p className="font-display text-xl text-mold">No orders yet</p>
          <p className="text-clay-muted mt-2 text-sm">Once you place an order, it'll show up here.</p>
          <Link to="/shop" className="btn-primary mt-6 inline-flex">Start shopping</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <Link
              key={order._id}
              to={`/orders/${order._id}`}
              className="card-relief p-5 flex items-center gap-5 flex-wrap"
            >
              <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center shrink-0">
                <FiPackage />
              </span>
              <div className="flex-1 min-w-[160px]">
                <p className="font-mono text-xs text-clay-muted">Order #{order._id.slice(-8).toUpperCase()}</p>
                <p className="text-sm text-mold mt-0.5">
                  {new Date(order.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                  {" · "}{order.orderItems.length} item{order.orderItems.length > 1 ? "s" : ""}
                </p>
              </div>
              <span className={`chip ${statusStyles[order.status]}`}>{order.status}</span>
              <p className="font-display text-mold">{formatPKR(order.totalPrice)}</p>
              <FiChevronRight className="text-clay-muted" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
