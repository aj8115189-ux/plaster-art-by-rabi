import { Link } from "react-router-dom";
import { FiArrowUpRight, FiTruck, FiPenTool, FiRepeat } from "react-icons/fi";
import useProducts from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";

const categories = [
  {
    key: "wall-art",
    label: "Wall Art",
    desc: "Reliefs & panels",
    img: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=700&q=80",
  },
  {
    key: "sculptures",
    label: "Sculptures",
    desc: "Forms & busts",
    img: "https://images.unsplash.com/photo-1554188248-986adbb73be4?w=700&q=80",
  },
  {
    key: "decor-pieces",
    label: "Decor Pieces",
    desc: "Trays & lighting",
    img: "https://images.unsplash.com/photo-1602872030490-4a484a7b3ba6?w=700&q=80",
  },
  {
    key: "custom-orders",
    label: "Custom Orders",
    desc: "Made for you",
    img: "https://images.unsplash.com/photo-1605369429669-440f7df02fc1?w=700&q=80",
  },
];

const Home = () => {
  const { products: featured, loading } = useProducts({ featured: true, limit: 4 });
  const { products: newArrivals, loading: loadingNew } = useProducts({
    sort: "newest",
    limit: 8,
  });

  return (
    <div>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden">
        <div className="container-px mx-auto max-w-7xl pt-14 md:pt-20 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="eyebrow">Handcast in small batches · Pakistan</span>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.08] font-medium text-balance">
              Sculpted in stillness,
              <br />
              <span className="italic font-light text-bronze-dark">finished by hand.</span>
            </h1>
            <p className="mt-6 text-clay-text/85 text-base md:text-lg max-w-md leading-relaxed">
              Plaster Art by Rabi creates wall reliefs, sculptures and custom casts —
              each one poured, sanded and finished individually, never mass-produced.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/shop" className="btn-primary">
                Shop the Collection <FiArrowUpRight />
              </Link>
              <Link to="/about" className="btn-ghost">
                Our Story
              </Link>
            </div>

            <div className="hairline my-9 max-w-md" />

            <div className="flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["120+", "Pieces handcast"],
                ["4-7 days", "Studio to doorstep"],
                ["100%", "Made to order options"],
              ].map(([stat, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl text-mold">{stat}</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-clay-muted mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-pour-in lg:justify-self-end">
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute -inset-6 bg-bronze/10 rounded-organic blur-2xl" />
              <div className="relative rounded-organic overflow-hidden shadow-relief-lg animate-float">
                <img
                  src="https://images.unsplash.com/photo-1567016432779-094069958ea5?w=900&q=80"
                  alt="Featured handcrafted plaster sculpture"
                  className="w-full h-[480px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 glass rounded-organic-sm px-5 py-4 max-w-[210px]">
                <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">
                  Starting from
                </p>
                <p className="font-display text-xl text-mold">Rs. 1,800</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- CATEGORY STRIP ---------------- */}
      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="eyebrow">Browse by form</span>
              <h2 className="mt-3 text-2xl md:text-3xl font-medium">What are you collecting?</h2>
            </div>
            <Link to="/shop" className="font-mono text-xs uppercase tracking-wider text-bronze-dark inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
              View all <FiArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.key}
                to={`/shop?category=${cat.key}`}
                className="group relative aspect-[3/4] rounded-organic overflow-hidden shadow-relief-sm hover:shadow-relief-lg transition-all duration-500"
              >
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ebony/85 via-ebony/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <p className="font-display text-lg text-bone">{cat.label}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-bone/70">
                    {cat.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FEATURED ---------------- */}
      <section className="section-py bg-plaster-deep/40">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="eyebrow">Studio favourites</span>
              <h2 className="mt-3 text-2xl md:text-3xl font-medium">Featured pieces</h2>
            </div>
            <Link to="/shop" className="font-mono text-xs uppercase tracking-wider text-bronze-dark inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
              Shop all <FiArrowUpRight />
            </Link>
          </div>

          {loading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
              {featured.map((p, i) => (
                <ProductCard key={p._id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------- PROCESS / SIGNATURE ---------------- */}
      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-3 gap-8">
          {[
            {
              icon: <FiPenTool />,
              title: "Hand-sculpted originals",
              text: "Every form begins as a clay or wax original, sculpted by hand before a mould is ever made.",
            },
            {
              icon: <FiRepeat />,
              title: "Poured in small batches",
              text: "We cast in limited runs, never in bulk — so finishing stays consistent, piece by piece.",
            },
            {
              icon: <FiTruck />,
              title: "Wrapped & shipped with care",
              text: "Each order is padded and boxed by hand before it leaves the studio for your door.",
            },
          ].map((item, i) => (
            <div key={item.title} className="card-relief p-7 flex flex-col gap-4 animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
              <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center text-lg">
                {item.icon}
              </span>
              <h3 className="font-display text-lg">{item.title}</h3>
              <p className="text-sm text-clay-text/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- NEW ARRIVALS ---------------- */}
      <section className="section-py bg-ebony text-bone">
        <div className="container-px mx-auto max-w-7xl">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <span className="eyebrow text-bronze-light">Fresh from the studio</span>
              <h2 className="mt-3 text-2xl md:text-3xl font-medium text-bone">New arrivals</h2>
            </div>
            <Link to="/shop?sort=newest" className="font-mono text-xs uppercase tracking-wider text-bronze-light inline-flex items-center gap-1.5 hover:gap-2.5 transition-all">
              Browse new <FiArrowUpRight />
            </Link>
          </div>

          {loadingNew ? (
            <Loader />
          ) : (
            <div className="flex gap-5 overflow-x-auto pb-4 -mx-2 px-2 snap-x">
              {newArrivals.map((p) => (
                <div key={p._id} className="min-w-[230px] snap-start">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl">
          <div className="relative rounded-organic glass-dark overflow-hidden p-10 md:p-16 text-center">
            <h2 className="text-2xl md:text-4xl font-medium max-w-xl mx-auto text-balance text-bone">
              Want something made just for you?
            </h2>
            <p className="mt-4 text-bone/75 max-w-md mx-auto">
              We take a limited number of custom commissions each month — family hand
              casts, bespoke reliefs and more.
            </p>
            <Link to="/contact" className="btn-bronze mt-7">
              Start a custom order
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
