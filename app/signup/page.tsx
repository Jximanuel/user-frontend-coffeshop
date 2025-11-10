"use client"

import { FormEvent, useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import InputComponents from "@/components/InputComponents"



export default function SignUpPages() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const router = useRouter()




    const handleSubmit = async (e : FormEvent<HTMLFormElement>) =>{
        e.preventDefault()
        setError('')

        try {
            const response = await axios.post("http://localhost:5000/api/auth/signup", {
                // Hapus username dari body POST jika inputnya tidak ada
                name,
                email,
                password,
            })

            alert("pembuatan akun berhasil!")
            router.push("/login")

        } catch (err) {
            // Penanganan error yang lebih baik
            
            alert("gagal login")
        }
    }


    return(
        <>
        <div className="min-h-screen bg-white flex justify-center items-center p-4"> {/* Tambahkan padding mobile */}
            {/* KONTEN UTAMA - Kontainer yang memegang Gambar dan Form */}
            <div 
                className="w-full h-auto bg-white rounded-3xl flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10 
                           p-6 md:p-10 max-w-4xl 
                           shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(45,78,255,0.15)]"
            >
                {/* 1. KONTEN GAMBAR (Hanya Tampil di Desktop) */}
                <div className="w-full h-[300px] md:w-[40%] md:h-[600px] bg-red-600 rounded-3xl relative overflow-hidden hidden md:flex">
                    <Image
                        src="/formimages.jpg" 
                        alt="Deskripsi gambar login"
                        fill 
                        style={{ objectFit: 'cover' }} 
                        className="rounded-3xl" 
                    />
                </div>

                {/* 2. KONTEN FORM (Tampil di Mobile dan Desktop) */}
                <div className="w-full md:w-3/5 flex flex-col gap-8 overflow-auto">
                    <div className="flex flex-col gap-4">
                        <div>
                            {/* SVG */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-claude text-green-800" viewBox="0 0 16 16">
                                <path d="m3.127 10.604 3.135-1.76.053-.153-.053-.085H6.11l-.525-.032-1.791-.048-1.554-.065-1.505-.08-.38-.081L0 7.832l.036-.234.32-.214.455.04 1.009.069 1.513.105 1.097.064 1.626.17h.259l.036-.105-.089-.065-.068-.064-1.566-1.062-1.695-1.121-.887-.646-.48-.327-.243-.306-.104-.67.435-.48.585.04.15.04.593.456 1.267.981 1.654 1.218.242.202.097-.068.012-.049-.109-.181-.9-1.626-.96-1.655-.428-.686-.113-.411a2 2 0 0 1-.068-.484l.496-.674L4.446 0l.662.089.279.242.411.94.666 1.48 1.033 2.014.302.597.162.553.06.17h.105v-.097l.085-1.134.157-1.392.154-1.792.052-.504.25-.605.497-.327.387.186.319.456-.045.294-.19 1.23-.37 1.93-.243 1.29h.142l.161-.16.654-.868 1.097-1.372.484-.545.565-.601.363-.287h.686l.505.751-.226.775-.707.895-.585.759-.839 1.13-.524.904.048.072.125-.012 1.897-.403 1.024-.186 1.223-.21.553.258.06.263-.218.536-1.307.323-1.533.307-2.284.54-.028.02.032.04 1.029.098.44.024h1.077l2.005.15.525.346.315.424-.053.323-.807.411-3.631-.863-.872-.218h-.12v.073l.726.71 1.331 1.202 1.667 1.55.084.383-.214.302-.226-.032-1.464-1.101-.565-.497-1.28-1.077h-.084v.113l.295.432 1.557 2.34.08.718-.112.234-.404.141-.444-.08-.911-1.28-.94-1.44-.759-1.291-.093.053-.448 4.821-.21.246-.484.186-.403-.307-.214-.496.214-.98.258-1.28.21-1.016.19-1.263.112-.42-.008-.028-.092.012-.953 1.307-1.448 1.957-1.146 1.227-.274.109-.477-.247.045-.44.266-.39 1.586-2.018.956-1.25.617-.723-.004-.105h-.036l-4.212 2.736-.75.096-.324-.302.04-.496.154-.162 1.267-.871z"/>
                            </svg>
                        </div>
                        <h2 className="text-2xl md:text-4xl font-medium">Create an account</h2>
                        <p className="text-sm md:w-[80%] opacity-50">Pergi kemanapun kamu mau dengan bergabung bersama travelGo sekarang dapetin diskon dan juga promo menarik lainnya</p>
                    </div>


                    <form onSubmit={handleSubmit} className="flex flex-col gap-8">

                        <div className="flex flex-col gap-4">


                             <InputComponents
                            label="username"
                            id="username"
                            placeholder="jhon albert"
                            name="username"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            type="text"
                       
                            
                            />

                            <InputComponents
                            label="email"
                            id="email"
                            placeholder="jhon@gmail"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            
                            />


                            <InputComponents
                            label="password"
                            id="password"
                            placeholder="****"
                            name="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            
                            />

                            
                        </div>


                        <div className="flex flex-col gap-3">
                            <button type="submit" className="py-4 text-white w-full md:max-w-md bg-emerald-800 rounded-md hover:bg-emerald-900"> {/* W-full untuk mobile */}
                                Get Started
                            </button>
                            <p className="text-sm">sudah punya akun? <Link href={"/login"} className="text-emerald-800 font-semibold">masuk disini</Link></p>
                        </div>
                    </form>
                </div>
            </div>

          </div>
        
        
        
        
        
        </>
    )
}