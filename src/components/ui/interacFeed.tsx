import { useEffect, useState } from "react";
import { GoHeart } from "react-icons/go";
import { GoHeartFill } from "react-icons/go";
import { BsShare } from "react-icons/bs";
import { IoBookmarkOutline } from "react-icons/io5";
import { IoBookmark } from "react-icons/io5";
import type { InteracFeedProps } from "../ui";
import { createNotification } from "../../services/NotifApi";
import { createBookmark, getBookmark } from "../../services/bookmarkApi";
import { useNavigate } from "react-router-dom";
import { SyncLoader } from "react-spinners";
import { api } from "../../lib/api";
import { useAuthStore } from "../../store/authStore";

const InteracFeed = ({
  likeCount,
  feedId,
  isOpen,
  user_id,
}: InteracFeedProps) => {
  const [likeStatus, setLikeStatus] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingBookmark, setIsLoadingBookmark] = useState(false);
  const [isLike, setIsLike] = useState();
  const [isBookmark, setIsBookmark] = useState(false);
  const [count, setCount] = useState(likeCount);
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      navigate("/auth/login");
    }
  }, [isAuthLoading, isAuthenticated]);

  useEffect(() => {
    setIsLoadingBookmark(true)
    const getBookmarkStatus = async () => {
      try {
        const res = await getBookmark(user_id);
        const saved = res.bookmark.some(
          (b: any) =>
            b.isSaved && b.feed_id === feedId && b.actor_id === user?.id
        );
        setIsBookmark(saved);
      } catch (error) {
        console.error("Failed to load bookmark status:", error);
      } finally {
        setIsLoadingBookmark(false);
      }
    };
    void getBookmarkStatus();
  }, [feedId, user_id]);

  useEffect(() => {
    const getLikeStatus = async () => {
      setIsLoading(true);
      try {
        const res = await api.get(`/feed/likes/${feedId}`);
        setIsLike(res.data.data.isLike);
        setLikeStatus(res.data.data.isLike);
      } catch (error) {
        // jika gagal, biarkan status like tetap false (default)
      } finally {
        setIsLoading(false);
      }
    };
    getLikeStatus();
  }, [feedId]);

  const fetchLike = async () => {
    setIsLoading(true);
    try {
      const res = await api.post(`/feed/like/${feedId}`, { like: !isLike });
      setIsLike(res.data.isLike);
      setLikeStatus(res.data.isLike);
      setCount((prev) => res.data.isLike ? prev + 1 : prev - 1);
      createNotification({
        target_id: user_id,
        type: "like",
        feed_id: feedId,
      });
    } catch (error: any) {
      console.log("Error:", error?.response?.data?.msg || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIsSave = async () => {
    if (isLoadingBookmark) return;
    setIsLoadingBookmark(true);
    try {
      const res = await createBookmark(feedId);
      setIsBookmark(res.isSaved);
    } catch (error) {
      console.error("Failed to save feed:", error);
    } finally {
      setIsLoadingBookmark(false);
    }
  };

  const handleUnSave = async () => {
    if (isLoadingBookmark) return;
    setIsLoadingBookmark(true);
    try {
      const res = await createBookmark(feedId);
      setIsBookmark(res.isSaved);
    } catch (error) {
      console.error("Failed to remove saved feed:", error);
    } finally {
      setIsLoadingBookmark(false);
    }
  };

  return (
    <div className="flex flex-col gap-[9px]">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={fetchLike}
            className="cursor-pointer disabled:cursor-not-allowed"
            disabled={isLoading}
            aria-busy={isLoading}>
            {likeStatus ? (
              isLoading ? (
                <SyncLoader
                  size={8}
                  margin={1}
                  color="#3971FF"
                  speedMultiplier={0.5}
                />
              ) : (
                <>
                  <GoHeartFill
                    className="hidden lg:inline"
                    size={34}
                    stroke="red"
                    color="red"
                  />
                  <GoHeartFill
                    className="inline lg:hidden"
                    size={30}
                    stroke="red"
                    color="red"
                  />
                </>
              )
            ) : isLoading ? (
              <SyncLoader
                size={8}
                margin={1}
                color="#3971FF"
                speedMultiplier={0.5}
              />
            ) : (
              <>
                <GoHeart className="hidden lg:inline" size={34} />
                <GoHeart className="inline lg:hidden" size={30} />
              </>
            )}
          </button>
          <BsShare className="hidden lg:inline" size={25} />
          <BsShare className="inline lg:hidden" size={24} />
        </div>
        <button
          type="button"
          onClick={isBookmark ? handleUnSave : handleIsSave}
          className="cursor-pointer disabled:cursor-not-allowed"
          disabled={isLoadingBookmark}
          aria-busy={isLoadingBookmark}>
          {isBookmark ? (
            isLoadingBookmark ? (
              <SyncLoader
                size={8}
                margin={1}
                color="#3971FF"
                speedMultiplier={0.5}
              />
            ) : (
              <>
                <IoBookmark
                  className="hidden lg:inline"
                  size={34}
                  color="orange"
                />
                <IoBookmark
                  className="inline lg:hidden"
                  size={30}
                  color="orange"
                />
              </>
            )
          ) : isLoadingBookmark ? (
            <SyncLoader
              size={8}
              margin={1}
              color="#3971FF"
              speedMultiplier={0.5}
            />
          ) : (
            <>
              <IoBookmarkOutline
                className="hidden lg:inline"
                size={34}
              />
              <IoBookmarkOutline
                className="inline lg:hidden"
                size={30}
              />
            </>
          )}
        </button>
      </div>
      {isOpen && (
        <span className="text-[17px] font-medium">{count} Like</span>
      )}
    </div>
  );
};

export default InteracFeed;
