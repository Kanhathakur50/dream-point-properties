"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Signup() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    const email = String(f.get("email")).trim().toLowerCase();
    const phone = String(f.get("phone")).trim();
    const password = String(f.get("password"));
    const confirm = String(f.get("confirm"));

    if (password.length < 6) return setError("Password must be at least 6 characters");
    if (password !== confirm) return setError("Passwords do not match");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u: { email: string }) => u.email === email)) {
      return setError("This email is already registered");
    }

    users.push({ name, email, phone, password });
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify({ name, email }));
    window.dispatchEvent(new Event("authchange"));
    router.push("/");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-box">
        <h2>Create Account</h2>
        <p className="sub">Sign up to post properties and send enquiries</p>
        <form onSubmit={handleSubmit}>
          <input name="name" required placeholder="Full Name" />
          <input name="email" type="email" required placeholder="Email" />
          <input name="phone" type="tel" required placeholder="Phone Number" />
          <input name="password" type="password" required placeholder="Password" />
          <input name="confirm" type="password" required placeholder="Confirm Password" />
          {error && <p className="error">{error}</p>}
          <button>Sign Up</button>
        </form>
        <p className="switch">
          Already have an account? <Link href="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}