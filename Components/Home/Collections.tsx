import Link from "next/link";

export default function Collections() {
  return (
    <section
      id="collections"
      className="max-w-[1200px] mx-auto px-5 pt-28 sm:pt-36 pb-16 text-center"
    >
      <h2 className="font-serif font-semibold text-3xl sm:text-4xl">
        Explore Our Collections
      </h2>
      <p className="text-sm text-[var(--muted)] max-w-md mx-auto mt-4 leading-relaxed">
        Browse our wide range of furniture categories, carefully designed to
        bring comfort, style, and functionality to your home.
      </p>
      <Link
        href="#products"
        className="inline-block mt-6 bg-black text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-neutral-800 transition-colors shadow-sm"
      >
        All Categories
      </Link>

      <div className="grid md:grid-cols-12 gap-5 mt-12 text-left">
        {/* Bedroom card (spans 5 cols, 2 rows) */}
        <article className="card md:col-span-5 md:row-span-2 p-7 min-h-[420px] relative overflow-hidden flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-3xl font-semibold leading-tight text-[#111111]">
              Bed Room{" "}
              <span className="align-middle text-xs bg-amber text-white rounded-full px-2.5 py-1 font-sans font-medium">
                15
              </span>
              <br />
              <span className="pl-12">Furniture</span>
            </h3>
            <p className="text-[15px] mt-6 text-[var(--muted)] leading-relaxed">
              Trending or Best-Selling furniture items
              <br />
              Product Collection
            </p>
          </div>
          <svg
            className="w-full max-w-[280px] mx-auto mt-6"
            width="280"
            height="150"
            viewBox="0 0 280 150"
            aria-hidden="true"
          >
            <path d="M50 150V30q90-40 180 0v120z" fill="#3c3c3c" />
            <rect x="25" y="90" width="230" height="45" rx="10" fill="#e0e0e0" />
            <rect x="40" y="75" width="200" height="35" rx="10" fill="#8c2f35" />
          </svg>
        </article>

        {/* Office Chair card (4 cols) */}
        <article className="card md:col-span-4 p-6 min-h-[200px] relative overflow-hidden">
          <h3 className="font-serif text-2xl font-semibold leading-tight text-[#111111]">
            Office Chair{" "}
            <span className="text-xs bg-black text-white rounded-full px-2 py-1 font-sans font-medium">
              15
            </span>
            <br />
            <span className="pl-16">Furniture</span>
          </h3>
          <svg
            className="absolute right-4 bottom-2"
            width="110"
            height="140"
            viewBox="0 0 110 140"
            aria-hidden="true"
          >
            <rect x="25" y="5" width="60" height="55" rx="26" fill="#ec8f9d" />
            <rect x="18" y="62" width="74" height="24" rx="10" fill="#e6788a" />
            <path
              d="M55 86v32M20 130h70M55 118l-35 12M55 118l35 12"
              stroke="#333"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
        </article>

        {/* Office Table card (3 cols) */}
        <article className="card md:col-span-3 p-6 min-h-[200px] relative overflow-hidden">
          <h3 className="font-serif text-2xl font-semibold leading-tight text-[#111111]">
            Office Table{" "}
            <span className="text-xs bg-black text-white rounded-full px-2 py-1 font-sans font-medium">
              15
            </span>
            <br />
            <span className="pl-10">Furniture</span>
          </h3>
          <svg
            className="absolute right-4 bottom-2"
            width="100"
            height="100"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <rect x="10" y="30" width="80" height="60" rx="4" fill="#d6b48a" />
            <rect x="18" y="40" width="64" height="18" fill="#c39a69" />
            <rect x="18" y="64" width="64" height="18" fill="#c39a69" />
          </svg>
        </article>

        {/* Lamp & Table card (4 cols) */}
        <article className="card md:col-span-4 p-6 min-h-[190px]">
          <h3 className="font-serif text-2xl font-semibold leading-tight text-[#111111]">
            Lamp &amp; Table{" "}
            <span className="text-xs bg-black text-white rounded-full px-2 py-1 font-sans font-medium">
              15
            </span>
            <br />
            <span className="pl-20 text-3xl">Furniture</span>
          </h3>
        </article>

        {/* Plant / decor card (3 cols) */}
        <article className="card md:col-span-3 p-6 min-h-[190px] relative overflow-hidden">
          <svg
            className="absolute right-2 bottom-0"
            width="150"
            height="130"
            viewBox="0 0 150 130"
            aria-hidden="true"
          >
            <path
              d="M70 30q30 20 60 0 -10 40-30 55M20 40q30-20 40 30"
              fill="#4c7a38"
            />
            <rect x="20" y="70" width="70" height="50" rx="12" fill="#a5d3dc" />
          </svg>
        </article>
      </div>
    </section>
  );
}
