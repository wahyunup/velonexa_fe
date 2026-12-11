import { useEffect, useState } from "react";
import { GoHeart } from "react-icons/go";
import { GoHeartFill } from "react-icons/go";
import { BsShare } from "react-icons/bs";
import { IoBookmarkOutline } from "react-icons/io5";
import { IoBookmark } from "react-icons/io5";
import type { InteracFeedCurentProps} from "../ui";
import { api } from "../../lib/api";
import { SyncLoader } from "react-spinners";

const InteracFeedCurrent = ({likeCount, feedId, isOpen}:InteracFeedCurentProps) => {
  const [likeStatus, setLikeStatus] = useState(false);
  const [isLike, setIsLike] = useState();
  const [isSave, setIsSave] = useState(false);
  const [isLoadingLike, setIsLoadingLike] = useState(true);

const getLikeStatus = async () => {
  setIsLoadingLike(true);
  try {
    const res = await api.get(`/feed/likes/${feedId}`)
    setLikeStatus(res.data.data.isLike)
    setIsLike(res.data.data.isLike);
  } catch (error) {
    console.error("Failed to load like status:", error);
  } finally {
    setIsLoadingLike(false);
  }
}

  const fetchLike = async () => {
    if (isLoadingLike) return;
    setIsLoadingLike(true);
    try {
      const res = await api.post(`/feed/like/${feedId}`, { like: !isLike })
      setIsLike(res.data.isLike); 
      setLikeStatus(res.data.isLike);
    } catch (error:any) {
     console.log("Error:", error?.response?.data?.msg || error.message);
    } finally {
      setIsLoadingLike(false);
    }
  } 

  useEffect(() => {
  getLikeStatus()
  }, [feedId])

  const handleIsSave = () => setIsSave(!isSave);
  return (
    <div className="flex flex-col gap-[9px]">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={fetchLike}
            className="cursor-pointer disabled:cursor-not-allowed"
            disabled={isLoadingLike}
            aria-busy={isLoadingLike}>
            {isLoadingLike ? (
              <SyncLoader size={8} margin={1} color="#3971FF" />
            ) : likeStatus ? (
              <GoHeartFill size={34} stroke="red" color="red" />
            ) : (
              <GoHeart size={34} />
            )}
          </button>
          <BsShare size={25} />
        </div>
        <button onClick={handleIsSave} className="cursor-pointer">
          {isSave ? (
            <IoBookmark size={34} color="orange" />
          ) : (
            <IoBookmarkOutline size={34} />
          )}
        </button>
      </div>
      { isOpen && ( 
        <span className="text-[17px] font-medium">{likeCount} Like</span>
      )
      }
    </div>
  );
};

export default InteracFeedCurrent;
