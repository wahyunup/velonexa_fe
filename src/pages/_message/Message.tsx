import { useCallback, useEffect, useRef, useState } from "react";
import AppLayout from "../layout/AppLayout";
import { getChat, getChatCurrentUser } from "../../services/ChatApi";
import type { ChatProps, userChatListProps, UserProps } from "../type";
import UserChatList from "../../components/partials/UserChatList";
import InputChat from "../../components/partials/InputChat";
import BodyChat from "../../components/partials/BodyChat";
import ChatListSkeleton from "../../skeleton/ChatList/ChatListSkeleton";
import ListUser from "../../components/partials/ListUser";
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";
import { useAuthStore } from "../../store/authStore";
import { socket } from "../../socket/socket";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { toast } from "react-toastify";
import { SyncLoader } from "react-spinners";

const ChatHeader = ({
  image,
  username,
  onBack,
}: {
  image: string;
  username: string;
  onBack?: () => void;
}) => (
  <header className="flex h-[76px] shrink-0 items-center gap-3 border-b border-[#EAECF0] bg-white px-4 md:px-6">
    {onBack && (
      <button
        type="button"
        aria-label="Back to conversations"
        onClick={onBack}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#475467] hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-[#3971FF]">
        <IoIosArrowBack size={22} aria-hidden="true" />
      </button>
    )}
    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gray-100">
      <img
        src={image || "/logo/logo-velonexa.png"}
        className="h-full w-full object-cover"
        alt=""
      />
    </div>
    <div className="min-w-0">
      <h2 className="truncate text-sm font-semibold text-[#101828]">
        {username}
      </h2>
      <p className="text-xs text-[#667085]">Direct message</p>
    </div>
  </header>
);

