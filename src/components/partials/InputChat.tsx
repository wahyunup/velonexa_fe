import { LuSend } from "react-icons/lu";
import type { InputChatProps } from "../ui";
import { SyncLoader } from "react-spinners";

const InputChat = ({
  handleSendChat,
  user,
  setChatValue,
  chatValue,
  isLoadingSendChat,
  classname,
}: InputChatProps) => {
  return (
    <form
      onSubmit={handleSendChat}
      className={`flex shrink-0 items-center border-t border-[#EAECF0] bg-white px-3 py-3 md:px-5 md:py-4 ${classname ?? ""}`}>
      <div className="mx-auto flex w-full max-w-5xl items-center gap-3 rounded-2xl bg-[#F2F4F7] p-2 pl-3 md:rounded-full md:pl-4">
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-gray-200">
          {user?.image ? (
            <img
              src={user?.image}
              className="h-full w-full object-cover"
              alt=""
            />
          ) : null}
        </div>
        <input
          onChange={(e) => setChatValue(e.target.value)}
          value={chatValue}
          type="text"
          aria-label="Write a message"
          placeholder="Write a message..."
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-1 text-sm text-[#101828] outline-none placeholder:text-[#98A2B3]"
        />
        <button
          type="submit"
          aria-label="Send message"
          aria-busy={isLoadingSendChat}
          disabled={!chatValue.trim() || isLoadingSendChat}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#3971FF] text-white transition hover:bg-[#245de5] disabled:cursor-not-allowed disabled:opacity-40 md:rounded-full">
          {isLoadingSendChat ? (
            <SyncLoader size={5} margin={1} color="#fff" speedMultiplier={0.5} />
          ) : (
            <LuSend size={18} aria-hidden="true" />
          )}
        </button>
      </div>
    </form>
  );
};

export default InputChat;
