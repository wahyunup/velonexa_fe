import { useEffect, useRef } from "react";
import type { ChatProps } from "../../pages/type";
import type { BodyChatProps } from "../ui";

const BodyChat = ({ bodyChat, user, isLoading }: BodyChatProps) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [bodyChat]);

  return (
    <div
      role="log"
      aria-label="Conversation messages"
      aria-live="polite"
      className="flex min-h-full flex-col gap-3 px-4 py-5 md:px-8 md:py-6">
      {isLoading ? (
        Array.from({ length: 6 }).map((_, index) => {
          const isMe = index % 2 === 0;
          return (
            <div
              key={index}
              className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              <div
                className={`h-10 max-w-[80%] animate-pulse rounded-2xl ${
                  isMe
                    ? "w-40 rounded-br-md bg-blue-100"
                    : "w-52 rounded-bl-md bg-white"
                }`}
              />
            </div>
          );
        })
      ) : bodyChat.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <p className="rounded-xl bg-white/80 px-4 py-2 text-center text-sm text-[#667085]">
            This is the beginning of your conversation.
          </p>
        </div>
      ) : (
        bodyChat.map((chat: ChatProps) => {
          const isMe = chat.actor_id === user?.id;
          return (
            <div key={chat.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              <div
                className={`w-fit max-w-[85%] break-words rounded-2xl px-4 py-2.5 text-sm leading-6 md:max-w-[70%] ${
                  isMe
                    ? "rounded-br-md bg-[#3971FF] text-white"
                    : "rounded-bl-md bg-white text-[#101828]"
                }`}>
                {chat.message}
              </div>
            </div>
          );
        })
      )}
      <div ref={bottomRef} aria-hidden="true" />
    </div>
  );
};

export default BodyChat;