const Message = () => {
  const [userChatList, setUserChatList] = useState<userChatListProps[]>([]);
  const [selectedChat, setSelectedChat] = useState<userChatListProps | null>(null);
  const [bodyChat, setBodyChat] = useState<ChatProps[]>([]);
  const [chatValue, setChatValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingBody, setIsLoadingBody] = useState(false);
  const [chatListError, setChatListError] = useState(false);
  const [bodyError, setBodyError] = useState(false);
  const [bodyRetryCount, setBodyRetryCount] = useState(0);
  const [isOpenUserList, setIsOpenUserList] = useState(false);
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);
  const [isLoadingSendChat, setIsLoadingSendChat] = useState(false);
  const pendingMessageRef = useRef<{
    targetId: number;
    message: string;
  } | null>(null);
  const sendTimeoutRef = useRef<number | null>(null);

  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuthStore();
  const navigate = useNavigate();

  const clearPendingMessage = useCallback(() => {
    if (sendTimeoutRef.current !== null) {
      window.clearTimeout(sendTimeoutRef.current);
      sendTimeoutRef.current = null;
    }
    pendingMessageRef.current = null;
    setIsLoadingSendChat(false);
  }, []);

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      navigate("/auth/login");
    }
  }, [isAuthLoading, isAuthenticated, navigate]);

  // Listen for incoming messages while the app-level socket stays connected
  useEffect(() => {
    if (!user?.id) return;

    // Terima pesan baru dari socket
    const handleNewChat = (newMessage: ChatProps) => {
      // Update body chat kalau pesan masuk untuk conversation yang sedang dibuka
      setBodyChat((prev) => {
        const alreadyExists = prev.some((message) => message.id === newMessage.id);
        if (alreadyExists) return prev;
        return [...prev, newMessage];
      });

      // Update chat list (preview pesan terakhir)
      setUserChatList((prev) =>
        prev.map((chat) => {
          const isRelated =
            chat.id === newMessage.actor_id || chat.id === newMessage.target_id;
          return isRelated
            ? { ...chat, lastMessage: newMessage.message }
            : chat;
        })
      );

      const pendingMessage = pendingMessageRef.current;
      if (
        pendingMessage &&
        newMessage.actor_id === user.id &&
        newMessage.target_id === pendingMessage.targetId &&
        newMessage.message === pendingMessage.message
      ) {
        clearPendingMessage();
      }
    };

    const handleChatError = (error: { msg?: string }) => {
      const pendingMessage = pendingMessageRef.current;
      if (!pendingMessage) return;

      setChatValue(pendingMessage.message);
      toast.error(error.msg ?? "Message could not be sent. Please try again.");
      clearPendingMessage();
    };

    socket.on("new_chat", handleNewChat);
    socket.on("chat_error", handleChatError);

    return () => {
      socket.off("new_chat", handleNewChat);
      socket.off("chat_error", handleChatError);
      if (sendTimeoutRef.current !== null) {
        window.clearTimeout(sendTimeoutRef.current);
      }
    };
  }, [clearPendingMessage, user?.id]);

  const fetchChats = useCallback(async (isRetry = false) => {
    setIsLoading(true);
    if (!isRetry) setChatListError(false);
    try {
      const res = await getChat();
      if (!Array.isArray(res?.users)) {
        throw new Error("Chat list response is invalid");
      }
      setUserChatList(res.users);
      setChatListError(false);
    } catch (error) {
      console.error("Failed to load conversations:", error);
      setChatListError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchChats();
  }, [fetchChats]);

  // Fetch body chat saat pilih conversation
  useEffect(() => {
    if (!selectedChat) return;

    const fetchBody = async () => {
      setIsLoadingBody(true);
      try {
        const res = await getChatCurrentUser(selectedChat.id);
        if (!Array.isArray(res?.chat)) {
          throw new Error("Conversation response is invalid");
        }
        setBodyChat(res.chat);
        setBodyError(false);
      } catch (err) {
        console.error("Failed to load conversation:", err);
        setBodyError(true);
      } finally {
        setIsLoadingBody(false);
      }
    };
    void fetchBody();
  }, [selectedChat, bodyRetryCount]);

  const handleShowDetailChat = (chat: userChatListProps) => {
    setSelectedChat(chat);
    setChatValue("");
    setBodyError(false);
    setIsMobileChatOpen(true);
  };

  const handleSendChat = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedChat || !chatValue.trim() || pendingMessageRef.current) return;

    setIsLoadingSendChat(true);
    const message = chatValue.trim();
    const pendingMessage = { targetId: selectedChat.id, message };
    pendingMessageRef.current = pendingMessage;
    setChatValue("");

    // Kirim via socket — tidak perlu HTTP request untuk send
    socket.emit("send_chat", {
      target_id: selectedChat.id,
      message,
    });

    sendTimeoutRef.current = window.setTimeout(() => {
      if (pendingMessageRef.current !== pendingMessage) return;
      setChatValue(message);
      toast.error("Message timed out. Please try again.");
      clearPendingMessage();
    }, 15000);
  };

  const userAsUserProps: UserProps | undefined = user
    ? { id: user.id, username: user.username, image: user.image }
    : undefined;

  return (
    <AppLayout classname="" hideMobileSidebar={isMobileChatOpen}>
      <main className="flex h-[calc(100dvh-5rem)] min-h-0 w-full min-w-0 flex-1 overflow-hidden bg-white md:h-screen">
        <section
          className={`${isMobileChatOpen ? "hidden" : "flex"} min-h-0 w-full min-w-0 flex-col border-r border-[#EAECF0] bg-white md:flex md:w-[300px] md:flex-none lg:w-[360px]`}>
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-[#EAECF0] px-4 py-4 md:px-5">
            <div className="min-w-0">
              <h1 className="text-xl font-semibold tracking-tight text-[#101828] md:text-2xl">
                Messages
              </h1>
              <p className="mt-1 text-xs text-[#667085] md:text-sm">
                Keep in touch with your people
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpenUserList(true)}
              className="shrink-0 rounded-xl bg-[#3971FF] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#245de5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] md:px-4">
              New chat
            </button>
          </header>

          <div className="thin-scrollbar flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-2 md:p-3">
            {isLoading && !chatListError ? (
              Array.from({ length: 5 }).map((_, index) => (
                <ChatListSkeleton key={`chat-skeleton-${index}`} />
              ))
            ) : chatListError ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <p className="text-sm text-[#667085]" role="alert">
                  Your conversations couldn’t be loaded.
                </p>
                <button
                  type="button"
                  onClick={() => void fetchChats(true)}
                  disabled={isLoading}
                  aria-busy={isLoading}
                  className="mt-3 inline-flex min-w-24 items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-[#3971FF] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60">
                  {isLoading ? (
                    <SyncLoader size={5} margin={1} color="#3971FF" />
                  ) : (
                    "Try again"
                  )}
                </button>
              </div>
            ) : userChatList.length > 0 ? (
              userChatList.map((chatList) => (
                <UserChatList
                  key={chatList.id}
                  id={chatList.id}
                  onclick={() => handleShowDetailChat(chatList)}
                  isActive={selectedChat?.id === chatList.id}
                  image={chatList.image}
                  lastMessage={chatList.lastMessage}
                  username={chatList.username}
                />
              ))
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-[#3971FF]">
                  <IoChatbubbleEllipsesOutline size={28} aria-hidden="true" />
                </div>
                <h2 className="font-semibold text-[#101828]">
                  Your inbox is ready
                </h2>
                <p className="mt-2 max-w-xs text-sm leading-6 text-[#667085]">
                  Start a conversation and keep in touch with your community.
                </p>
                <button
                  type="button"
                  onClick={() => setIsOpenUserList(true)}
                  className="mt-5 rounded-xl bg-[#3971FF] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#245de5]">
                  Start a conversation
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="hidden min-h-0 min-w-0 flex-1 flex-col bg-[#F8FAFC] md:flex">
          {selectedChat ? (
            <>
              <ChatHeader
                image={selectedChat.image}
                username={selectedChat.username}
              />
              <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto bg-[#F5F8FF]">
                {bodyError ? (
                  <div className="p-6 text-center">
                    <p className="text-sm text-red-600" role="alert">
                      Messages couldn’t be loaded.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBodyRetryCount((count) => count + 1)}
                      disabled={isLoadingBody}
                      aria-busy={isLoadingBody}
                      className="mt-2 inline-flex min-w-24 items-center justify-center text-sm font-medium text-[#3971FF] hover:underline disabled:cursor-not-allowed disabled:opacity-60">
                      {isLoadingBody ? (
                        <SyncLoader size={5} margin={1} color="#3971FF" />
                      ) : (
                        "Try again"
                      )}
                    </button>
                  </div>
                ) : (
                  <BodyChat
                    isLoading={isLoadingBody}
                    bodyChat={bodyChat}
                    user={userAsUserProps}
                  />
                )}
              </div>
              <InputChat
                handleSendChat={handleSendChat}
                chatValue={chatValue}
                setChatValue={setChatValue}
                isLoadingSendChat={isLoadingSendChat}
                user={userAsUserProps}
              />
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <div className="mb-5 grid h-16 w-16 place-items-center rounded-3xl bg-white text-[#3971FF]">
                <IoChatbubbleEllipsesOutline size={32} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold text-[#101828]">
                Select a conversation
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#667085]">
                Choose someone from your inbox or start a new chat to continue.
              </p>
            </div>
          )}
        </section>

        {isMobileChatOpen && selectedChat && (
          <section className="fixed inset-0 z-[60] flex h-[100dvh] flex-col bg-[#F5F8FF] md:hidden">
            <ChatHeader
              image={selectedChat.image}
              username={selectedChat.username}
              onBack={() => setIsMobileChatOpen(false)}
            />
            <div className="thin-scrollbar min-h-0 flex-1 overflow-y-auto">
              {bodyError ? (
                <div className="p-6 text-center">
                  <p className="text-sm text-red-600" role="alert">
                    Messages couldn’t be loaded.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBodyRetryCount((count) => count + 1)}
                    disabled={isLoadingBody}
                    aria-busy={isLoadingBody}
                    className="mt-2 inline-flex min-w-24 items-center justify-center text-sm font-medium text-[#3971FF] hover:underline disabled:cursor-not-allowed disabled:opacity-60">
                    {isLoadingBody ? (
                      <SyncLoader size={5} margin={1} color="#3971FF" />
                    ) : (
                      "Try again"
                    )}
                  </button>
                </div>
              ) : (
                <BodyChat
                  isLoading={isLoadingBody}
                  bodyChat={bodyChat}
                  user={userAsUserProps}
                />
              )}
            </div>
            <InputChat
              handleSendChat={handleSendChat}
              chatValue={chatValue}
              setChatValue={setChatValue}
              isLoadingSendChat={isLoadingSendChat}
              user={userAsUserProps}
            />
          </section>
        )}
      </main>

      {isOpenUserList && (
        <ListUser
          handleFalse={() => setIsOpenUserList(false)}
        />
      )}
    </AppLayout>
  );
};

export default Message;
