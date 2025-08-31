// UnplannedTrips.jsx
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, Compass, Clock, Wallet, Headphones, Star, MapPin, Calendar, IndianRupee, Mail } from "lucide-react";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

// --- Data (kept simple; replace with real data later) ---
const packagesData = [
  { 
    id: 1, 
    title: "Bali Paradise Weekend", 
    location: "Bali, Indonesia", 
    duration: "3 Days, 2 Nights", 
    price: 599, 
    originalPrice: 799,
    img: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=1600&auto=format&fit=crop", 
    badge: "Popular", 
    category: "Weekend",
    rating: 4.8,
    reviews: 142,
    capacity: "2-6 people",
    included: ["Beach Resort", "Cultural Tour", "Spa Access", "Airport Transfer"]
  },
  { 
    id: 2, 
    title: "Swiss Alps Adventure", 
    location: "Interlaken, Switzerland", 
    duration: "5 Days, 4 Nights", 
    price: 1299, 
    originalPrice: 1599,
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600&auto=format&fit=crop", 
    badge: "Popular", 
    category: "Popular",
    rating: 4.9,
    reviews: 89,
    capacity: "2-6 people",
    included: ["Mountain Lodge", "Scenic Trains", "Adventure Sports", "Hiking Guides"]
  },
  { 
    id: 3, 
    title: "Santorini Romance", 
    location: "Santorini, Greece", 
    duration: "4 Days, 3 Nights", 
    price: 899, 
    originalPrice: 1199,
    img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1600&auto=format&fit=crop", 
    category: "GirlBoy",
    rating: 4.7,
    reviews: 203,
    capacity: "2-6 people",
    included: ["Sunset Views", "Private Dinner", "Wine Tasting", "Luxury Hotel"]
  }
];

const categories = [
  { key: "All", label: "All Packages" },
  { key: "Weekend", label: "Weekend Trips" },
  { key: "Popular", label: "Most Popular" },
  { key: "GirlBoy", label: "Couples Trips" }
];

const testimonials = [
  { text: "Booked last minute and it turned into the best week of my life. Zero planning, 100% memories!", author: "Ananya Sharma" },
  { text: "Loved the spontaneity. Team handled everything so I could just explore.", author: "Rahul Verma" },
  { text: "Affordable and adventurous. The surprise add-ons were a cherry on top!", author: "Sara Thomas" }
];

const features = [
  { icon: Compass, title: "Spontaneous Routes", desc: "Curated surprises, zero stress." },
  { icon: Headphones, title: "24/7 Trip Support", desc: "Real humans. Real quick." },
  { icon: Clock, title: "Time-Smart Itineraries", desc: "More wow, less wait." },
  { icon: Wallet, title: "Pocket Friendly", desc: "Adventures that don’t break the bank." }
];

// small helper components
function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      {eyebrow && <span className="text-xs tracking-widest uppercase font-semibold text-teal-600">{eyebrow}</span>}
      <h2 className="text-3xl md:text-4xl font-extrabold mt-2 bg-gradient-to-r from-teal-600 via-orange-500 to-teal-600 bg-clip-text text-transparent">
        {title}
      </h2>
      {subtitle && <p className="text-gray-600 mt-3">{subtitle}</p>}
    </div>
  );
}

