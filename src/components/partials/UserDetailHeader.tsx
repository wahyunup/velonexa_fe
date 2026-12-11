import { useState } from "react";
import type { UserDetailHeaderProps } from "../ui";
import { useNavigate } from "react-router-dom";
import { MdVerified } from "react-icons/md";
import { Follow, unfollow } from "../../services/followApi";
import { createNotification } from "../../services/NotifApi";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { RiUserSettingsLine } from "react-icons/ri";
import NewChatModal from "../modal/NewChat";
import { createNewChat } from "../../services/ChatApi";
import { toast } from "react-toastify";
import { useAuthStore } from "../../store/authStore";
import { SyncLoader } from "react-spinners";

const UserDetailHeader = ({
  getStatus,
  userId,
  username,
  displayname,
  postCount,
  followerCount,
  followingCount,
  bio,
  email,
  image,
  isFollow,
  setIsFollow,
  fetchFollowing,
}: UserDetailHeaderProps) => {
  const route = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [chatValue, setChatValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingFollow, setIsLoadingFollow] = useState(false);
  // const navigate = useNavigate();

  // Ambil email dari store — tidak perlu fetch token lagi
  const { user: authUser } = useAuthStore();
  const currentUserEmail = authUser?.email ?? "";

  const handleIsFollow = async () => {
    if (isLoadingFollow) return;
    setIsLoadingFollow(true);
    try {
      const res = await Follow(userId);
      setIsFollow(res.follow.isFollow);
      createNotification({
        target_id: userId,
        type: "follow",
        feed_id: null,
      });

      fetchFollowing?.();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingFollow(false);
    }
  };

  const handleUnfollow = async () => {
    if (isLoadingFollow) return;
    setIsLoadingFollow(true);
    try {
      const res = await unfollow(userId);
      setIsFollow(res.unfollow.isFollow);
      getStatus();
      fetchFollowing?.();
    } catch (error) {
      console.error("Failed to unfollow user:", error);
    } finally {
      setIsLoadingFollow(false);
    }
  };

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await createNewChat(chatValue, userId);
      setChatValue("");
      toast.success("send message success");
      setIsOpen(false);
      return res;
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const actionButton =
    currentUserEmail !== email ? (
      isFollow ? (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUnfollow}
            disabled={isLoadingFollow}
            aria-busy={isLoadingFollow}
            className="cursor-pointer rounded-xl border border-[#DDE7FF] bg-[#F5F8FF] px-4 py-2.5 text-sm font-semibold text-[#3971FF] transition-colors hover:bg-[#EFF4FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] disabled:cursor-not-allowed disabled:opacity-60">
            {isLoadingFollow ? (
              <SyncLoader size={5} margin={1} color="#3971FF" />
            ) : (
              "Unfollow"
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#3971FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#245de5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF]">
            <IoChatbubbleEllipsesOutline size={18} aria-hidden="true" />
            Message
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleIsFollow}
          disabled={isLoadingFollow}
          aria-busy={isLoadingFollow}
          className="cursor-pointer rounded-xl bg-[#3971FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#245de5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] disabled:cursor-not-allowed disabled:opacity-60">
          {isLoadingFollow ? (
            <SyncLoader size={5} margin={1} color="#fff" />
          ) : (
            "Follow"
          )}
        </button>
      )
    ) : (
      <button
        type="button"
        onClick={() => route("/setting/profile")}
        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DDE7FF] bg-[#F5F8FF] px-4 py-2.5 text-sm font-semibold text-[#3971FF] transition-colors hover:bg-[#EFF4FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF]">
        <RiUserSettingsLine size={18} aria-hidden="true" />
        Edit profile
      </button>
    );

  return (
    <>
      <section className="rounded-2xl border border-[#E4ECFC] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <img
            className="h-20 w-20 shrink-0 rounded-full border-2 border-[#DDE7FF] object-cover sm:h-24 sm:w-24"
            src={image || "/logo/logo-velonexa.png"}
            alt={`${displayname || username} profile`}
          />

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h1 className="flex min-w-0 items-center gap-1.5 text-xl font-semibold text-[#101828] sm:text-2xl">
                  <span className="truncate">{displayname || username}</span>
                  <MdVerified
                    className="shrink-0 text-[#3971FF]"
                    size={20}
                    aria-hidden="true"
                  />
                </h1>
                <p className="mt-1 truncate text-sm text-[#667085]">
                  @{username}
                </p>
              </div>
              <div className="shrink-0">{actionButton}</div>
            </div>

            <div className="mt-4 grid max-w-lg grid-cols-3 divide-x divide-[#E4ECFC] border-y border-[#E4ECFC] py-3">
              <div className="px-2 text-center first:pl-0">
                <p className="text-sm font-semibold text-[#101828]">
                  {postCount}
                </p>
                <p className="mt-0.5 text-xs text-[#667085]">Posts</p>
              </div>
              <div className="px-2 text-center">
                <p className="text-sm font-semibold text-[#101828]">
                  {followerCount}
                </p>
                <p className="mt-0.5 text-xs text-[#667085]">Followers</p>
              </div>
              <div className="px-2 text-center last:pr-0">
                <p className="text-sm font-semibold text-[#101828]">
                  {followingCount}
                </p>
                <p className="mt-0.5 text-xs text-[#667085]">Following</p>
              </div>
            </div>

            <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-[#475569]">
              {bio || "No bio added yet."}
            </p>
          </div>
        </div>
      </section>

      {isOpen && (
        <NewChatModal
          isLoading={isLoading}
          setChatValue={setChatValue}
          image={image}
          handleFalse={() => setIsOpen(false)}
          handleTrue={handleSendChat}
          value={chatValue}
          username={username}
        />
      )}
    </>
  );
};

export default UserDetailHeader;
