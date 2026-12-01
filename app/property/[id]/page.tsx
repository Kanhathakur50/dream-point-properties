"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { defaults, fullNumber, type Item } from "@/data/properties";

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<Item | null | undefined>(undefined);
  const [imgOk, setImgOk] = useState(true);

  useEffect(() => {
    const posts: Item[] = JSON.parse(localStorage.getItem("posts") || "[]");
    const found = [...posts, ...defaults].find((p) => String(p.id) === id);
    setItem(found ?? null);
  }, [id]);

  if (item === undefined) return <div className="detail">Loading...</div>;

  if (item === null) {
    return (
      <div className="detail">
        <Link href="/" className="back">← Back to properties</Link>
        <p>Property not found.</p>
      </div>
    );
  }

  const num = fullNumber(item.phone);
  const msg = encodeURIComponent(
    `Hi, I would like more information about "${item.title}" (${item.loc}).`
  );

  return (
    <div className="detail">
      <Link href="/#props" className="back">← Back to properties</Link>

      {item.img && imgOk ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.img}
          alt={item.title}
          className="detail-img"
          onError={() => setImgOk(false)}
        />
      ) : (
        <div className="detail-noimg">{item.icon}</div>
      )}

      <div className="detail-box">
        <span className="detail-tag">{item.type}</span>
        <h1>{item.title}</h1>
        <p className="detail-meta">📍 {item.loc}</p>
        <p className="detail-meta">{item.info}</p>
        <p className="detail-price">{item.price}</p>
        {item.ownerName && <p className="by">Posted by {item.ownerName}</p>}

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

        <iframe
          src={`https://maps.google.com/maps?q=${encodeURIComponent(item.loc)}&z=14&output=embed`}
          loading="lazy"
          title="Property location"
        />
      </div>
    </div>
  );
