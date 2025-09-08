"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import InputField from "../components/InputField"
import SelectField from "../components/SelectField"
import Header from "../components/Header"
import SuccessModal from "../components/SuccessModal"
import PosterModal from "../components/PosterModal"

export default function Page() {
  const [form, setForm] = useState({
    namaPendaftar: "",
    kelasJurusan: "",
    pesertaAdzan: "",
    pesertaCeramah: "",
  })
  const [showSuccess, setShowSuccess] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowSuccess(true) // muncul setelah submit
  }

  const inputVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, type: "spring" },
    }),
  }

  const kelasOptions = [
    "12 RPL", "12 OTKP", "12 MM 1", "12 MM 2",
    "11 RPL", "11 MPLB", "11 DKV",
    "10 PPLG", "10 DKV", "10 MPLB"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-purple-50 text-gray-900">
      {/* Poster Modal muncul pertama kali */}
      <PosterModal />

      {/* Header */}
      <Header />

      {/* Form Pendaftaran */}
      <motion.form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto p-6 bg-white shadow-lg rounded-2xl mt-6 space-y-4"
        initial="hidden"
        animate="visible"
      >
        <motion.div custom={0} variants={inputVariants}>
          <InputField
            label="Nama Pendaftar"
            name="namaPendaftar"
            value={form.namaPendaftar}
            onChange={handleChange}
          />
        </motion.div>

        <motion.div custom={1} variants={inputVariants}>
          <SelectField
            label="Kelas & Jurusan"
            name="kelasJurusan"
            value={form.kelasJurusan}
            onChange={handleChange}
            options={kelasOptions}
          />
        </motion.div>

        <motion.div custom={2} variants={inputVariants}>
          <InputField
            label="Nama Peserta Lomba Adzan"
            name="pesertaAdzan"
            value={form.pesertaAdzan}
            onChange={handleChange}
          />
        </motion.div>

        <motion.div custom={3} variants={inputVariants}>
          <InputField
            label="Nama Peserta Lomba Ceramah/Tausiah"
            name="pesertaCeramah"
            value={form.pesertaCeramah}
            onChange={handleChange}
          />
        </motion.div>

        {/* Tombol Submit */}
        <motion.button
          type="submit"
          className="w-full bg-gradient-to-r from-green-700 to-purple-700 text-white font-semibold py-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-2xl transition transform"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Daftar Sekarang
        </motion.button>
      </motion.form>

      {/* Modal sukses muncul hanya setelah submit */}
      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  )
}
