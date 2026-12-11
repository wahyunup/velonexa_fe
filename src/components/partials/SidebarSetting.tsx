import { useLocation } from "react-router-dom";
import {
  IoBanOutline,
  IoColorPaletteOutline,
  IoHelpCircleOutline,
  IoLanguageOutline,
  IoLockClosedOutline,
  IoPersonOutline,
} from "react-icons/io5";

const SidebarSetting = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const menuGroups = [
    {
      label: "Account & privacy",
      items: [
        { path: "/setting/profile", label: "Profile", icon: IoPersonOutline },
        { path: "/setting/account", label: "Account", icon: IoLockClosedOutline },
        { path: "/setting/block", label: "Block", icon: IoBanOutline },
      ],
    },
    {
      label: "Preferences",
      items: [
        {
          path: "/setting/appearance",
          label: "Appearance",
          icon: IoColorPaletteOutline,
        },
        { path: "/setting/language", label: "Language", icon: IoLanguageOutline },
      ],
    },
    {
      label: "Help",
      items: [
        { path: "/setting/support", label: "Support", icon: IoHelpCircleOutline },
      ],
    },
  ];

  return (
    <nav
      aria-label="Settings"
      className="w-full min-w-0 shrink-0 rounded-2xl border border-[#E4ECFC] bg-white p-2.5 lg:mb-[56px] lg:w-[280px] lg:p-4">
      <div className="hidden border-b border-[#E4ECFC] px-2 pb-4 lg:block">
        <p className="text-sm font-semibold text-[#101828]">Settings</p>
        <p className="mt-1 text-xs leading-5 text-[#667085]">
          Manage your account and preferences.
        </p>
      </div>

      <div className="mt-3 flex flex-col gap-4">
        {menuGroups.map((group) => (
          <section key={group.label} aria-label={group.label}>
            <h2 className="mb-1.5 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#98A2B3]">
              {group.label}
            </h2>
            <div className="flex flex-wrap gap-1.5 lg:flex-col">
              {group.items.map((item) => {
                const active = isActive(item.path);
                const Icon = item.icon;

                return (
                  <a
                    key={item.path}
                    href={item.path}
                    aria-current={active ? "page" : undefined}
                    className={`group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] lg:w-full lg:gap-3 lg:px-3 lg:py-2.5 ${
                      active
                        ? "border-[#DDE7FF] bg-[#EFF4FF] text-[#3971FF]"
                        : "border-transparent text-[#667085] hover:border-[#E4ECFC] hover:bg-[#F8FAFC]"
                    }`}>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                        active
                          ? "bg-white text-[#3971FF]"
                          : "text-[#98A2B3] group-hover:text-[#667085]"
                      }`}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="whitespace-nowrap">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </nav>
  );
};

export default SidebarSetting;
