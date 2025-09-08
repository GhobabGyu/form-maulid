"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function PosterModal() {
  const [open, setOpen] = useState(true) // tampil pertama kali

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-xl shadow-lg max-w-lg w-full p-4 relative"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-gray-500 font-bold text-xl"
            >
              ×
            </button>
            <img src="/img.jpg" alt="Poster Maulid" className="w-full rounded-xl" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
