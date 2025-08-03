import Link from "next/link";
import React from "react";

export const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-6 py-4 sticky">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600 tracking-wide">
          MyServiceApp
        </div>

        <ul className="flex space-x-8 text-gray-700 font-semibold uppercase text-sm">
          <li>
            <Link
              href="/"
              className="hover:text-blue-600 transition-colors duration-300"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/services"
              className="hover:text-blue-600 transition-colors duration-300"
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="hover:text-blue-600 transition-colors duration-300"
            >
              About
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};
