"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Reviews from "@/components/Reviews";
import { defaults, fullNumber, type Item } from "@/data/properties";

const types = ["All", "Villa", "Apartment", "Plot", "Commercial", "Other"];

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
                <Link href={`/property/${p.id}`} className="pic">
                  <span style={{ fontSize: 60 }}>{p.icon}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.img}
                    alt={p.title}
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                  <span className="tag">{p.type}</span>
                  {p.owner && <span className="new-tag">User Post</span>}
                </Link>
                <div className="info">
                  <h3>
                    <Link href={`/property/${p.id}`} className="title-link">
                      {p.title}
                    </Link>
                  </h3>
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

                  <Link href={`/property/${p.id}`} className="detail-link">
                    View Details →
                  </Link>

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

      <div className="about-wrap">
        <div className="section" id="about">
          <h2>About Us</h2>
          <p className="about-text">
            Dream Point Properties helps families and investors find the right
            villa, apartment, plot or commercial space in Noida and Greater
            Noida. Browse listings, contact owners directly on WhatsApp, and
            post your own property in minutes.
          </p>
          <div className="feat-grid">
            <div className="feat-box">
              <h4>Wide Choice</h4>
              <p>Villas, apartments, plots and commercial spaces in one place.</p>
            </div>
            <div className="feat-box">
              <h4>Prime Locations</h4>
              <p>Properties across Noida, Greater Noida and Yamuna Expressway.</p>
            </div>
            <div className="feat-box">
              <h4>Direct Contact</h4>
              <p>Chat or call the owner directly with one tap.</p>
            </div>
            <div className="feat-box">
              <h4>Post Your Own</h4>
              <p>Sign up and list your property with photos for free.</p>
            </div>
          </div>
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