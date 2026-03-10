"use client";
import { motion } from "framer-motion";
import { Home, User, Briefcase, BookText, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/", icon: <Home size={16} /> },
  { name: "About", href: "/about", icon: <User size={16} /> },
  { name: "Work", href: "/work", icon: <Briefcase size={16} /> },
  { name: "Blog", href: "/blog", icon: <BookText size={16} /> },
  { name: "Gallery", href: "/gallery", icon: <ImageIcon size={16} /> },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <div className="fixed top-8 left-0 right-0 z-50 flex justify-center px-6">
      <nav className="flex items-center gap-1 px-2 py-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full">
        {navItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.href} 
            className={`flex items-center gap-2 px-4 py-2 text-sm transition-all rounded-full ${
              pathname === item.href ? "text-white bg-white/10" : "text-gray-400 hover:text-white"
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}