import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import PriceTag from "./PriceTag.jsx";
import Rating from "./Rating.jsx";

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const inWishlist = isAuthenticated && isInWishlist(product._id);
  const outOfStock = product.stock <= 0;

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    toggleWishlist(product);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1);
    navigate(isAuthenticated ? "/checkout" : "/login", {
      state: { from: { pathname: "/checkout" } },
    });
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group card-relief overflow-hidden flex flex-col animate-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-plaster-deep">
        <img
          src={product.images?.[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ebony/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-3 right-3 w-9 h-9 rounded-full glass flex items-center justify-center text-mold hover:scale-110 transition-transform duration-200"
        >
          {inWishlist ? <FaHeart className="text-bronze" /> : <FiHeart />}
        </button>

        {product.discountPrice > 0 && (
          <span className="absolute top-3 left-3 chip bg-bronze/90 text-bone">Sale</span>
        )}
        {product.isNewArrival && product.discountPrice <= 0 && (
          <span className="absolute top-3 left-3 chip bg-ebony/85 text-bone">New</span>
        )}
        {outOfStock && (
          <span className="absolute bottom-3 left-3 chip bg-ebony/85 text-bone">
            Out of stock
          </span>
        )}

        {!outOfStock && (
          <div className="absolute bottom-3 right-3 left-3 flex gap-2 translate-y-14 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={handleAddToCart}
              className="btn-ghost btn-sm flex-1 !px-2"
            >
              Add to cart
            </button>
            <button
              onClick={handleBuyNow}
              className="btn-primary btn-sm flex-1 !px-2"
            >
              Buy now
            </button>
          </div>
        )}
        {outOfStock && (
          <button
            disabled
            className="absolute bottom-3 right-3 left-3 btn-primary btn-sm w-auto opacity-40 translate-y-14 group-hover:translate-y-0 transition-all duration-300"
          >
            Unavailable
          </button>
        )}
      </div>

      <div className="p-4 flex flex-col gap-1.5">
        <span className="eyebrow !text-[10px]">{product.category.replace("-", " ")}</span>
        <h3 className="font-display text-base font-medium text-mold leading-snug line-clamp-2">
          {product.name}
        </h3>
        <Rating value={product.rating} count={product.numReviews} size="text-xs" />
        <PriceTag price={product.price} discountPrice={product.discountPrice} size="text-base" />
      </div>
    </Link>
  );
};

export default ProductCard;
