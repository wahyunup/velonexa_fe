import { BsBookmarkCheck, BsBookmarkCheckFill } from "react-icons/bs";
import { IoImage, IoImageOutline } from "react-icons/io5";

type ProfileTab = "post" | "saved";

interface UserDetailTabsProps {
  activeTab: ProfileTab;
  onChange: (tab: ProfileTab) => void;
}

const UserDetailTabs = ({ activeTab, onChange }: UserDetailTabsProps) => {
  const tabClass = (tab: ProfileTab) =>
    `inline-flex min-w-28 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] ${
      activeTab === tab
        ? "bg-white text-[#3971FF]"
        : "text-[#667085] hover:text-[#344054]"
    }`;

  return (
    <div
      role="group"
      aria-label="Profile content"
      className="mx-auto mt-5 flex w-fit items-center gap-1 rounded-2xl bg-[#F1F5FD] p-1">
      <button
        type="button"
        aria-pressed={activeTab === "post"}
        onClick={() => onChange("post")}
        className={tabClass("post")}>
        {activeTab === "post" ? (
          <IoImage size={19} aria-hidden="true" />
        ) : (
          <IoImageOutline size={19} aria-hidden="true" />
        )}
        Posts
      </button>
      <button
        type="button"
        aria-pressed={activeTab === "saved"}
        onClick={() => onChange("saved")}
        className={tabClass("saved")}>
        {activeTab === "saved" ? (
          <BsBookmarkCheckFill size={18} aria-hidden="true" />
        ) : (
          <BsBookmarkCheck size={18} aria-hidden="true" />
        )}
        Saved
      </button>
    </div>
  );
};

export default UserDetailTabs;
