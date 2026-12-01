"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Review = {
  id: number;
  name: string;
  rating: number;
  text: string;
  email?: string;
  date: string;
};

const sample: Review[] = [
  { id: -1, name: "Rahul Sharma", rating: 5, text: "Very smooth experience. The team showed me several options in Noida and helped with all the paperwork.", date: "Oct 2026" },
  { id: -2, name: "Priya Verma", rating: 4, text: "Found a great 3BHK apartment within my budget. Quick responses on WhatsApp.", date: "Sep 2026" },
  { id: -3, name: "Amit Singh", rating: 5, text: "Honest advice and transparent pricing. Highly recommended for buying a plot.", date: "Aug 2026" },
];

const stars = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

export default function Reviews() {
  const [list, setList] = useState<Review[]>([]);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  useEffect(() => {
    setList(JSON.parse(localStorage.getItem("reviews") || "[]"));
    const load = () => {
      const u = localStorage.getItem("currentUser");
      setUser(u ? JSON.parse(u) : null);
    };
    load();
    window.addEventListener("authchange", load);
    return () => window.removeEventListener("authchange", load);
  }, []);

  const save = (next: Review[]) => {
    setList(next);
    localStorage.setItem("reviews", JSON.stringify(next));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !text.trim()) return;
    const r: Review = {
      id: Date.now(),
      name: user.name,
      email: user.email,
      rating,
      text: text.trim(),
      date: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
    };
    save([r, ...list]);
    setText("");
    setRating(5);
  };

  const remove = (id: number) => {
    if (confirm("Delete your review?")) save(list.filter((r) => r.id !== id));
  };

  const all = [...list, ...sample];
  const avg = (all.reduce((s, r) => s + r.rating, 0) / all.length).toFixed(1);

  return (
    <div className="section" id="reviews">
      <h2>Customer Reviews</h2>
      <p className="avg">
        <b>{avg}</b> / 5 &nbsp;
        <span className="stars">{stars(Math.round(Number(avg)))}</span>
        &nbsp; ({all.length} reviews)
      </p>

      <div className="review-grid">
        {all.map((r) => (
          <div className="review-card" key={r.id}>
            <span className="stars">{stars(r.rating)}</span>
            <p className="text">&ldquo;{r.text}&rdquo;</p>
            <p className="who">{r.name}</p>
            <p className="date">{r.date}</p>
            {r.email && user && r.email === user.email && (
              <button className="del-btn" onClick={() => remove(r.id)}>
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {user ? (
        <form className="review-form" onSubmit={submit}>
          <h3>Write a Review</h3>
          <div className="star-pick">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                className={n <= rating ? "on" : ""}
                onClick={() => setRating(n)}
                aria-label={`${n} stars`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            required
            placeholder="Share your experience..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button>Submit Review</button>
        </form>
      ) : (
        <p className="login-note">
          <Link href="/login">Login</Link> to write a review.
        </p>
      )}
    </div>
  );
}