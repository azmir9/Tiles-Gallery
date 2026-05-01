"use client";

import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  // 🔥 temporary auth state (later replace with real auth)
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="border-b px-4">
      <nav className="max-w-7xl mx-auto flex justify-between items-center py-4">

        {/* 🔵 LEFT: Logo */}
        <Link href="/" className="font-black text-xl">
          Tiles Gallery
        </Link>

        {/* 🟡 CENTER: Navigation Links */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/all-tiles">All Tiles</Link>
          </li>
          <li>
            <Link href="/my-profile">My Profile</Link>
          </li>
        </ul>

        {/* 🔴 RIGHT: Auth Section */}
        <div className="flex items-center gap-4 text-sm">
          {!user ? (
            // ❌ Logged Out
            <Link
              href="/login"
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Login
            </Link>
          ) : (
            // ✅ Logged In
            <>
              <Link href="/my-profile" className="font-semibold">
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>

      </nav>
    </div>
  );
};

export default Navbar;