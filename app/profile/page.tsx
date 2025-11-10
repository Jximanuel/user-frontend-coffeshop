"use client";

import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import InputComponents from "@/components/InputComponents";
import { motion, AnimatePresence } from "framer-motion";

interface User {
  name: string;
  email: string;
  password: string;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = async () => {
    if (!user) return alert("User belum dimuat");
    const confirmDelete = confirm("Apakah kamu yakin ingin menghapus akun ini?");
    if (!confirmDelete) return;

    try {
      const response = await axios.delete("http://localhost:5000/api/auth/delete", {
        data: { name: user.name },
      });
      alert(response.data.message);
      localStorage.removeItem("auth_token");
      window.location.href = "/signup";
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      alert("User tidak ditemukan");
      return;
    }

    try {
      const decode = jwtDecode<User>(token);
      setUser(decode);
    } catch (error) {
      alert("Error decoding token");
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex justify-center items-center text-gray-600">
        Memuat data pengguna...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-br from-amber-50 to-emerald-50 px-4 py-8 sm:px-6 md:px-10">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-3xl flex flex-col md:flex-row overflow-hidden">
        {/* Kiri - Foto & Ringkasan */}
        <div className="w-full md:w-1/3 bg-emerald-800 flex flex-col justify-center items-center py-10 px-6 text-white">
          <img
            src="https://i.pravatar.cc/200"
            alt="Profile"
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-white shadow-md object-cover"
          />
          <h2 className="text-xl sm:text-2xl font-bold mt-4 text-center">{user.name}</h2>
          <p className="text-emerald-100 mt-2 text-sm sm:text-base">Coffee Enthusiast ☕</p>

          <div className="flex gap-4 mt-6 sm:mt-8">
            <div className="bg-white/10 px-4 py-2 sm:py-3 rounded-xl text-center">
              <p className="text-lg sm:text-2xl font-bold">12</p>
              <p className="text-xs opacity-90">Orders</p>
            </div>
            <div className="bg-white/10 px-4 py-2 sm:py-3 rounded-xl text-center">
              <p className="text-lg sm:text-2xl font-bold">250</p>
              <p className="text-xs opacity-90">Points</p>
            </div>
          </div>
        </div>

        {/* Kanan - Detail Akun */}
        <div className="w-full md:w-2/3 p-6 sm:p-10 flex flex-col justify-center gap-6 sm:gap-8">
          <h3 className="text-2xl sm:text-3xl font-semibold text-emerald-900">Profile Details</h3>

          <div className="space-y-4 sm:space-y-6">
            <div>
              <h4 className="text-gray-600 font-medium text-sm sm:text-base">Full Name</h4>
              <p className="text-lg sm:text-xl font-semibold text-gray-900 mt-1 break-words">{user.name}</p>
            </div>

            <div>
              <h4 className="text-gray-600 font-medium text-sm sm:text-base">Email</h4>
              <p className="text-lg sm:text-xl font-semibold text-gray-900 mt-1 break-words">{user.email}</p>
            </div>

            <div>
              <h4 className="text-gray-600 font-medium text-sm sm:text-base">Phone</h4>
              <p className="text-lg sm:text-xl font-semibold text-gray-900 mt-1">+62 8797 4976 7589</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
            <button
              className="w-full sm:w-auto px-5 py-2.5 bg-emerald-700 text-white font-semibold rounded-xl hover:bg-emerald-800 transition text-sm sm:text-base"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
            <button className="w-full sm:w-auto px-5 py-2.5 border-2 border-emerald-700 text-emerald-700 font-semibold rounded-xl hover:bg-emerald-700 hover:text-white transition text-sm sm:text-base">
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Modal Edit Profile */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl w-full max-w-lg sm:max-w-2xl md:max-w-3xl flex flex-col md:flex-row overflow-hidden shadow-2xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              {/* Foto Sisi Kiri */}
              <div className="bg-emerald-700 flex flex-col justify-center items-center p-6 md:w-1/2">
                <img
                  src="https://i.pravatar.cc/200"
                  alt="Preview"
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-white object-cover shadow-lg"
                />
                <div className="flex gap-2 sm:gap-4 mt-4 sm:mt-6">
                  <button className="bg-white text-emerald-700 font-semibold px-4 py-2 rounded-xl text-sm hover:bg-emerald-100 transition">
                    Upload
                  </button>
                  <button className="border border-white text-white px-4 py-2 rounded-xl text-sm hover:bg-white/10 transition">
                    Hapus
                  </button>
                </div>
              </div>

              {/* Form Edit */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4 sm:mb-6">Edit Profile</h3>

                <form className="flex flex-col gap-3 sm:gap-4">
                  <InputComponents label="Nama" id="name" placeholder="Masukan nama" name="name" className="" />
                  <InputComponents label="Phone" id="phone" placeholder="Masukan nomor HP" name="phone" className=""/>
                  <InputComponents label="Email" id="email" placeholder="Masukan email" name="email"  className=""/>
                </form>

                <div className="flex flex-col sm:flex-row justify-end gap-3 sm:gap-4 mt-6 sm:mt-8">
                  <button className="px-5 py-2.5 bg-emerald-700 text-white rounded-xl text-sm sm:text-base hover:bg-emerald-800 transition">
                    Simpan
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-5 py-2.5 bg-gray-200 text-gray-700 rounded-xl text-sm sm:text-base hover:bg-gray-300 transition"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-5 py-2.5 bg-red-100 text-red-600 rounded-xl text-sm sm:text-base hover:bg-red-200 transition"
                  >
                    Hapus Akun
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
