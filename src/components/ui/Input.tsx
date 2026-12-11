import { useState } from "react";
import type { ChangeEventHandler, ReactNode } from "react";
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
const Input = ({
  placeholder,
  type,
  children,
  name,
  value,
  onchange
}: {
  placeholder: string;
  name: string;
  value: string;
  type: string;
  onchange: ChangeEventHandler<HTMLInputElement>;
  children: ReactNode;
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const handleIsVisible = () => {
    setIsVisible((prev) => !prev);
  };

  const isPassword = type === "password";
  const inputType = isPassword && isVisible ? "text" : type;

  return (
    <div className="flex h-[60px] items-center gap-3 rounded-xl border border-[#D0D5DD] px-4 transition focus-within:border-[#3971FF] focus-within:ring-4 focus-within:ring-blue-100 md:h-[64px] md:px-5">
      {children}
      <input
        className="h-full min-w-0 w-full text-base font-normal text-[#101828] outline-none placeholder:text-[#98A2B3] md:text-lg"
        placeholder={placeholder}
        type={inputType}
        name={name}
        value={value}
        onChange={onchange}
        aria-label={placeholder}
        required
      />
      {isPassword && (
        <button
          type="button"
          onClick={handleIsVisible}
          aria-label={isVisible ? "Hide password" : "Show password"}
          className="shrink-0 cursor-pointer rounded p-1 text-[#667085] hover:text-[#344054] focus-visible:outline-2 focus-visible:outline-[#3971FF]">
          {isVisible ? (
            <IoEyeOutline size={22} aria-hidden="true" />
          ) : (
            <IoEyeOffOutline size={22} aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
};

export default Input;
