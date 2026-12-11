import type { SidebarNavProps } from "../ui";
import { useLocation, useNavigate } from "react-router-dom";

const SidebarNav = ({
  children,
  href,
  icon,
  isRead,
  classname,
  ariaLabel,
  buttonClassname,
}: SidebarNavProps) => {
  const location = useLocation();
  const isActive = location.pathname === href;
  const navigate = useNavigate()

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-current={isActive ? "page" : undefined}
      onClick={href ? () => navigate(href) : undefined}
      className={`text-left ${buttonClassname ?? "w-full"}`}>
      <div
        className={` cursor-pointer flex items-center justify-between gap-[15px] 2xl:px-[20px] 2xl:py-[12px] lg:px-[14px] lg:py-[10px] p-3 md:border border-2 border-[#fff] md:rounded-xl rounded-full text-[#ABABAB] ${classname} ${
          isActive
            ? "bg-[#F8F8F8] border-[#F0F0F0] text-black font-medium"
            : "md:hover:bg-[#F8F8F8] border-[#F0F0F0] md:hover:text-[#ABABAB]"
        }`}>
        <div className="flex items-center justify-center gap-[15px]">
          <span>{icon}</span>
          {children}
        </div>
        {isRead === false ? (
          <span className="bg-red-600 w-[9px] h-[9px] animate-pulse text-[12px] rounded-full text-white"></span>
        ) : null}
      </div>
    </button>
  );
};

export default SidebarNav;
