"use client"
import { motion } from "framer-motion"
import { div } from "framer-motion/client"


const benefit = [
    {
        tittle : "Gak bikin Kantong jebol",
        desc : "Lo bisa ngopi tanpa takut dompet lo isinya cuma lalet!"
    },


    {
        tittle : "Ga bikin kembung",
        desc : "Kopi ini bakalan aman sama semua lambung karena udah teruji"
    },


    {
        tittle : "Gak bikin Kantong jebol",
        desc : "Lo bisa ngopi tanpa takut dompet lo isinya cuma lalet!"
    },

    {
        tittle : "Gak bikin Kantong jebol",
        desc : "Lo bisa ngopi tanpa takut dompet lo isinya cuma lalet!"
    }
]

export default function BenefitCrausel (){

    return(
        <>
        <div className="w-full py-10 overflow-hidden">
            <motion.div
                className="flex whitespace-nowrap"
                animate = {{ x: ["0%", "-50%"]}}
                transition={{ repeat : Infinity, duration: 40, ease: "linear"}}

            >
               {[...benefit, ...benefit].map((item, i) =>(
                
                    <div key={i} className="flex-shrink-0 mx-6 bg-white rounded-2xl shadow-md px-6 py-4 w-64">


                        <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {item.tittle}
                        </h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>

                    </div>
                
                
                
                
               ))}
            



            </motion.div>

        </div>
        
        
        
        
        </>
    )
}