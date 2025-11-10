"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // contoh ambil order_id dari query ?order_id=123
  const orderId = searchParams.get("order_id");

  useEffect(() => {
    // bisa kamu pakai untuk update status ke backend
    console.log("Pembayaran sukses untuk order:", orderId);
  }, [orderId]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-50 text-center p-6">
      <CheckCircle className="text-green-600 w-20 h-20 mb-6" />

      <h1 className="text-3xl font-semibold text-green-700 mb-2">
        Pembayaran Berhasil!
      </h1>

      <p className="text-gray-600 mb-4">
        Terima kasih! Pembayaran kamu telah kami terima.
      </p>

      {orderId && (
        <p className="text-gray-500 mb-6">
          ID Pesanan: <span className="font-medium">{orderId}</span>
        </p>
      )}

      <button
        onClick={() => router.push("/")}
        className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
      >
        Kembali ke Beranda
      </button>
    </div>
  );
}
