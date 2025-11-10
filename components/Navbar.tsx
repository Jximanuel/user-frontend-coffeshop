"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Home, ShoppingBag, User } from "lucide-react"
import { useEffect, useState } from "react"

export default function NavbarComponents() {
  const pathname = usePathname()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("auth_token")
    setIsLoggedIn(!!token) // true kalau ada token
  }, [])

  const menu = [
    { name: "Home", icon: <Home size={24} />, href: "/" },
    { name: "Product", icon: <ShoppingBag size={24} />, href: "/product" },
    { name: "Order", icon: <ShoppingBag size={24} />, href: "/order" }, // ✅ ganti icon Clock jadi ShoppingBag
    {
      name: isLoggedIn ? "Profile" : "Signup",
      icon: <User size={24} />,
      href: isLoggedIn ? "/profile" : "/signup",
    },
  ]

  return (
    <>
      {/* 💻 Navbar atas (desktop) */}
      <div className="hidden md:flex justify-between items-center gap-4 px-6 py-6 border-gray-200 bg-white/80 backdrop-blur-md fixed top-0 left-0 right-0 z-40">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href={"/"} className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="currentColor"
              className="bi bi-claude text-emerald-800"
              viewBox="0 0 16 16"
            >
              <path d="m3.127 10.604 3.135-1.76..." />
            </svg>
            <h1 className="text-3xl font-semibold text-emerald-800">CoffeYuk</h1>
          </Link>
        </div>

        {/* Menu Desktop */}
        <ul className="gap-6 hidden md:flex items-center text-gray-700 text-lg">
          <Link href={"/"}>Home</Link>
          <Link href={"/product"}>Product</Link>
          <Link href={"/order"}>Order</Link>
          <Link href={isLoggedIn ? "/profile" : "/signup"}>
            {isLoggedIn ? "Profile" : "Signup"}
          </Link>
        </ul>
      </div>

      {/* 📱 Bottom Navbar (mobile only) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-[0_-2px_10px_rgba(0,0,0,0.1)] flex justify-around items-center py-2 z-50 rounded-t-2xl border-t border-gray-200">
        {menu.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className="relative flex flex-col items-center text-gray-500 hover:text-emerald-600"
            >
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute -top-1 w-2 h-2 bg-emerald-500 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
              <div className={`${isActive ? "text-emerald-600" : ""}`}>
                {item.icon}
              </div>
              <span
                className={`text-xs ${
                  isActive ? "text-emerald-600 font-semibold" : "text-gray-500"
                }`}
              >
                {item.name}
              </span>
            </Link>
          )
        })}
      </nav>
    </>
  )
}
