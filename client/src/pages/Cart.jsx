import { Link, useNavigate } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2, FiArrowRight } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";
import { formatPKR } from "../components/PriceTag.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Cart = () => {
  const { cartItems, updateQty, removeFromCart, itemsPrice, shippingPrice, totalPrice } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate(isAuthenticated ? "/checkout" : "/login", {
      state: { from: { pathname: "/checkout" } },
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="container-px mx-auto max-w-7xl py-24 text-center">
        <p className="font-display text-2xl text-mold">Your cart is empty</p>
        <p className="text-clay-muted mt-2">Browse the collection and find a piece you love.</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Shop the collection</Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto max-w-7xl py-12">
      <span className="eyebrow">{cartItems.length} item{cartItems.length > 1 ? "s" : ""}</span>
      <h1 className="mt-3 text-3xl font-medium mb-10">Your cart</h1>

      <div className="grid lg:grid-cols-[1fr_340px] gap-10">
        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <div key={item.product} className="card-relief p-4 sm:p-5 flex items-center gap-4">
              <Link to={`/product/${item.slug}`} className="w-20 h-20 sm:w-24 sm:h-24 rounded-organic-sm overflow-hidden shrink-0 bg-plaster-deep">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain bg-plaster-deep" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.slug}`} className="font-display text-mold hover:text-bronze-dark transition-colors line-clamp-1">
                  {item.name}
                </Link>
                <p className="text-sm text-clay-muted mt-1">{formatPKR(item.price)} each</p>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-mold/15 rounded-organic-sm overflow-hidden">
                    <button onClick={() => updateQty(item.product, item.qty - 1)} className="px-2.5 py-1.5 hover:bg-mold/10">
                      <FiMinus size={12} />
                    </button>
                    <span className="px-3 font-mono text-xs">{item.qty}</span>
                    <button onClick={() => updateQty(item.product, item.qty + 1)} className="px-2.5 py-1.5 hover:bg-mold/10">
                      <FiPlus size={12} />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.product)} className="text-clay-muted hover:text-red-600 transition-colors">
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="font-display text-mold shrink-0">{formatPKR(item.price * item.qty)}</p>
            </div>
          ))}
        </div>

        <div className="card-relief p-7 h-fit sticky top-24">
          <h3 className="font-display text-lg mb-5">Order summary</h3>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between text-clay-text/80">
              <span>Subtotal</span>
              <span>{formatPKR(itemsPrice)}</span>
            </div>
            <div className="flex justify-between text-clay-text/80">
              <span>Shipping</span>
              <span>{shippingPrice === 0 ? "Free" : formatPKR(shippingPrice)}</span>
            </div>
            {shippingPrice > 0 && (
              <p className="text-xs text-bronze-dark font-mono">
                Add {formatPKR(5000 - itemsPrice)} more for free shipping
              </p>
            )}
          </div>
          <div className="hairline my-4" />
          <div className="flex justify-between font-display text-lg text-mold mb-6">
            <span>Total</span>
            <span>{formatPKR(totalPrice)}</span>
          </div>
          <button onClick={handleCheckout} className="btn-primary w-full">
            Proceed to checkout <FiArrowRight />
          </button>
          <Link to="/shop" className="block text-center text-sm text-clay-muted mt-4 hover:text-mold transition-colors">
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
