// App.jsx
import React, { useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Plane, Compass as CompassIcon, MapPin, Calendar, IndianRupee, Mail, Headphones, Clock, Wallet } from "lucide-react";

/* ------------------------------
   Data (single source of truth)
   ------------------------------ */
const packages = [
  {
    id: 1,
    title: "Himalayan Sprint",
    location: "Manali, Himachal",
    duration: "4D/3N",
    price: 14999,
    img: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=1600&auto=format&fit=crop",
    badge: "Trending",
    category: "Weekend Trips",
    gallery: [
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508264165352-cb3b43a6b2f6?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1508264165352-2b1eecb5f4f7?q=80&w=1600&auto=format&fit=crop",
    ],
    highlights: [
      "Guided treks",
      "Local homestay experience",
      "Breakfast & transfers included",
    ],
    description:
      "A short and spontaneous Himalayan escape perfect for a weekend recharge — scenic views, light treks and local flavours.",
  },
  {
    id: 2,
    title: "Beach Binge",
    location: "Goa",
    duration: "3D/2N",
    price: 12999,
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    badge: "Limited Offer",
    category: "Most Popular",
    gallery: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
    ],
    highlights: ["Beachside cottage", "Water sports add-on (optional)", "Breakfast included"],
    description: "Sun, sand and spontaneous weekend parties — perfect for groups and duos.",
  },
  {
    id: 3,
    title: "Desert Dune Dash",
    location: "Jaisalmer, Rajasthan",
    duration: "5D/4N",
    price: 17999,
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1600&auto=format&fit=crop",
    badge: "New",
    category: "Girl-Boy Trips",
    gallery: [
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1600&auto=format&fit=crop",
    ],
    highlights: ["Camel safari", "Desert camp with dinner & bonfire", "Guided city tour"],
    description: "A colourful Rajasthan escape with heritage forts, deserts and rooftop dining.",
  },
  {
    id: 4,
    title: "Tea Trails",
    location: "Munnar, Kerala",
    duration: "4D/3N",
    price: 13999,
    img: "https://images.unsplash.com/photo-1531177071272-4ec19cba9a51?q=80&w=1600&auto=format&fit=crop",
    category: "Weekend Trips",
    gallery: [
      "https://images.unsplash.com/photo-1531177071272-4ec19cba9a51?q=80&w=1600&auto=format&fit=crop",
    ],
    highlights: ["Tea estate walks", "Homestay with local meals", "Short hikes"],
    description: "Green, calm and soulful — perfect for those who want a slow weekend recharge.",
  },
  {
    id: 5,
    title: "Island Hop",
    location: "Andaman",
    duration: "6D/5N",
    price: 27999,
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
    category: "Most Popular",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
    ],
    highlights: ["Island ferries", "Snorkeling optional", "Beach stays"],
    description: "Tropical blue waters, serene islands and laidback days.",
  },
  {
    id: 6,
    title: "Valley Vibes",
    location: "Kashmir",
    duration: "5D/4N",
    price: 25999,
    img: "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?q=80&w=1600&auto=format&fit=crop",
    category: "Girl-Boy Trips",
    gallery: [
      "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?q=80&w=1600&auto=format&fit=crop",
    ],
    highlights: ["Shikara ride", "Houseboat night", "Valley walks"],
    description: "A romantic valley escape for couples and close squads.",
  },
];

const categoriesList = ["All", "Weekend Trips", "Most Popular", "Girl-Boy Trips"];

/* ------------------------------
   Small UI helpers
   ------------------------------ */
function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      {eyebrow && <span className="text-xs tracking-widest uppercase font-semibold text-gray-500">{eyebrow}</span>}
      <h2 className="text-3xl md:text-4xl font-semibold mt-2 text-gray-900">{title}</h2>
      {subtitle && <p className="text-gray-600 mt-3">{subtitle}</p>}
    </div>
  );
}

/* ------------------------------
   Home Page (main)
   ------------------------------ */
