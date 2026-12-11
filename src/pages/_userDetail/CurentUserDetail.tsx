import { useEffect, useState } from "react";
import { getUserDetail } from "../../services/userApi";
import AppLayout from "../layout/AppLayout";
import UserDetailHeader from "../../components/partials/UserDetailHeader";
import UserDetailFeed from "../../components/partials/UserDetailFeed";
import type { GetFeedProps } from "../../components/ui";
import PostingOverviewCurent from "../../components/partials/PostingOverviewCurent";
import UserDetailTabs from "../../components/partials/UserDetailTabs";
import UserDetailEmptyState from "../../components/partials/UserDetailEmptyState";
import { getFollowers, getFollows } from "../../services/followApi";
import UserDetailSkeleton from "../../skeleton/CurrentUserDetails/UserDetailSkeleton";
import { getBookmark } from "../../services/bookmarkApi";
import { GoBookmarkSlash } from "react-icons/go";
import { CiImageOff } from "react-icons/ci";

const CurentUserDetail = () => {
  const [user, setUser] = useState({
    id: 0,
    username: "",
    displayname: "",
    bio: "",
    email: "",
    image: "",
  });

  const [feed, setFeed] = useState([]);
  const [bookmark, setBookmark] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedFeed, setSelectedFeed] = useState<GetFeedProps | null>(null);
  const [postingOverview, setPostingOverview] = useState(false);
  const [isActive, setIsActive] = useState<"post" | "saved">("post");

  useEffect(() => {
    if (selectedFeed) {
      console.log("Selected feed:", feed);
    }
  }, [selectedFeed]);

  const handleSelectedFeed = (f: GetFeedProps) => {
    setSelectedFeed(f);
    setPostingOverview(!postingOverview);
  };

  useEffect(() => {
    // Fetch semua data sekaligus — tidak perlu tunggu user.id dulu
    // karena getUserDetail sudah return id, lalu dipakai untuk getFollowers & getBookmark
    const fetchAllData = async () => {
      try {
        // Step 1: fetch user detail dulu untuk dapat id
        const userCurrent = await getUserDetail();
        const userId = userCurrent.user.id;

        setFeed(userCurrent.user.feed);
        setUser({
          id: userId,
          username: userCurrent.user.username,
          displayname: userCurrent.user.display_name,
          bio: userCurrent.user.bio?.bio,
          email: userCurrent.user.email,
          image: userCurrent.user.image,
        });

        // Step 2: fetch follows, followers, bookmark paralel setelah dapat userId
        const [followRes, followersRes, bookmarkRes] = await Promise.all([
          getFollows(),
          getFollowers(userId),
          getBookmark(userId),
        ]);

        setFollowing(followRes.followingMaping);
        setFollowers(followersRes.followingMaping);
        setBookmark(bookmarkRes.bookmark);
      } catch (error: any) {
        console.log(error?.msg ?? error?.message ?? "fetch error");
      } finally {
        setLoading(true);
      }
    };

    fetchAllData();
  }, []);

  const handlingReport = (feed_id: number) => {
    setFeed((prev) =>
      prev.filter((feed: { id: number }) => feed.id !== feed_id)
    );
  };

  return (
    <AppLayout classname={!loading ? "justify-between" : ""}>
      {!loading ? (
        <UserDetailSkeleton />
      ) : (
        <main className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
            <UserDetailHeader
              userId={user.id}
              image={user.image}
              email={user.email}
              bio={user.bio}
              displayname={user.displayname}
              postCount={feed.length}
              username={user.username}
              followerCount={followers.length}
              followingCount={following.length}
            />

            <UserDetailTabs activeTab={isActive} onChange={setIsActive} />

            <div className="mt-5 grid grid-cols-3 gap-1.5 sm:gap-3">
              {isActive === "post" ? (
                feed.length > 0 ? (
                  feed.map((item: GetFeedProps) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`View post by @${user.username}`}
                      className="group aspect-square cursor-pointer overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF]"
                      onClick={() => handleSelectedFeed(item)}>
                      <UserDetailFeed image={item.image} />
                    </button>
                  ))
                ) : (
                  <UserDetailEmptyState
                    icon={<CiImageOff size={28} aria-hidden="true" />}
                    title="No posts yet"
                    description="Share your first post to see it here."
                  />
                )
              ) : bookmark.length > 0 ? (
                bookmark.map((item: GetFeedProps) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View saved post by @${user.username}`}
                    className="group aspect-square cursor-pointer overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF]"
                    onClick={() => handleSelectedFeed(item.feed)}>
                    <UserDetailFeed image={item.feed?.image} />
                  </button>
                ))
              ) : (
                <UserDetailEmptyState
                  icon={<GoBookmarkSlash size={28} aria-hidden="true" />}
                  title="No saved posts yet"
                  description="Save posts to find them here later."
                />
              )}
            </div>
          </div>

          {postingOverview && selectedFeed && (
            <PostingOverviewCurent
              handlingReport={() => handlingReport(selectedFeed.id)}
              profileImage={
                isActive === "saved" ? selectedFeed?.user?.image : user.image
              }
              address={selectedFeed.address}
              createdAt={selectedFeed.createdAt}
              description={selectedFeed.description}
              feedId={selectedFeed.id}
              handlePostingOverview={() => setPostingOverview(false)}
              image={selectedFeed.image}
              like_count={selectedFeed.like_count}
              user_id={selectedFeed.user_id}
              username={
                isActive === "saved"
                  ? selectedFeed?.user?.username
                  : user.username
              }
            />
          )}
        </main>
      )}
    </AppLayout>
  );
};

export default CurentUserDetail;
