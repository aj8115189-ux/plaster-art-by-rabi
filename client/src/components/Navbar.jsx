import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiMenu, FiX } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { isAuthenticated, user, logout } = useAuth();
  const { itemsCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setOpen(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-glass" : "bg-plaster/0"
      }`}
    >
      <div className="container-px mx-auto max-w-7xl flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-organic-sm bg-ebony flex items-center justify-center shadow-relief-sm">
            <span className="w-3.5 h-3.5 rounded-full bg-bronze-light" />
          </span>
          <span className="leading-tight">
            <span className="block font-display font-semibold text-mold text-lg">
              Plaster Art
            </span>
            <span className="block font-mono text-[10px] tracking-[0.2em] uppercase text-clay-muted -mt-0.5">
              by Rabi
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `font-body text-sm font-medium tracking-wide transition-colors ${
                  isActive ? "text-bronze-dark" : "text-clay-text hover:text-mold"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-1">
          <form onSubmit={handleSearch} className="relative mr-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces..."
              className="w-44 lg:w-56 pl-9 pr-3 py-2 text-sm rounded-full bg-plaster-deep/70 border border-mold/10 text-mold focus:bg-plaster-deep focus:border-bronze outline-none transition-colors"
            />
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-muted text-sm" />
          </form>

          <ThemeToggle />

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-mold/10 text-mold transition-colors"
          >
            <FiHeart />
          </Link>

          <Link
            to="/cart"
            aria-label="Cart"
            className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-mold/10 text-mold transition-colors"
          >
            <FiShoppingBag />
            {itemsCount > 0 && (
              <span className="absolute top-0 right-0 w-[18px] h-[18px] min-w-[18px] px-1 rounded-full bg-bronze text-[10px] font-mono text-bone flex items-center justify-center">
                {itemsCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="relative group ml-1">
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-ebony text-bone">
                <FiUser />
              </button>
              <div className="absolute right-0 top-full pt-2 w-44 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="glass rounded-organic-sm p-2 flex flex-col">
                  <span className="px-3 py-1.5 text-xs text-clay-muted truncate">
                    Hi, {user?.name?.split(" ")[0]}
                  </span>
                  <Link to="/dashboard" className="px-3 py-2 text-sm rounded-md hover:bg-plaster-deep/70 text-mold">
                    Dashboard
                  </Link>
                  <Link to="/orders" className="px-3 py-2 text-sm rounded-md hover:bg-plaster-deep/70 text-mold">
                    My Orders
                  </Link>
                  <button
                    onClick={logout}
                    className="px-3 py-2 text-sm rounded-md hover:bg-plaster-deep/70 text-left text-bronze-dark"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn-bronze btn-sm ml-2">
              Login
            </Link>
          )}
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            className="w-10 h-10 flex items-center justify-center text-mold"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden glass border-t border-mold/10 animate-fade-in">
          <div className="container-px py-5 flex flex-col gap-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pieces..."
                className="field-input pl-9"
              />
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-clay-muted" />
            </form>
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="font-body text-base font-medium text-mold"
              >
                {link.label}
              </NavLink>
            ))}
            <div className="hairline" />
            <Link to="/wishlist" onClick={() => setOpen(false)} className="flex items-center gap-2 text-mold">
              <FiHeart /> Wishlist
            </Link>
            <Link to="/cart" onClick={() => setOpen(false)} className="flex items-center gap-2 text-mold">
              <FiShoppingBag /> Cart ({itemsCount})
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 text-mold">
                  <FiUser /> Dashboard
                </Link>
                <button onClick={() => { logout(); setOpen(false); }} className="btn-outline btn-sm w-fit">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="btn-bronze btn-sm w-fit">
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
