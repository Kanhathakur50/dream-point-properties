"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 800 / img.width);
        const c = document.createElement("canvas");
        c.width = img.width * scale;
        c.height = img.height * scale;
        c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.7));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function PostPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [img, setImg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const u = localStorage.getItem("currentUser");
    if (!u) router.push("/login");
    else setUser(JSON.parse(u));
  }, [router]);

  const pickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImg(await resizeImage(file));
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const f = new FormData(e.currentTarget);

    const post = {
      id: Date.now(),
      title: String(f.get("title")),
      type: String(f.get("type")),
      loc: String(f.get("loc")).trim(),
      price: String(f.get("price")),
      phone: String(f.get("phone")),
      info: String(f.get("info")),
      img,
      icon: "🏠",
      owner: user.email,
      ownerName: user.name,
    };

    try {
      const posts = JSON.parse(localStorage.getItem("posts") || "[]");
      posts.unshift(post);
      localStorage.setItem("posts", JSON.stringify(posts));
      router.push("/#props");
    } catch {
      setError("Save nahi ho paya. Photo chhoti ya kam posts try kar.");
    }
  };

  if (!user) return null;

  return (
    <div className="post-box">
      <h2>Post Your Property</h2>
      <form onSubmit={submit}>
        <input name="title" required placeholder="Title (e.g. 3BHK Flat for Sale)" />
        <select name="type">
          <option>Villa</option>
          <option>Apartment</option>
          <option>Plot</option>
          <option>Commercial</option>
          <option>Other</option>
        </select>
        <input
          name="loc"
          required
          list="places"
          placeholder="Location (e.g. Sector 62, Noida)"
        />
        <datalist id="places">
          <option value="Noida" />
          <option value="Greater Noida" />
          <option value="Greater Noida West" />
          <option value="Yamuna Expressway" />
          <option value="Ghaziabad" />
          <option value="Delhi" />
          <option value="Gurgaon" />
        </datalist>
        <input name="price" required placeholder="Price (e.g. ₹50 Lakh)" />
        <input
          name="phone"
          type="tel"
          required
          placeholder="Aapka Phone / WhatsApp number"
        />
        <textarea name="info" rows={3} required placeholder="Details (beds, area, kuch bhi)" />
        <input type="file" accept="image/*" onChange={pickImage} />
        {img && <img src={img} alt="preview" className="preview" />}
        {error && <p className="error" style={{ color: "#c62828" }}>{error}</p>}
        <button>Post Now</button>
      </form>
    </div>
  );
}