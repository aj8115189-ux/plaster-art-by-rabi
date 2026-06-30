import { Link } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";

const Wishlist = () => {
  const { wishlist, loading } = useWishlist();

  if (loading) return <Loader fullScreen />;

  return (
    <div className="container-px mx-auto max-w-7xl py-12">
      <span className="eyebrow">{wishlist.length} saved piece{wishlist.length !== 1 ? "s" : ""}</span>
      <h1 className="mt-3 text-3xl font-medium mb-10">Your wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-20">
          <FiHeart className="text-4xl text-clay-muted mx-auto mb-4" />
          <p className="font-display text-xl text-mold">Your wishlist is empty</p>
          <p className="text-clay-muted mt-2 text-sm">Tap the heart icon on any piece to save it here.</p>
          <Link to="/shop" className="btn-primary mt-6 inline-flex">Browse the collection</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {wishlist.map((p, i) => (
            <ProductCard key={p._id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
