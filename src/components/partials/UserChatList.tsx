import type { userChatListProps } from "../../pages/type";

const UserChatList = ({
  image,
  username,
  lastMessage,
  onclick,
  isActive = false,
}: userChatListProps & { isActive?: boolean }) => {
  return (
    <button
      type="button"
      onClick={onclick}
      aria-pressed={isActive}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors md:px-4 ${
        isActive ? "bg-blue-50" : "hover:bg-gray-50"
      }`}>
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-gray-100">
        <img
          className="h-full w-full object-cover"
          src={image || "/logo/logo-velonexa.png"}
          alt=""
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-semibold text-[#101828]">
            {username}
          </span>
          <span
            aria-hidden="true"
            className={`h-2 w-2 shrink-0 rounded-full ${
              isActive ? "bg-[#3971FF]" : "bg-transparent"
            }`}
          />
        </div>
        <p className="mt-1 truncate text-xs text-[#667085]">
          {lastMessage || "Start a conversation"}
        </p>
      </div>
    </button>
  );
};

export default UserChatList;
