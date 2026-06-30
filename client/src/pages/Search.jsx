import { useSearchParams, Link } from "react-router-dom";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import useProducts from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [input, setInput] = useState(q);

  const { products, loading, total } = useProducts(q ? { keyword: q, limit: 24 } : { limit: 0 });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) setSearchParams({ q: input.trim() });
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-14">
      <span className="eyebrow">Search the studio</span>
      <h1 className="mt-4 text-3xl md:text-4xl font-medium">Find a piece</h1>

      <form onSubmit={handleSubmit} className="relative mt-8 max-w-xl">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Try 'wall relief' or 'sculpture'..."
          className="field-input pl-12 py-4 text-base"
          autoFocus
        />
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-clay-muted" />
      </form>

      {!q ? (
        <p className="text-clay-muted mt-8 text-sm">Start typing above to search the full collection.</p>
      ) : loading ? (
        <Loader />
      ) : (
        <>
          <p className="text-clay-muted mt-8 text-sm font-mono uppercase tracking-wider">
            {total} result{total !== 1 ? "s" : ""} for "{q}"
          </p>

          {products.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-xl text-mold">Nothing matched that search</p>
              <p className="text-clay-muted mt-2 text-sm">
                Browse the full <Link to="/shop" className="text-bronze-dark underline">collection</Link> instead.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 mt-8">
              {products.map((p, i) => (
                <ProductCard key={p._id} product={p} index={i} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Search;