export default function UnplannedTrips() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPackage, setSelectedPackage] = useState(null);

  const filteredPackages = useMemo(() => {
    return activeCategory === "All" ? packagesData : packagesData.filter(x => x.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane className="w-6 h-6 text-teal-600" />
            <div className="font-extrabold text-lg">Unplanned <span className="text-teal-600">Trips</span></div>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-gray-700">
            <a href="#packages" className="hover:text-teal-600">Packages</a>
            <a href="#why-us" className="hover:text-teal-600">Why Us</a>
            <a href="#testimonials" className="hover:text-teal-600">Stories</a>
            <a href="#newsletter" className="hover:text-teal-600">Deals</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#plan" className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-teal-600 text-white text-sm shadow-lg hover:bg-teal-700 transition">
              <Compass className="w-4 h-4" /> Plan My Trip
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop" alt="hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-white/0" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[70vh] flex items-center">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl text-white">
            <p className="uppercase tracking-[0.25em] text-xs font-semibold text-white/80">Spontaneous • Affordable • Epic</p>
            <h1 className="mt-3 text-4xl md:text-6xl font-extrabold leading-tight">
              Where the Best Journeys Begin <span className="text-orange-300">Without Plans</span>
            </h1>
            <p className="mt-4 text-white/90 md:text-lg">Tell us your vibe and budget. We’ll craft the surprises. You just show up.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#packages" className="px-5 py-3 rounded-2xl bg-white text-gray-900 font-semibold shadow hover:shadow-md transition">Explore Packages</a>
              <a href="#newsletter" className="px-5 py-3 rounded-2xl bg-orange-500 text-white font-semibold shadow hover:bg-orange-600 transition">Get a Surprise Quote</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Carousel (Swiper) */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="featured" title="Trips For Every Mood" subtitle="Pick a mood — let us do the rest." />

          <div className="mt-6">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={14}
              slidesPerView={2.2}
              loop={true}
              autoplay={{ delay: 2200, disableOnInteraction: false }}
              breakpoints={{
                640: { slidesPerView: 3.5 },
                1024: { slidesPerView: 4.5 }
              }}
            >
              {categories.map((c) => (
                <SwiperSlide key={c.key}>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className={`w-full px-5 py-3 rounded-2xl text-sm font-semibold shadow-md transition-all ${
                      activeCategory === c.key ? "bg-orange-500 text-white scale-105" : "bg-white text-gray-700 hover:bg-orange-50"
                    }`}
                    onClick={() => setActiveCategory(c.key)}
                  >
                    {c.label}
                  </motion.button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="packages" title={activeCategory === "All" ? "Pick a Vibe — We’ll Handle the Plan" : categories.find(x => x.key === activeCategory)?.label} subtitle="Handpicked gateways for beach bums, mountain souls, and city explorers." />

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.38 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 cursor-pointer"
                  onClick={() => setSelectedPackage(pkg)}
                >
                  <div className="relative h-56">
                    <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover" />
                    {pkg.badge && <span className="absolute top-3 left-3 text-xs font-semibold bg-orange-500 text-white px-2 py-1 rounded-full">{pkg.badge}</span>}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-semibold text-gray-800">{pkg.rating} ({pkg.reviews})</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-2">
                      <span className="text-sm text-gray-600">{pkg.location}</span>
                      <h3 className="text-lg font-bold text-gray-900 mt-1">{pkg.title}</h3>
                    </div>

                    <div className="mb-3 flex items-center gap-4 text-sm text-gray-600">
                      <span className="inline-flex items-center gap-1"><Calendar className="w-4 h-4" />{pkg.duration}</span>
                      <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" />{pkg.capacity}</span>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">Included:</p>
                      <div className="grid grid-cols-2 gap-1">
                        {pkg.included.map((item, index) => (
                          <span key={index} className="text-xs text-gray-700 bg-gray-50 px-2 py-1 rounded">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-gray-900">${pkg.price}</span>
                        {pkg.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">${pkg.originalPrice}</span>
                        )}
                      </div>
                      <span className="text-sm text-gray-600">per person</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <a href="#newsletter" className="flex-1 text-center px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition transform group-hover:-translate-y-0.5">
                        Book Now →
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Package Details Modal */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="relative h-64">
                <img 
                  src={selectedPackage.img} 
                  alt={selectedPackage.title} 
                  className="w-full h-full object-cover rounded-t-2xl" 
                />
                <button
                  onClick={() => setSelectedPackage(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition"
                >
                  <span className="text-gray-800 font-bold">×</span>
                </button>
                {selectedPackage.badge && (
                  <span className="absolute top-4 left-4 text-xs font-semibold bg-orange-500 text-white px-3 py-1 rounded-full">
                    {selectedPackage.badge}
                  </span>
                )}
                <div className="absolute top-4 right-16 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-semibold text-gray-800">
                    {selectedPackage.rating} ({selectedPackage.reviews})
                  </span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="mb-4">
                  <span className="text-sm text-gray-600">{selectedPackage.location}</span>
                  <h2 className="text-2xl font-bold text-gray-900 mt-1">{selectedPackage.title}</h2>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-semibold">{selectedPackage.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Capacity</p>
                      <p className="font-semibold">{selectedPackage.capacity}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">What's Included:</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedPackage.included.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="text-3xl font-bold text-gray-900">${selectedPackage.price}</span>
                    {selectedPackage.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">${selectedPackage.originalPrice}</span>
                    )}
                  </div>
                  <span className="text-sm text-gray-600">per person</span>
                  {selectedPackage.originalPrice && (
                    <div className="mt-2">
                      <span className="text-sm text-green-600 font-semibold">
                        Save ${selectedPackage.originalPrice - selectedPackage.price} per person!
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition">
                    Book Now →
                  </button>
                  <button 
                    onClick={() => setSelectedPackage(null)}
                    className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Why Us */}
      <section id="why-us" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="why unplanned trips" title="Freedom First. Plans Later." subtitle="We design smart, spontaneous escapes that feel effortless and unforgettable." />

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="bg-white rounded-2xl p-6 shadow border border-gray-100">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-teal-700" />
                </div>
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-gray-600 mt-1">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (Swiper Autoplay) */}
      <section id="testimonials" className="py-14 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="traveler stories" title="Real Trips. Real Smiles." subtitle="A peek into chaos-turned-core-memories." />

          <div className="mt-6">
            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={1}
              loop={true}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              className="mx-auto"
            >
              {testimonials.map((t, i) => (
                <motion.div key={i}>
                  <SwiperSlide>
                    <div className="bg-white p-8 rounded-2xl shadow-md text-center">
                      <p className="text-lg italic mb-3">“{t.text}”</p>
                      <h4 className="font-semibold">{t.author}</h4>
                    </div>
                  </SwiperSlide>
                </motion.div>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="newsletter" className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="deals & surprises" title="Get Unplanned Deals in Your Inbox" subtitle="Sign up for flash sales, weekend escapes, and last-minute steals." />

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} id="lead-form" className="bg-white rounded-2xl border border-gray-100 shadow p-6 md:p-8">
            <form onSubmit={(e) => e.preventDefault()} className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-1">
                <label className="text-sm font-medium">Name</label>
                <input className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none" placeholder="Your name" />
              </div>

              <div className="md:col-span-1">
                <label className="text-sm font-medium">Email</label>
                <div className="mt-1 flex">
                  <div className="inline-flex items-center px-3 border border-r-0 border-gray-300 rounded-l-xl bg-gray-50">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input type="email" className="w-full rounded-r-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none" placeholder="you@example.com" />
                </div>
              </div>

              <div className="md:col-span-1">
                <label className="text-sm font-medium">Budget (₹)</label>
                <input type="number" className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none" placeholder="e.g., 20000" />
              </div>

              <div className="md:col-span-1">
                <label className="text-sm font-medium">Travel Month</label>
                <input type="month" className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none" />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium">Tell us your vibe (mountains, beach, culture…)</label>
                <textarea className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none" rows={4} placeholder="Drop a hint, we’ll plan the rest ✨" />
              </div>

              <div className="md:col-span-2 flex items-center gap-3">
                <button className="px-6 py-3 rounded-2xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition">Send Request</button>
                <span className="text-sm text-gray-500">We’ll reply within a few hours.</span>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-extrabold text-xl text-white">
              <Plane className="w-6 h-6 text-teal-400" />
              <span>Unplanned Trips</span>
            </div>
            <p className="mt-3 text-sm text-gray-400">Spontaneous, hassle-free trips crafted around your vibe and budget.</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#packages" className="hover:text-white">Packages</a></li>
              <li><a href="#why-us" className="hover:text-white">Why Us</a></li>
              <li><a href="#testimonials" className="hover:text-white">Stories</a></li>
              <li><a href="#newsletter" className="hover:text-white">Deals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: hello@unplannedtrips.in</li>
              <li>Phone: +91 98765 43210</li>
              <li>Mon–Sun: 9am – 9pm</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Follow</h4>
            <div className="flex gap-3 text-sm">
              <a className="hover:text-white" href="#">Instagram</a>
              <a className="hover:text-white" href="#">Facebook</a>
              <a className="hover:text-white" href="#">YouTube</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-gray-400 flex items-center justify-between">
            <span>© {new Date().getFullYear()} Unplanned Trips. All rights reserved.</span>
            <span>Made with ❤️ for spontaneous souls.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
