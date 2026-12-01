"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")).trim().toLowerCase();
    const password = String(f.get("password"));

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u: { email: string; password: string }) =>
        u.email === email && u.password === password
    );

    if (!user) return setError("Email ya password galat hai");

    localStorage.setItem(
      "currentUser",
      JSON.stringify({ name: user.name, email: user.email })
    );
    window.dispatchEvent(new Event("authchange"));
    router.push("/");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-box">
        <h2>Welcome Back</h2>
        <p className="sub">Apne account mein login karo</p>
        <form onSubmit={handleSubmit}>
          <input name="email" type="email" required placeholder="Email" />
          <input name="password" type="password" required placeholder="Password" />
          {error && <p className="error">{error}</p>}
          <button>Login</button>
        </form>
        <p className="switch">
          Account nahi hai? <Link href="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}