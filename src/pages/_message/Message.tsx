import { useEffect, useRef, useState } from "react";
import AppLayout from "../layout/AppLayout";
import {
  getChat,
  getChatCurrentUser,
} from "../../services/ChatApi";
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

const Message = () => {
  const [userChatList, setUserChatList] = useState<userChatListProps[]>([]);
  const [selectedChat, setSelectedChat] = useState<userChatListProps | null>(null);
  const [bodyChat, setBodyChat] = useState<ChatProps[]>([]);
  const [chatValue, setChatValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingBody, setIsLoadingBody] = useState(false);
  const [isOpenUserList, setIsOpenUserList] = useState(false);
  const [IsOpenMobileChat, setIsOpenMobileChat] = useState(false);
  const [isLoadingSendChat, setIsLoadingSendChat] = useState(false);
  const lastChat = useRef<string | undefined>(undefined);

  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuthStore();
  const navigate = useNavigate();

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
    };

    socket.on("new_chat", handleNewChat);

    return () => {
      socket.off("new_chat", handleNewChat);
    };
  }, [user?.id]);

  // Fetch chat list saat pertama mount
  useEffect(() => {
    const fetchChats = async () => {
      setIsLoading(true);
      const res = await getChat();
      setUserChatList(res.users);
      lastChat.current = res.users[0]?.lastMessage;
      setIsLoading(false);
    };
    fetchChats();
  }, []);

  // Fetch body chat saat pilih conversation
  useEffect(() => {
    if (!selectedChat) return;

    const fetchBody = async () => {
      setIsLoadingBody(true);
      try {
        const res = await getChatCurrentUser(selectedChat.id);
        setBodyChat(res.chat);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoadingBody(false);
      }
    };
    fetchBody();
  }, [selectedChat]);

  const handleShowDetailChat = (chat: userChatListProps) => {
    setSelectedChat(chat);
    setChatValue("");
    setIsOpenMobileChat(true);
  };

  const handleSendChat = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedChat || !chatValue.trim()) return;

    setIsLoadingSendChat(true);
    const message = chatValue;
    setChatValue("");

    // Kirim via socket — tidak perlu HTTP request untuk send
    socket.emit("send_chat", {
      target_id: selectedChat.id,
      message,
    });

    setIsLoadingSendChat(false);
  };

  const userAsUserProps: UserProps | undefined = user
    ? { id: user.id, username: user.username, image: user.image }
    : undefined;

  return (
    <AppLayout classname="flex">
      <div className="flex w-full">
        <div className={`bg-white ${IsOpenMobileChat ? "h-full" : "h-screen"} p-10 flex flex-col gap-[29px] border-r-1 border-[#F4F4F4] w-[100%] md:w-[50%]`}>
          <p className="text-[27px] font-medium ">Message</p>
          <div className="flex flex-col gap-[7px] overflow-y-scroll thin-scrollbar h-full">
            {isLoading ? (
              Array.from({ length: 5 }).map(() => <ChatListSkeleton />)
            ) : userChatList.length > 0 ? (
              userChatList.map((chatList) => (
                <UserChatList
                  id={chatList?.id}
                  onclick={() => handleShowDetailChat(chatList)}
                  image={chatList?.image}
                  lastMessage={chatList?.lastMessage}
                  username={chatList?.username}
                />
              ))
            ) : (
              <>
                <div className=" h-full flex justify-center items-center flex-col gap-5">
                  <h1>Ready to chat?</h1>
                  <button
                    onClick={() => setIsOpenUserList(true)}
                    className="bg-[#3971FF] text-white py-2 px-4 rounded-lg cursor-pointer">
                    New Conversation
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className={`bg-white w-full hidden md:inline`}>
          {selectedChat === null ? (
            <div className="flex h-full justify-center items-center">
              <p className="text-center">
                Pick someone from the list on the left <br /> and start the
                conversation.
              </p>
            </div>
          ) : (
            <div
              className={`  h-screen md:flex flex-col justify-between bg-white`}>
              <div
                className="h-full overflow-y-scroll thin-scrollbar bg-cover bg-center relative"
                style={{
                  backgroundImage: "url('/background/background-chat.jpg')",
                  backgroundSize: "500px",
                  backgroundColor: "rgba(0, 0, 0, 0.05)",
                  backgroundBlendMode: "overlay",
                }}>
                {/* header chatt */}
                <div className="flex sticky top-0 z-10  gap-[10px] items-center bg-white border-b-1 border-[#F4F4F4] py-[15px] px-[20px] ">
                  <div className="w-[54px] h-[54px] overflow-hidden rounded-full">
                    <img
                      className="object-cover w-full h-full"
                      src={`${selectedChat?.image}`}
                      alt=""
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm">{selectedChat?.username}</span>
                    <span className="text-xs text-[#00B11C]">online</span>
                  </div>
                </div>
                {/* body chat */}
                <BodyChat
                  isLoading={isLoadingBody}
                  bodyChat={bodyChat}
                  user={userAsUserProps}
                />
              </div>
              {/* input chat */}
              <InputChat
                handleSendChat={handleSendChat}
                chatValue={chatValue}
                setChatValue={setChatValue}
                isLoadingSendChat={isLoadingSendChat}
                user={userAsUserProps}
              />
            </div>
          )}
        </div>

        {IsOpenMobileChat && (
          <div className="fixed bg-white h-full w-full z-10 md:hidden">
            <div
              className="h-full overflow-y-scroll thin-scrollbar bg-cover bg-center relative pb-[80px]"
              style={{
                backgroundImage: "url('/background/background-chat.jpg')",
                backgroundSize: "500px",
                backgroundColor: "rgba(0, 0, 0, 0.05)",
                backgroundBlendMode: "overlay",
              }}>
              {/* header chatt */}
              <div className="flex sticky top-0 z-10  gap-[10px] items-center bg-white border-b-1 border-[#F4F4F4] py-[15px] px-[20px] ">

            <IoIosArrowBack color="#3971FF" size={25} onClick={() => setIsOpenMobileChat(false)}/>

                <div className="w-[40px] h-[40px] overflow-hidden rounded-full">
                  <img
                    className="object-cover w-full h-full"
                    src={`${selectedChat?.image}`}
                    alt=""
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm">{selectedChat?.username}</span>
                  <span className="text-xs text-[#00B11C]">online</span>
                </div>
              </div>
              {/* body chat */}
              <BodyChat
                isLoading={isLoadingBody}
                bodyChat={bodyChat}
                user={userAsUserProps}
              />
            </div>
            {/* input chat */}
            <InputChat
              handleSendChat={handleSendChat}
              chatValue={chatValue}
              setChatValue={setChatValue}
              isLoadingSendChat={isLoadingSendChat}
              user={userAsUserProps}
              classname="absolute z-20 bottom-0 w-full"
              />
          </div>
        )}
      </div>

      {isOpenUserList && (
        <ListUser
          handleFalse={() => setIsOpenUserList(false)}
        />
      )}
    </AppLayout>
  );
};

export default Message;
