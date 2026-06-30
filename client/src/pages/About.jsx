import { FiTarget, FiFeather, FiPackage } from "react-icons/fi";

const About = () => {
  return (
    <div>
      <section className="container-px mx-auto max-w-7xl pt-14 pb-10">
        <span className="eyebrow">The studio</span>
        <h1 className="mt-4 text-3xl md:text-5xl font-medium max-w-2xl text-balance">
          A studio built around one material, and a lot of patience.
        </h1>
        <p className="mt-6 text-clay-text/85 max-w-xl text-base md:text-lg leading-relaxed">
          Plaster Art by Rabi started as a single mould on a kitchen table and grew, slowly
          and deliberately, into a small studio dedicated entirely to plaster — its weight,
          its chalky texture, and the way it holds the memory of every hand that shapes it.
        </p>
      </section>

      <section className="container-px mx-auto max-w-7xl pb-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-organic overflow-hidden shadow-relief-lg order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=900&q=80"
              alt="Plaster casting in progress at the studio"
              className="w-full h-[420px] object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <span className="eyebrow">How it's made</span>
            <h2 className="mt-4 text-2xl md:text-3xl font-medium">From a block of clay to your wall</h2>
            <p className="mt-5 text-clay-text/80 leading-relaxed">
              Every design begins life as a hand-sculpted original. We take a silicone
              mould from it, pour plaster in small batches, let each piece cure for days
              rather than hours, then sand and finish it by hand. Nothing here is
              injection-moulded or machine-finished — the slight variation between two
              pieces from the same mould is the part we love most.
            </p>
            <p className="mt-4 text-clay-text/80 leading-relaxed">
              Rabi works from a small studio, taking on a limited number of pieces and
              custom commissions at a time, so quality never gets rushed to meet volume.
            </p>
          </div>
        </div>
      </section>

      <section className="section-py bg-plaster-deep/40">
        <div className="container-px mx-auto max-w-7xl grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <FiFeather />,
              title: "Made by hand, always",
              text: "No two pieces are identical — the slight texture variations are part of the craft, not a flaw.",
            },
            {
              icon: <FiTarget />,
              title: "Small batches, on purpose",
              text: "We limit how many pieces we cast at a time so finishing quality never slips.",
            },
            {
              icon: <FiPackage />,
              title: "Packed with the same care",
              text: "Every order is padded, boxed and labelled by hand before it leaves the studio.",
            },
          ].map((item) => (
            <div key={item.title} className="card-relief p-7 flex flex-col gap-4">
              <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center text-lg">
                {item.icon}
              </span>
              <h3 className="font-display text-lg">{item.title}</h3>
              <p className="text-sm text-clay-text/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-py">
        <div className="container-px mx-auto max-w-7xl text-center">
          <span className="eyebrow justify-center">Reach the studio</span>
          <h2 className="mt-4 text-2xl md:text-3xl font-medium">
            Questions about a piece, or a custom idea?
          </h2>
          <p className="mt-3 text-clay-text/75">
            Email <a href="mailto:tanveerrabi1122@gmail.com" className="text-bronze-dark underline">tanveerrabi1122@gmail.com</a> or call <a href="tel:03267498636" className="text-bronze-dark underline">0326 7498636</a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
