export default function InputField({ label, value, onChange, placeholder, icon }) {
  return (
    <div className="flex flex-col">
      <label className="mb-1 text-sm font-semibold text-royalPurple">{label}</label>
      <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-white focus-within:ring-2 focus-within:ring-islamicGreen">
        {icon && <span className="mr-2 text-lg">{icon}</span>}
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full outline-none text-gray-700 bg-transparent"
        />
      </div>
    </div>
  )
}
