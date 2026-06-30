import { Link } from "react-router-dom";
import { FiInstagram, FiFacebook, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppLink } from "../utils/whatsapp.js";

const Footer = () => {
  return (
    <footer className="bg-ebony text-bone mt-24">
      <div className="container-px mx-auto max-w-7xl py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-organic-sm bg-bone flex items-center justify-center">
              <span className="w-3.5 h-3.5 rounded-full bg-bronze" />
            </span>
            <span className="font-display font-semibold text-lg">Plaster Art by Rabi</span>
          </div>
          <p className="text-sm text-bone/65 leading-relaxed max-w-xs">
            Hand-poured plaster wall art, sculptures and custom casts — made by hand,
            piece by piece, in small batches.
          </p>
          <div className="flex items-center gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-bronze transition-colors">
              <FiInstagram size={16} />
            </a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-bronze transition-colors">
              <FiFacebook size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-bone/50 mb-4">
            Explore
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm text-bone/75">
            <li><Link to="/shop" className="hover:text-bronze-light transition-colors">Shop All</Link></li>
            <li><Link to="/about" className="hover:text-bronze-light transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-bronze-light transition-colors">Contact</Link></li>
            <li><Link to="/wishlist" className="hover:text-bronze-light transition-colors">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-bone/50 mb-4">
            Account
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm text-bone/75">
            <li><Link to="/login" className="hover:text-bronze-light transition-colors">Login</Link></li>
            <li><Link to="/register" className="hover:text-bronze-light transition-colors">Create Account</Link></li>
            <li><Link to="/orders" className="hover:text-bronze-light transition-colors">Order History</Link></li>
            <li><Link to="/dashboard" className="hover:text-bronze-light transition-colors">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-bone/50 mb-4">
            Get in touch
          </h4>
          <ul className="flex flex-col gap-3 text-sm text-bone/75">
            <li className="flex items-center gap-2.5">
              <FiMail className="text-bronze-light shrink-0" />
              <a href="mailto:tanveerrabi1122@gmail.com" className="hover:text-bronze-light transition-colors break-all">
                tanveerrabi1122@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FiPhone className="text-bronze-light shrink-0" />
              <a href="tel:03267498636" className="hover:text-bronze-light transition-colors">
                0326 7498636
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FaWhatsapp className="text-bronze-light shrink-0" />
              <a
                href={buildWhatsAppLink("Hi! I'd like to ask about a piece from Plaster Art by Rabi.")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-bronze-light transition-colors"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <FiMapPin className="text-bronze-light shrink-0" />
              <span>Pakistan</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px mx-auto max-w-7xl py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-bone/50">
          <span>© {new Date().getFullYear()} Plaster Art by Rabi. All rights reserved.</span>
          <span>Handcrafted with care, every single piece.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
