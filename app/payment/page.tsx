"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

// Tambahkan deklarasi global untuk Snap agar TypeScript tidak error
declare global {
  interface Window {
    snap: {
      pay: (
        token: string,
        callbacks: {
          onSuccess?: (result: any) => void;
          onPending?: (result: any) => void;
          onError?: (result: any) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

export default function PaymentPages() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  useEffect(() => {
    if (token && window.snap) {
      window.snap.pay(token, {
        onSuccess: (result) => {
          console.log("Pembayaran sukses:", result);
          alert("Pembayaran berhasil!");
        },
        onPending: (result) => {
          console.log("Pembayaran pending:", result);
          alert("Pembayaran sedang menunggu konfirmasi.");
        },
        onError: (result) => {
          console.log("Pembayaran gagal:", result);
          alert("Terjadi kesalahan pada pembayaran.");
        },
        onClose: () => {
          console.log("Popup ditutup tanpa membayar");
          alert("Anda menutup popup pembayaran.");
        },
      });
    }
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-gray-700">Memproses pembayaran...</p>
    </div>
  );
}
