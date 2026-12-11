import FeedComment from "../ui/FeedComment";
import FeedDesc from "../ui/FeedDesc";
import Feedheader from "../ui/FeedHeader";
import InteracFeed from "../ui/interacFeed";
import { useEffect, useRef, useState } from "react";
import type { GetFeedProps } from "../ui";
import { FaArrowDownLong } from "react-icons/fa6";
import { FaArrowUpLong } from "react-icons/fa6";
import { PiCoffeeDuotone } from "react-icons/pi";
import PostingOverview from "./PostingOverview";
import FeedSkeleton from "../../skeleton/Feed/FeedSkeleton";
import { getFeed } from "../../services/FeedApi";
import Notification from "./Notification";
import { useNavigate } from "react-router-dom";
import ProfileToogle from "./ProfileToogle";
import type { UserProps } from "../../pages/type";
import { SyncLoader } from "react-spinners";

const Feed = ({
  user,
  isLoadingUser,
}: {
  user: UserProps;
  isLoadingUser: boolean;
}) => {
  const [feed, setFeed] = useState<GetFeedProps[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [postingOverview, setPostingOverview] = useState(false);
  const [selectedFeed, setSelectedFeed] = useState<GetFeedProps | null>(null);
  const [show, setShow] = useState(false);
  // Use a ref instead of state for scrollY — updating state on every scroll event
  // caused useEffect to re-run on each scroll, stacking event listeners and
  // triggering continuous re-renders that leaked into re-fetching feeds/tokens.
  const scrollYRef = useRef(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setShow(currentY > scrollYRef.current);
      scrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // empty deps — listener is registered once, ref handles latest value

  useEffect(() => {
    setIsLoading(true);

    const getFeeds = async () => {
      try {
        const res = await getFeed(page);
        const data = Array.isArray(res) ? res : [];

        setFeed((prevFeed) => (page === 1 ? data : [...prevFeed, ...data]));
        setHasMore(data.length >= 3);
      } catch (error) {
        console.log(error);
        setFeed([]);
        setHasMore(false);
      } finally {
        setIsLoading(false);
      }
    };

    getFeeds();
  }, [page]);

  const handlePostingOverview = (post: GetFeedProps) => {
    setSelectedFeed(post);
    setPostingOverview(!postingOverview);
  };

  const handlePagination = () => {
    if (isLoading || !hasMore) return;

    setPage((prevPage) => prevPage + 1);
  };

  const handlePrevPagination = () => {
    if (isLoading || page <= 1) return;

    setFeed([]);
    setPage((prevPage) => Math.max(1, prevPage - 1));
  };

  const handlingReport = (feedId: number) => {
    setFeed((prev) => prev.filter((feed) => feed.id !== feedId));
  };

  return (
    <>
      <div
        className={`bg-[#FCFCFC] sticky top-0 z-[1] flex items-center justify-between p-5 border-b-1 border-gray-200 md:hidden transition-all duration-200 ease-in-out ${
          show ? " -translate-y-full" : "translate-y-0"
        }`}>
        <img src="/logo/logo-velonexa.png" className="w-8 h-fit" alt="" />
        <div className="flex items-center gap-5">
          <Notification />
          <ProfileToogle userData={user} />
        </div>
      </div>
      {page > 1 && (
        <>
          <div className="flex justify-center my-10">
            <button
              onClick={handlePrevPagination}
              disabled={isLoading || page <= 1}
              aria-busy={isLoading}
              className="bg-gray-100 outline-[#3971FF] text-[15px] text-[#3971FF] animate-bounce rounded-full outline px-5 py-2 flex flex-row-reverse items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 z-10">
              {isLoading ? (
                <SyncLoader size={5} margin={1} color="#3971FF" />
              ) : (
                <>
                  load previous <FaArrowUpLong />
                </>
              )}
            </button>
          </div>
        </>
      )}
      {isLoading ? (
        Array.from({ length: 2 }).map((_, index) => (
          <div className="flex flex-col" key={`feed-skeleton-${index}`}>
            <FeedSkeleton />
          </div>
        ))
      ) : (
        <>
          <div
            className={`flex flex-col gap-20 mt-5 md:mt-24  mb-10 ${
              feed.length === 0 ? "h-screen" : " overflow-hidden"
            } w-[375px] justify-center 2xl:w-[500px] lg:w-[450px]`}>
            {!isLoading && feed.length === 0 ? (
              <div className="flex flex-col items-center gap-3 fixed inset-0 justify-center md:right-70 2xl:right-0 z-[1]">
                <PiCoffeeDuotone size={80} color="#3971FF" />
                <span className="text-[15px] text-[#3971FF] text-center">
                  You’ve reached the end <br /> Why not share something new?{" "}
                  <br />
                  follow this account{" "}
                  <button
                    className=" cursor-pointer font-bold underline"
                    onClick={() => navigate("/userdetail/3")}>
                    akun_testerfiture
                  </button>
                </span>
              </div>
            ) : (
              feed.map((data) => {
                return (
                    <div className="flex flex-col gap-[15px]" key={data.id}>
                      <Feedheader
                        handlingReport={handlingReport}
                        feed_id={data.id}
                        id={data.user_id}
                        image={data.user.image}
                        username={data.user.username}
                        datePosting={data.createdAt}
                        address={data.address}
                      />
                      <div className="w-full h-[370px] md:h-[415px] 2xl:h-[450px] rounded-2xl overflow-hidden">
                        <img
                          className="object-cover h-full w-full"
                          src={data.image}
                        />
                      </div>
                      <InteracFeed
                        user_id={data.user_id}
                        isOpen={true}
                        likeCount={data.like_count}
                        feedId={data.id}
                      />
                      <FeedDesc
                        description={data.description}
                        username={data.user.username}
                      />
                      <FeedComment
                        isLoadingUser={isLoadingUser}
                        target_id={data.user_id}
                        user={user}
                        feedId={data.id}
                        handlePostingOverview={() =>
                          handlePostingOverview(data)
                        }
                      />
                    </div>
                );
              })
            )}
          </div>
        </>
      )}
      {hasMore && feed.length > 0 && (
        <div className="flex justify-center my-10">
          <button
            onClick={handlePagination}
            disabled={isLoading}
            aria-busy={isLoading}
            className="bg-gray-100 outline-[#3971FF] text-[15px] text-[#3971FF] animate-bounce rounded-full outline px-5 py-2 flex flex-row-reverse items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
            {isLoading ? (
              <SyncLoader size={5} margin={1} color="#3971FF" />
            ) : (
              <>
                load more <FaArrowDownLong />
              </>
            )}
          </button>
        </div>
      )}

      {postingOverview && selectedFeed && (
        <>
          <PostingOverview
            handlingReport={handlingReport}
            profileImage={selectedFeed.user.image}
            feedId={selectedFeed.id}
            like_count={selectedFeed.like_count}
            handlePostingOverview={() => setPostingOverview(false)}
            address={selectedFeed.address}
            createdAt={selectedFeed.createdAt}
            description={selectedFeed.description}
            image={selectedFeed.image}
            user_id={selectedFeed.user_id}
            username={selectedFeed.user.username}
          />
        </>
      )}
    </>
  );
};

export default Feed;
