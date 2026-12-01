"use client";

import { useEffect, useState } from "react";
import Reviews from "@/components/Reviews";

const OFFICE = "918708247758";

type Item = {
  id: number;
  title: string;
  loc: string;
  info: string;
  price: string;
  type: string;
  img: string;
  icon: string;
  phone?: string;
  owner?: string;
  ownerName?: string;
};

const defaults: Item[] = [
  { id: 1, title: "Royal Villa", loc: "Sector 150, Noida", info: "4 Beds | 4 Baths | 3200 sq ft", price: "₹4.2 Cr", type: "Villa", img: "/images/p1.jpg", icon: "🏡" },
  { id: 2, title: "Luxury Apartment", loc: "Greater Noida West", info: "3 Beds | 3 Baths | 1850 sq ft", price: "₹1.35 Cr", type: "Apartment", img: "/images/p2.jpg", icon: "🏢" },
  { id: 3, title: "Green Valley Plot", loc: "Yamuna Expressway", info: "250 sq yd", price: "₹85 Lakh", type: "Plot", img: "/images/p3.jpg", icon: "🌳" },
  { id: 4, title: "Golden Orchid Villa", loc: "Sector 128, Noida", info: "5 Beds | 5 Baths | 4500 sq ft", price: "₹5.6 Cr", type: "Villa", img: "/images/p4.jpg", icon: "🏡" },
  { id: 5, title: "Urban Nest 2BHK", loc: "Sector 137, Noida", info: "2 Beds | 2 Baths | 1050 sq ft", price: "₹78 Lakh", type: "Apartment", img: "/images/p5.jpg", icon: "🏢" },
  { id: 6, title: "Business Hub", loc: "Sector 62, Noida", info: "Office | 2400 sq ft", price: "₹2.8 Cr", type: "Commercial", img: "/images/p6.jpg", icon: "🏬" },
];

const types = ["All", "Villa", "Apartment", "Plot", "Commercial", "Other"];

function fullNumber(raw?: string) {
  const d = (raw || OFFICE).replace(/\D/g, "");
  return d.length === 10 ? "91" + d : d;
}

export default function Home() {
  const [posts, setPosts] = useState<Item[]>([]);
  const [me, setMe] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");
  const [place, setPlace] = useState("All");

  useEffect(() => {
    setPosts(JSON.parse(localStorage.getItem("posts") || "[]"));
    const u = localStorage.getItem("currentUser");
    setMe(u ? JSON.parse(u).email : null);
  }, []);

  const remove = (id: number) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    const left = posts.filter((p) => p.id !== id);
    setPosts(left);
    localStorage.setItem("posts", JSON.stringify(left));
  };

  const all = [...posts, ...defaults];

  const places = Array.from(
    new Map(all.map((p) => [p.loc.trim().toLowerCase(), p.loc.trim()])).values()
  ).sort();

  const filtered = all.filter((p) => {
    const text = (p.title + " " + p.loc + " " + p.info).toLowerCase();
    return (
      text.includes(q.trim().toLowerCase()) &&
      (type === "All" || p.type === type) &&
      (place === "All" || p.loc.trim().toLowerCase() === place.toLowerCase())
    );
  });

  const clear = () => {
    setQ("");
    setType("All");
    setPlace("All");
  };

  return (
    <>
      <div className="hero" id="home">
        <h1>
          Find Your <span>Dream</span> Home
        </h1>
        <p>Best villas, flats and plots in Noida and Greater Noida</p>
        <a href="#props" className="btn">
          View Properties
        </a>
      </div>

      <div className="section" id="props">
        <h2>Our Properties</h2>

        <div className="filter-bar">
          <input
            placeholder="Search by title or location..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {types.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? "All Types" : t}
              </option>
            ))}
          </select>
          <select value={place} onChange={(e) => setPlace(e.target.value)}>
            <option value="All">All Locations</option>
            {places.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
          <button className="clear-btn" onClick={clear}>
            Clear
          </button>
        </div>

        <p className="count">
          {filtered.length} {filtered.length === 1 ? "property" : "properties"} found
        </p>

        <div className="cards">
          {filtered.length === 0 && (
            <p className="none">No properties found. Try changing the filters.</p>
          )}
          {filtered.map((p) => {
            const num = fullNumber(p.phone);
            const msg = encodeURIComponent(
              `Hi, I would like more information about "${p.title}" (${p.loc}).`
            );
            return (
              <div className="card" key={p.id}>
                <div className="pic">
                  <span style={{ fontSize: 60 }}>{p.icon}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={p.title}
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                  <span className="tag">{p.type}</span>
                  {p.owner && <span className="new-tag">User Post</span>}
                </div>
                <div className="info">
                  <h3>{p.title}</h3>
                  <p>
                    📍{" "}
                    <a
                      className="map-link"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.loc)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {p.loc} (View Map)
                    </a>
                  </p>
                  <p>{p.info}</p>
                  <span className="price">{p.price}</span>
                  {p.ownerName && <p className="by">Posted by {p.ownerName}</p>}

                  <div className="actions">
                    <a
                      className="wa-btn"
                      href={`https://wa.me/${num}?text=${msg}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp
                    </a>
                    <a className="call-btn" href={`tel:+${num}`}>
                      Call
                    </a>
                  </div>

                  {p.owner && p.owner === me && (
                    <button className="del-btn" onClick={() => remove(p.id)}>
                      Delete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Reviews />

      <div className="section" id="location" style={{ paddingBottom: 20 }}>
        <h2>Our Location</h2>
        <p className="address">
          📍 Dream Point Properties, Greater Noida, Uttar Pradesh
          <br />
          📞 +91 87082 47758 &nbsp;|&nbsp; 🕘 Mon - Sat, 10 AM - 7 PM
        </p>
      </div>
      <div className="map-box">
        <iframe
          src="https://maps.google.com/maps?q=Greater+Noida&t=&z=13&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          title="Office location"
        />
      </div>

      <div className="section" id="contact">
        <h2>Contact Us</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you! We will contact you soon.");
            e.currentTarget.reset();
          }}
        >
          <input required placeholder="Your Name" />
          <input required placeholder="Phone Number" />
          <textarea rows={4} placeholder="Your Message" />
          <button>Send Enquiry</button>
        </form>
      </div>

      <footer>© 2026 Dream Point Properties | Greater Noida</footer>
    </>
  );
}