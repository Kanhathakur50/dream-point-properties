"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const load = () => {
      const u = localStorage.getItem("currentUser");
      setUser(u ? JSON.parse(u).name : null);
    };
    load();
    window.addEventListener("authchange", load);
    return () => window.removeEventListener("authchange", load);
  }, []);

  const logout = () => {
    localStorage.removeItem("currentUser");
    window.dispatchEvent(new Event("authchange"));
  };

  return (
    <div className="navbar">
      <h2>
        Dream<span>Point</span>
      </h2>
      <div className="nav-right">
        <Link href="/">Home</Link>
        <Link href="/#props">Properties</Link>
        <Link href="/#contact">Contact</Link>
        {user ? (
          <>
            <Link href="/post" className="nav-btn">+ Post Property</Link>
            <span className="hello">Hi, {user}</span>
            <button className="nav-btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link href="/login" className="nav-btn">Login</Link>
            <Link href="/signup" className="nav-btn">Sign Up</Link>
          </>
        )}
      </div>
    </div>
  );
}