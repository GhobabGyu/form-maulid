"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDownIcon } from "@heroicons/react/24/solid" // pakai heroicons, install dulu: npm install @heroicons/react

export default function SelectField({ label, name, value, onChange, options = [] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative w-full">
      <label className="block font-medium text-gray-700 mb-1">{label}</label>
      <div
        className="relative cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between border rounded-lg px-4 py-2 bg-white shadow-sm hover:shadow-md transition">
          <span className={value ? "text-gray-900" : "text-gray-400"}>
            {value || "Pilih Kelas & Jurusan"}
          </span>
          <ChevronDownIcon className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </div>

        {/* Dropdown list */}
        <AnimatePresence>
          {isOpen && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-auto"
            >
              {options.map((opt, i) => (
                <li
                  key={i}
                  className="px-4 py-2 hover:bg-green-100 cursor-pointer transition"
                  onClick={() => {
                    onChange({ target: { name, value: opt } })
                    setIsOpen(false)
                  }}
                >
                  {opt}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
