import { NavLink } from "react-router-dom";
import { FiHome, FiGrid, FiShoppingBag, FiHeart, FiUser } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

// A simple, familiar bottom tab bar for mobile — the same pattern shoppers
// already know from Daraz/other shopping apps, so the site feels less like
// an unfamiliar boutique website and more like an app they already know
// how to use. Desktop keeps using the full navbar instead.
const MobileTabBar = () => {
  const { itemsCount } = useCart();
  const { isAuthenticated } = useAuth();

  const tabs = [
    { to: "/", label: "Home", icon: <FiHome size={20} />, end: true },
    { to: "/shop", label: "Shop", icon: <FiGrid size={20} /> },
    { to: "/cart", label: "Cart", icon: <FiShoppingBag size={20} />, badge: itemsCount },
    { to: "/wishlist", label: "Saved", icon: <FiHeart size={20} /> },
    { to: isAuthenticated ? "/dashboard" : "/login", label: "Account", icon: <FiUser size={20} /> },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-mold/10">
      <div className="grid grid-cols-5">
        {tabs.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                isActive ? "text-bronze-dark" : "text-clay-muted"
              }`
            }
          >
            {tab.icon}
            {tab.label}
            {tab.badge > 0 && (
              <span className="absolute top-1 right-[28%] w-4 h-4 rounded-full bg-bronze text-bone text-[9px] font-mono flex items-center justify-center">
                {tab.badge}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default MobileTabBar;
