"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";




import axios from "axios";

interface CartItem {
  productName: string;
  productPrice: number;
  quantity: number;
}

export default function OrderPage() {
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [userName, setUserName] = useState<string>("");
  const [IDuser, setIDuser] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);``

  // Ambil user dari token (bisa JWT atau JSON biasa)
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      try {
        const parsed = JSON.parse(token);
        setUserName(parsed.username || parsed.userName || parsed.name || "");
        setIDuser(parsed.IDuser || parsed.id || "");
      } catch {
        try {
          const base64Payload = token.split(".")[1];
          const decoded = JSON.parse(atob(base64Payload));
          setUserName(decoded.username || decoded.userName || decoded.name || "");
          setIDuser(decoded.IDuser || decoded.id || "");
        } catch (err) {
          console.error("❌ Token tidak bisa dibaca:", err);
        }
      }
    }
  }, []);

  // Ambil cart dari localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    setLoading(false);
  }, []);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.productPrice * item.quantity,
    0
  );

  const handleSubmitOrder = async () => {
  if (!userName) {
    alert("Harap login terlebih dahulu!");
    return;
  }

  if (!IDuser) {
    alert("ID user tidak ditemukan, harap login ulang!");
    return;
  }

  if (cart.length === 0) {
    alert("Keranjang kosong!");
    return;
  }

  console.log("🧍‍♂️ Data user:", { userName, IDuser });
  console.log("🛒 Data cart:", cart);

  try {
    // 1️⃣ Kirim data order ke backend
    const res = await axios.post(
      `http://localhost:5000/api/order/create/${IDuser}`,
      {
        userName,
        items: cart,
      }
    );

    console.log("✅ Response server:", res.data);

    const { token } = res.data;

    // 2️⃣ Hapus cart
    localStorage.removeItem("cart");
    setCart([]);

    // 3️⃣ Langsung buka popup pembayaran Snap
    if (window.snap && token) {
      window.snap.pay(token, {
        onSuccess: (result) => {
          console.log("Pembayaran sukses:", result);
          alert("🎉 Pembayaran berhasil!");
          // bisa redirect ke halaman sukses
          router.push("/success");
        },
        onPending: (result) => {
          console.log("Pembayaran pending:", result);
          alert("⏳ Pembayaran sedang diproses.");
          router.push("/pending");
        },
        onError: (result) => {
          console.log("Pembayaran gagal:", result);
          alert("❌ Terjadi kesalahan pada pembayaran.");
        },
        onClose: () => {
          console.log("Popup ditutup tanpa membayar");
          alert("Popup pembayaran ditutup.");
        },
      });
    } else {
      alert("Gagal memuat pembayaran Midtrans.");
    }
  } catch (err) {
    console.error("❌ Gagal membuat order:", err);
    alert("error");
  }
};


  if (loading)
    return (
      <div className="text-center p-10 text-gray-500">Memuat pesanan...</div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-6 md:mt-20">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          🧾 Pesanan Kamu
        </h1>

        {!userName ? (
          <p className="text-gray-500 text-center">
            Kamu belum login. Silakan login terlebih dahulu.
          </p>
        ) : cart.length === 0 ? (
          <p className="text-gray-500 text-center">
            Belum ada item dalam pesananmu.
          </p>
        ) : (
          <>
            <div className="space-y-4">
              {cart.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center border-b border-gray-200 pb-2"
                >
                  <div>
                    <h3 className="font-semibold text-gray-700">
                      {item.productName}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {item.quantity} × Rp{" "}
                      {item.productPrice.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <p className="font-semibold text-gray-800">
                    Rp{" "}
                    {(item.productPrice * item.quantity).toLocaleString("id-ID")}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between text-lg font-semibold text-gray-800 border-t pt-4">
              <span>Total Pembayaran:</span>
              <span>Rp {totalPrice.toLocaleString("id-ID")}</span>
            </div>

            <button
              onClick={handleSubmitOrder}
              className="w-full mt-8 bg-[#3b2f25] text-white py-3 rounded-xl font-medium hover:bg-[#2b221b] transition"
            >
              Konfirmasi Pesanan
            </button>
          </>
        )}
      </div>
    </div>
  );
}
