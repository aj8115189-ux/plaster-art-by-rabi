import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiHeart, FiMinus, FiPlus, FiCheck, FiTruck } from "react-icons/fi";
import { FaHeart, FaWhatsapp } from "react-icons/fa";
import api from "../services/api.js";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { openWhatsApp } from "../utils/whatsapp.js";
import Rating from "../components/Rating.jsx";
import PriceTag from "../components/PriceTag.jsx";
import Loader from "../components/Loader.jsx";
import useProducts from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";

const ProductDetails = () => {
  const { idOrSlug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [reviewMsg, setReviewMsg] = useState("");

  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get(`/products/${idOrSlug}`);
        setProduct(data.product);
        setActiveImage(0);
        setQty(1);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [idOrSlug]);

  const { products: related } = useProducts(
    product ? { category: product.category, limit: 4 } : { limit: 0 }
  );

  if (loading) return <Loader fullScreen />;
  if (error || !product) {
    return (
      <div className="container-px mx-auto max-w-7xl py-24 text-center">
        <p className="font-display text-2xl text-mold">Piece not found</p>
        <p className="text-clay-muted mt-2">{error || "This product may have been removed."}</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Back to shop</Link>
      </div>
    );
  }

  const inWishlist = isAuthenticated && isInWishlist(product._id);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate(isAuthenticated ? "/checkout" : "/login", {
      state: { from: { pathname: "/checkout" } },
    });
  };

  const handleOrderOnWhatsApp = () => {
    const price = product.discountPrice > 0 ? product.discountPrice : product.price;
    const message = `Hi! I'd like to order:\n\n*${product.name}*\nQty: ${qty}\nPrice: Rs. ${price} each\nLink: ${window.location.href}\n\nPlease confirm availability and how to proceed.`;
    openWhatsApp(message);
  };

  const handleWishlist = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    toggleWishlist(product);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    try {
      await api.post(`/products/${product._id}/reviews`, reviewForm);
      setReviewMsg("Thank you — your review has been added!");
      const { data } = await api.get(`/products/${idOrSlug}`);
      setProduct(data.product);
      setReviewForm({ rating: 5, comment: "" });
    } catch (err) {
      setReviewMsg(err.message);
    }
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-12">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div className="rounded-organic overflow-hidden shadow-relief-lg aspect-square bg-plaster-deep">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-contain animate-fade-in"
              key={activeImage}
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 rounded-organic-sm overflow-hidden border-2 transition-colors ${
                    activeImage === i ? "border-bronze" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain bg-plaster-deep" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <span className="eyebrow">{product.category.replace("-", " ")}</span>
          <h1 className="mt-3 text-3xl md:text-4xl font-medium">{product.name}</h1>
          <div className="mt-3">
            <Rating value={product.rating} count={product.numReviews} />
          </div>
          <div className="mt-5">
            <PriceTag price={product.price} discountPrice={product.discountPrice} size="text-2xl" />
          </div>

          <p className="mt-6 text-clay-text/85 leading-relaxed">{product.description}</p>

          <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
            <div className="card-relief p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Material</p>
              <p className="text-mold mt-1">{product.material}</p>
            </div>
            {product.dimensions && (
              <div className="card-relief p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Dimensions</p>
                <p className="text-mold mt-1">{product.dimensions}</p>
              </div>
            )}
          </div>

          <div className="hairline my-7" />

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-mold/15 rounded-organic-sm overflow-hidden">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-3 hover:bg-mold/10">
                <FiMinus size={14} />
              </button>
              <span className="px-4 font-mono text-sm">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="px-3 py-3 hover:bg-mold/10">
                <FiPlus size={14} />
              </button>
            </div>

            <button
              onClick={handleWishlist}
              aria-label="Toggle wishlist"
              className="w-12 h-12 rounded-organic-sm border border-mold/15 flex items-center justify-center hover:bg-mold/10 shrink-0"
            >
              {inWishlist ? <FaHeart className="text-bronze" /> : <FiHeart />}
            </button>

            <div className="flex gap-3 w-full sm:flex-1 sm:w-auto">
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="btn-outline flex-1 disabled:opacity-40"
              >
                {added ? <><FiCheck /> Added</> : product.stock <= 0 ? "Out of stock" : "Add to cart"}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="btn-primary flex-1 disabled:opacity-40"
              >
                Buy now
              </button>
            </div>
          </div>

          <button
            onClick={handleOrderOnWhatsApp}
            className="mt-3 w-full flex items-center justify-center gap-2 py-3 rounded-organic-sm border border-[#25D366]/40 text-[#1f9e54] dark:text-[#3ddc84] text-sm font-medium hover:bg-[#25D366]/10 transition-colors"
          >
            <FaWhatsapp size={18} /> Order via WhatsApp instead
          </button>

          <p className="flex items-center gap-2 text-xs text-clay-muted mt-4 font-mono uppercase tracking-wider">
            <FiTruck /> {product.stock > 0 ? `${product.stock} in stock — ships in 4-7 days` : "Currently unavailable"}
          </p>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-20 grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <div>
          <h2 className="text-2xl font-display font-medium mb-6">Customer reviews</h2>
          {product.reviews.length === 0 ? (
            <p className="text-clay-muted text-sm">No reviews yet — be the first to share your thoughts.</p>
          ) : (
            <div className="flex flex-col gap-5">
              {product.reviews.map((r, i) => (
                <div key={i} className="card-relief p-5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-mold">{r.name}</p>
                    <Rating value={r.rating} size="text-xs" />
                  </div>
                  <p className="text-sm text-clay-text/80">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-relief p-7">
          <h3 className="font-display text-lg mb-4">Write a review</h3>
          <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
            <div>
              <label className="field-label">Your rating</label>
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                className="field-input"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Comment</label>
              <textarea
                required
                rows="4"
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="field-textarea"
                placeholder="Share how the piece looks and feels in person..."
              />
            </div>
            {reviewMsg && <p className="text-sm text-bronze-dark">{reviewMsg}</p>}
            <button type="submit" className="btn-primary self-start">Submit review</button>
          </form>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-display font-medium mb-6">You may also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.filter((p) => p._id !== product._id).slice(0, 4).map((p, i) => (
              <ProductCard key={p._id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
