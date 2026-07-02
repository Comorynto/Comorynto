"use client";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => void;
  textarea?: boolean;
  select?: boolean;
  options?: string[];
}

export default function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  onChange,
  textarea = false,
  select = false,
  options = [],
}: FormFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-white">
        {label}
      </label>

      {textarea ? (
        <textarea
          name={name}
          rows={6}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-white/10 bg-[#0d1220] px-5 py-4 text-white outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
        />
      ) : select ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className="w-full rounded-2xl border border-white/10 bg-[#0d1220] px-5 py-4 text-white outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
        >
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-white/10 bg-[#0d1220] px-5 py-4 text-white outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
        />
      )}
    </div>
  );
}