function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? packages : packages.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane className="w-7 h-7 text-gray-800" />
            <span className="text-xl font-semibold">Unplanned <span className="font-medium text-gray-600">Trips</span></span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-gray-700">
            <a href="#packages" className="hover:text-gray-900">Packages</a>
            <a href="#why-us" className="hover:text-gray-900">Why Us</a>
            <a href="#testimonials" className="hover:text-gray-900">Stories</a>
            <a href="#newsletter" className="hover:text-gray-900">Deals</a>
          </nav>
          <div className="hidden md:flex">
            <a href="#plan" className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 text-white text-sm font-medium hover:opacity-95">Plan My Trip</a>
          </div>
          <div className="md:hidden">
            <button className="text-gray-700">Menu</button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div className="h-[70vh] md:h-[75vh] lg:h-[80vh] bg-gray-50 flex items-center">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="uppercase text-sm tracking-wider text-gray-500">Spontaneous • Hassle-free • Curated</p>
              <h1 className="mt-4 text-4xl md:text-6xl font-bold text-gray-900 leading-tight">Where the best journeys begin <span className="text-gray-600">without plans</span></h1>
              <p className="mt-5 text-gray-700 max-w-xl">Tell us your vibe and budget — we craft the surprise. Show up, explore, and collect stories.</p>
              <div className="mt-6 flex gap-3">
                <a href="#packages" className="px-5 py-3 rounded-full bg-gray-900 text-white text-sm font-medium shadow">Explore Packages</a>
                <a href="#lead-form" className="px-5 py-3 rounded-full border border-gray-200 text-sm text-gray-800">Get a Surprise Quote</a>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img src={packages[0].img} alt="hero" className="w-full h-80 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Carousel (Swiper) */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle eyebrow="Featured" title="Trips for every mood" subtitle="Tap a category to filter packages" />
          <div className="mt-6">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={12}
              slidesPerView={2.5}
              loop={true}
              autoplay={{ delay: 1800, disableOnInteraction: false }}
              breakpoints={{ 640: { slidesPerView: 3.2 }, 1024: { slidesPerView: 4.5 } }}
            >
              {categoriesList.map((cat) => (
                <SwiperSlide key={cat} className="py-2">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full py-2 px-4 text-sm font-medium rounded-full border transition-colors duration-200 ${
                      activeCategory === cat ? "bg-gray-900 text-white shadow-md" : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {cat}
                  </motion.button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section id="packages" className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle eyebrow="Packages" title={activeCategory === "All" ? "Pick a vibe — we'll handle the plan" : activeCategory} subtitle="Handpicked gateways for every traveller." />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-6">
            <AnimatePresence>
              {filtered.map((pkg) => (
                <motion.div
                  as="div"
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-2xl shadow border border-gray-100 overflow-hidden hover:shadow-xl transition"
                >
                  <LinkCard pkg={pkg} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why-us" className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionTitle eyebrow="Why Unplanned" title="Freedom first. Plans later." subtitle="Smart escapes that feel effortless." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mt-6">
            {[
              { icon: <CompassIcon className="w-6 h-6 text-gray-700" />, title: "Spontaneous Routes", desc: "Curated surprises, zero stress." },
              { icon: <Headphones className="w-6 h-6 text-gray-700" />, title: "24/7 Support", desc: "Real humans. Real quick." },
              { icon: <Clock className="w-6 h-6 text-gray-700" />, title: "Time-Smart Itineraries", desc: "More wow, less wait." },
              { icon: <Wallet className="w-6 h-6 text-gray-700" />, title: "Pocket Friendly", desc: "Adventures that don’t break the bank." },
            ].map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="bg-white p-6 rounded-2xl shadow border border-gray-100">
                <div className="mb-3">{f.icon}</div>
                <h4 className="font-semibold">{f.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (Swiper) */}
      <section id="testimonials" className="py-14 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <SectionTitle eyebrow="Traveler Stories" title="Real trips. Real smiles." subtitle="A peek into chaos-turned-core-memories." />
          <Swiper modules={[Autoplay, Pagination]} loop={true} autoplay={{ delay: 3000 }} pagination={{ clickable: true }} slidesPerView={1} className="mt-6">
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="bg-white p-8 rounded-2xl shadow text-center">
                  <p className="text-lg italic">“{t.text}”</p>
                  <div className="mt-4 text-sm text-gray-600">— {t.author}</div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Newsletter / Lead Form */}
      <section id="newsletter" className="py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <SectionTitle eyebrow="Deals & Surprises" title="Get Unplanned deals in your inbox" subtitle="Sign up for flash sales, weekend escapes and last-minute steals." />
          <div id="lead-form" className="bg-white rounded-2xl border border-gray-100 shadow p-6 md:p-8">
            <form onSubmit={(e) => e.preventDefault()} className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input placeholder="Your name" className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <div className="mt-1 flex">
                  <div className="inline-flex items-center px-3 border border-r-0 border-gray-200 rounded-l-xl bg-gray-50">
                    <Mail className="w-4 h-4 text-gray-600" />
                  </div>
                  <input type="email" placeholder="you@example.com" className="w-full rounded-r-xl border border-gray-200 px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Budget (₹)</label>
                <input type="number" placeholder="e.g., 20000" className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Travel Month</label>
                <input type="month" className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Tell us your vibe</label>
                <textarea placeholder="mountains, beach, culture…" rows={4} className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 focus:ring-2 focus:ring-gray-900 focus:outline-none" />
              </div>

              <div className="md:col-span-2 flex items-center gap-3">
                <button className="px-6 py-3 rounded-full bg-gray-900 text-white font-medium">Send Request</button>
                <span className="text-sm text-gray-500">We’ll reply within a few hours.</span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Plane className="w-6 h-6 text-gray-800" />
              <span className="text-lg font-semibold">Unplanned Trips</span>
            </div>
            <p className="text-sm text-gray-600">Spontaneous, hassle-free trips crafted around your vibe and budget.</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><a href="#packages" className="hover:underline">Packages</a></li>
              <li><a href="#why-us" className="hover:underline">Why Us</a></li>
              <li><a href="#testimonials" className="hover:underline">Stories</a></li>
              <li><a href="#newsletter" className="hover:underline">Deals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Contact</h4>
            <p className="text-sm text-gray-600">Email: hello@unplannedtrips.in</p>
            <p className="text-sm text-gray-600 mt-1">Phone: +91 98765 43210</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Follow</h4>
            <div className="flex gap-3">
              <a className="text-sm text-gray-600 hover:underline" href="#">Instagram</a>
              <a className="text-sm text-gray-600 hover:underline" href="#">Facebook</a>
              <a className="text-sm text-gray-600 hover:underline" href="#">YouTube</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 text-xs text-gray-500 flex items-center justify-between">
            <span>© {new Date().getFullYear()} Unplanned Trips. All rights reserved.</span>
            <span>Made with ♥ for spontaneous souls.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------
   Package card component (Link)
   ------------------------------ */
// function LinkCard({ pkg }) {
//   // Navigate to detail page on click
//   return (
//     <Link to={/trip/${pkg.id}} className="block">
//       <div className="relative">
//         {/* <img src={pkg.img} alt={pkg.title} className="w-full h-56 object-cover" />
//         {pkg.badge && <span className="absolute top-3 left-3 text-xs font-semibold bg-gray-900 text-white px-2 py-1 rounded">{pkg.badge}</span>} */}
//       </div>
//       <div className="p-5">
//         <div className="flex items-start justify-between">
//           <div>
//             {/* <h3 className="text-lg font-semibold">{pkg.title}</h3>
//             <p className="text-sm text-gray-500 mt-1">{pkg.location} • <span className="text-gray-400">{pkg.duration}</span></p> */}
//           </div>
//           <div className="text-right">
//             <div className="text-sm text-gray-500">From</div>
//             {/* <div className="text-lg font-semibold text-gray-900">₹{pkg.price.toLocaleString("en-IN")}</div> */}
//           </div>
//         </div>

//         <div className="mt-4 flex gap-3">
//           <div className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gray-900 text-white text-sm font-medium">Book Now</div>
//           <div className="px-4 py-2 rounded-full border border-gray-200 text-sm">Details</div>
//         </div>
//       </div>
//     </Link>
//   );
// }

/* ------------------------------
   Trip Detail page
   ------------------------------ */
function TripDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const trip = useMemo(() => packages.find((p) => String(p.id) === String(id)), [id]);

  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center p-6">
          <h2 className="text-2xl font-semibold mb-3">Trip not found</h2>
          <p className="text-gray-600 mb-6">We couldn't find the trip you are looking for.</p>
          <button onClick={() => navigate("/")} className="px-4 py-2 bg-gray-900 text-white rounded-full">Back to Home</button>
        </div>
      </div>
    );
  }

  

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Back bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-700 hover:underline">← Back</button>
        <h3 className="font-semibold text-lg">{trip.title}</h3>
      </div>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <img src={trip.img} alt={trip.title} className="w-full h-72 object-cover" />
        </div>

        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h1 className="text-3xl font-semibold">{trip.title}</h1>
            <p className="text-gray-600 mt-2">{trip.location} • {trip.duration}</p>

            <div className="mt-6 space-y-6">
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="prose max-w-none">
                <p>{trip.description}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
                <h4 className="font-semibold mb-2">Highlights</h4>
                <ul className="list-disc ml-5 text-gray-700">
                  {trip.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
                <h4 className="font-semibold mb-2">Itinerary (sample)</h4>
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <p className="text-sm text-gray-700">Day 1: Arrival & local exploration. Day 2: Activity & sights. Day 3: Local market and departure. (Full itinerary shared after booking.)</p>
                </div>
              </motion.div>
            </div>
          </div>

          <aside className="md:col-span-1">
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-500">From</div>
                  <div className="text-2xl font-semibold">₹{trip.price.toLocaleString("en-IN")}</div>
                </div>
                <div className="text-sm text-gray-500 text-right">
                  <div>{trip.duration}</div>
                  <div className="mt-1 text-gray-400">{trip.category}</div>
                </div>
              </div>

              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-6 block w-full text-center px-4 py-3 bg-green-600 text-white rounded-full font-medium hover:opacity-95">
                Book Now via WhatsApp
              </a>

              <button onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })} className="mt-3 w-full px-4 py-2 border rounded-full text-sm">Ask a Question</button>
            </div>

            {/* Gallery */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Photos</h4>
              {/* <Swiper modules={[Autoplay, Pagination]} slidesPerView={1} pagination={{ clickable: true }} autoplay={{ delay: 2500 }} loop className="rounded-xl overflow-hidden">
                {trip.gallery.map((src, i) => (
                  <SwiperSlide key={i}>
                    <img src={src} alt={${trip.title} ${i}} className="w-full h-48 object-cover rounded-xl" />
                  </SwiperSlide>
                ))}
              </Swiper> */}
            </div>
          </aside>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 my-12">
        <button onClick={() => navigate("/")} className="text-sm text-gray-700 hover:underline">← Back to all packages</button>
      </div>
    </div>
  );
}

/* ------------------------------
   App: Router + pages
   ------------------------------ */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/trip/:id" element={<TripDetail />} />
      </Routes>
    </BrowserRouter>
  );
}