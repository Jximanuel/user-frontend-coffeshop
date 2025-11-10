"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShoppingCart, X, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Product {
  id?: number;
  productName: string;
  productPrice: number;
  size?: string;
  Desc?: string;
  imageProduct?: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  quantity?: number;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [loading, setLoading] = useState<boolean>(true);
  const [userName, setUserName] = useState<string>("");
  const [cart, setCart] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState<boolean>(false);
  const router = useRouter();

  const categories = ["All", "Kopi", "Teh", "Coklat", "Roti"];

  // 🔹 Ambil user dari token
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) return;
    try {
      const base64Payload = token.split(".")[1];
      const decodedPayload = JSON.parse(atob(base64Payload));
      setUserName(decodedPayload.name || decodedPayload.email || "User");
    } catch (err) {
      console.error("Gagal decode token:", err);
    }
  }, []);

  // 🔹 Ambil produk dari backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/product/getallproduct");
        setProducts(res.data);
      } catch (error) {
        console.error("❌ Gagal memuat produk:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 🔹 Ambil data kategori & keranjang dari localStorage
  useEffect(() => {
    const savedCategory = localStorage.getItem("selectedCategory");
    const savedCart = localStorage.getItem("cart");

    if (savedCategory) setSelectedCategory(savedCategory);
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // 🔹 Simpan kategori & keranjang ke localStorage setiap kali berubah
  useEffect(() => {
    localStorage.setItem("selectedCategory", selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // 🔹 Filter kategori
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  // 🔹 Tambah ke keranjang
  const handleAddToCart = (product: Product) => {
    const existingItem = cart.find((item) => item.productName === product.productName);
    if (existingItem) {
      setCart((prev) =>
        prev.map((item) =>
          item.productName === product.productName
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      );
    } else {
      setCart((prev) => [...prev, { ...product, quantity: 1 }]);
    }

    // ✅ Tampilkan alert animasi singkat
    const alert = document.createElement("div");
    alert.textContent = `${product.productName} ditambahkan ke keranjang 🛒`;
    alert.className =
      "fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-[#3b2f25] text-white px-4 py-2 rounded-lg shadow-lg z-[9999] text-sm animate-fadeInOut";
    document.body.appendChild(alert);
    setTimeout(() => alert.remove(), 2000);
  };

  // 🔹 Hapus dari keranjang
  const handleRemove = (name: string) => {
    setCart((prev) => prev.filter((item) => item.productName !== name));
  };

  // 🔹 Lanjut ke pembayaran
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("🛒 Keranjang masih kosong!");
      return;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    router.push("/order");
  };

  // 🔹 Hitung total
  const total = cart.reduce(
    (sum, item) => sum + item.productPrice * (item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen bg-[#fffaf5] py-10 px-4 sm:px-8 md:px-16">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#3b2f25] flex justify-center items-center gap-2">
          Popular Drinks <span>☕</span>
        </h1>
        <p className="text-gray-600 text-sm sm:text-base mt-2">
          Pilih minuman favoritmu hari ini
        </p>
      </div>

      {/* Filter Kategori */}
      <div className="flex overflow-x-auto gap-3 pb-4 mb-10 scrollbar-hide justify-center">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
              selectedCategory === cat
                ? "bg-[#3b2f25] text-white shadow-md"
                : "bg-white text-[#3b2f25] border border-gray-300 hover:bg-[#f3eae0]"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Produk */}
      {loading ? (
        <div className="text-center text-gray-500 mt-10 animate-pulse">
          ⏳ Memuat produk...
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.productName}
              whileHover={{ y: -3 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              {/* Gambar */}
              <div className="relative w-full aspect-square overflow-hidden">
                <img
                  src={product.imageProduct || "/placeholder.jpg"}
                  alt={product.productName}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute top-2 right-2 bg-white/90 text-[#3b2f25] text-xs px-2 py-0.5 rounded-md shadow-sm capitalize">
                  {product.category || "menu"}
                </span>
              </div>

              {/* Info */}
              <div className="p-3 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-sm sm:text-base text-[#3b2f25] truncate">
                    {product.productName}
                  </h3>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={`${
                          i < (product.rating || 4)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">
                      {product.reviewCount || 0}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {product.Desc || "Nikmati cita rasa terbaik dari kami."}
                  </p>
                </div>

                {/* Harga & Tombol */}
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[#8B5E3C] font-bold text-sm sm:text-base">
                    Rp {Number(product.productPrice).toLocaleString("id-ID")}
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleAddToCart(product)}
                    className="bg-[#3b2f25] text-white text-xs sm:text-sm px-3 py-1.5 rounded-full font-medium hover:bg-[#2b221b]"
                  >
                    +
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 🔹 Tombol Keranjang Floating */}
      {cart.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-16 sm:bottom-6 right-4 bg-[#3b2f25] text-white rounded-full shadow-xl flex items-center gap-3 px-5 py-3 cursor-pointer hover:bg-[#2b221b] z-50"
          onClick={() => setShowCart(true)}
        >
          <ShoppingCart size={20} />
          <span className="text-sm font-semibold">
            {cart.length} Item • Rp {total.toLocaleString("id-ID")}
          </span>
        </motion.div>
      )}

      {/* 🔹 Popup Keranjang */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-[999]"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl w-[90%] sm:w-[500px] max-h-[80vh] overflow-y-auto p-6 relative"
            >
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-black"
                onClick={() => setShowCart(false)}
              >
                <X size={20} />
              </button>
              <h2 className="text-xl font-bold text-[#3b2f25] mb-4">Keranjang 🛒</h2>

              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-10">
                  Keranjang masih kosong
                </p>
              ) : (
                <div className="space-y-3">
                  {cart.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between bg-[#faf7f3] p-3 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.imageProduct || "/placeholder.jpg"}
                          alt={item.productName}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-[#3b2f25]">
                            {item.productName}
                          </p>
                          <p className="text-xs text-gray-500">
                            x{item.quantity} • Rp{" "}
                            {Number(item.productPrice * (item.quantity || 1)).toLocaleString(
                              "id-ID"
                            )}
                          </p>
                        </div>
                      </div>
                      <Trash2
                        size={16}
                        className="text-gray-400 hover:text-red-500 cursor-pointer"
                        onClick={() => handleRemove(item.productName)}
                      />
                    </div>
                  ))}

                  <div className="border-t border-gray-200 pt-3 mt-4">
                    <div className="flex justify-between text-[#3b2f25] font-semibold">
                      <span>Total:</span>
                      <span>Rp {total.toLocaleString("id-ID")}</span>
                    </div>

                    <button
                      onClick={handleCheckout}
                      className="w-full mt-4 bg-[#3b2f25] text-white py-2.5 rounded-xl hover:bg-[#2b221b] transition"
                    >
                      Lanjut ke Pembayaran
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔹 Animasi alert singkat */}
      <style jsx global>{`
        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          10% {
            opacity: 1;
            transform: translateY(0);
          }
          90% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-10px);
          }
        }
        .animate-fadeInOut {
          animation: fadeInOut 2s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
