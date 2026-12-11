import { useEffect, useState } from "react";
import { MdVerified } from "react-icons/md";
import { Follow, getFollowers } from "../../services/followApi";
import {getUserDetail } from "../../services/userApi";
import { createNotification } from "../../services/NotifApi";
import { useNavigate } from "react-router-dom";
import { SyncLoader } from "react-spinners";

const RecomUser = ({
  id,
  username,
  displayname,
  image,
}: {
  id: number;
  username: string;
  displayname: string;
  image: string;
}) => {
  const [isFollow, setIsFollow] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [currentUser_id, setCurrentUser_id] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCurrentUser = async () => {
      const res = await getUserDetail();
      setCurrentUser_id(res?.user?.id ?? 0);
    };
    fetchCurrentUser();
  }, []);

  const getStatus = async () => {
    const res = await getFollowers(id);
    const status = Array.isArray(res.followingMaping)
      ? res.followingMaping.some(
          (item: any) =>
            item.isFollow === true && item.user_id === currentUser_id
        )
      : false;
    setIsFollow(status);
  };

  useEffect(() => {
    getStatus();
  }, [id, currentUser_id]);

  const handleFollow = async () => {
    if (isFollowing) return;
    setIsFollowing(true);
    try {
      const res = await Follow(id);
      setIsFollow(res.follow.isFollow);
      createNotification({
        target_id: id,
        type: "follow",
        feed_id: null,
      });
    } catch (error) {
      console.error("Failed to follow user:", error);
    } finally {
      setIsFollowing(false);
    }
  };

  return (
    <>
      <div className="flex justify-between gap-3">
        <div className="flex gap-[13px] items-center">
          <div
             onClick={() => navigate(`/userdetail/${id}`)}
            className="h-[37px] w-[37px] rounded-full overflow-hidden cursor-pointer">
            <img className="object-cover w-full h-full" src={image} alt="" />
          </div>
          <div className="flex flex-col ">
            <div className="flex items-center gap-1">
              <div
                onClick={() => navigate(`/userdetail/${id}`)}
                className="text-[13px] font-medium cursor-pointer">
                {displayname}
              </div>
              <MdVerified className=" right-0 bottom-10" color="#3971FF" />
            </div>
            <div onClick={() => navigate(`/userdetail/${id}`)} className="text-[11px] font-normal cursor-pointer">
              @{username}
            </div>
          </div>
        </div>
        {currentUser_id !== id ? (
          isFollow ? (
            <button
              onClick={() => navigate(`/userdetail/${id}`)}
              className="cursor-pointer font-normal text-[12px] px-[16px] py-[5px] text-[#3971FF] rounded-full bg-[#dde7ff] border-[#d0deff] hover:border-[#3971FF] border transition-all duration-300">
              see post
            </button>
          ) : (
            <button
              onClick={handleFollow}
              disabled={isFollowing}
              aria-busy={isFollowing}
              className="cursor-pointer font-normal lg:text-xs lg:px-[10px] 2xl:text-[12px] 2xl:px-[16px] 2xl:py-[5px] bg-[#3971FF] text-white rounded-full disabled:cursor-not-allowed disabled:opacity-70">
              {isFollowing ? (
                <SyncLoader size={5} margin={1} color="#fff" />
              ) : (
                "Follow"
              )}
            </button>
          )
        ) : null}
      </div>
    </>
  );
};

export default RecomUser;
