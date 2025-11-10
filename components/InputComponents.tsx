"use client";

interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type: string;
  name: string;
  id: string;
  placeholder?: string;
  label?: string;
  className : string
}

export default function InputComponents({
  value,
  onChange,
  type,
  name,
  id,
  placeholder,
  label,
  className
}: InputProps) {
  return (
    <>
      <label htmlFor={id} className="font-medium text-md">
        {label}
      </label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        className={`border-2 border-neutral-200 rounded-md px-3 py-3 w-full md:max-w-md ${className}`}
      />
    </>
  );
}
