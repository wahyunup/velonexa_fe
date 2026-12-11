import { useEffect, useState } from "react";
import { detailUser } from "../../services/userApi";
import AppLayout from "../layout/AppLayout";
import UserDetailHeader from "../../components/partials/UserDetailHeader";
import UserDetailFeed from "../../components/partials/UserDetailFeed";
import { useNavigate, useParams } from "react-router-dom";
import type { GetFeedProps } from "../../components/ui";
import PostingOverview from "../../components/partials/PostingOverview";
import UserDetailTabs from "../../components/partials/UserDetailTabs";
import UserDetailEmptyState from "../../components/partials/UserDetailEmptyState";
import {
  getFollowers,
  getFollowersUser,
} from "../../services/followApi";
import UserDetailSkeleton from "../../skeleton/CurrentUserDetails/UserDetailSkeleton";
import { getBookmark } from "../../services/bookmarkApi";
import { IoLockClosedOutline } from "react-icons/io5";
import { GoBookmarkSlash } from "react-icons/go";
import { CiImageOff } from "react-icons/ci";
import { useAuthStore } from "../../store/authStore";

const UserDetail = () => {
  const [user, setUser] = useState({
    id: 0,
    username: "",
    displayname: "",
    bio: "",
    email: "",
    image: "",
  });

  // currentUser_id diambil langsung dari store — tidak perlu fetch getUserDetail lagi
  const { user: authUser, isAuthenticated, isLoading: isAuthLoading } = useAuthStore();
  const currentUser_id = authUser?.id ?? 0;

  const [feed, setFeed] = useState([]);
  const [bookmark, setBookmark] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedFeed, setSelectedFeed] = useState<GetFeedProps | null>(null);
  const [postingOverview, setPostingOverview] = useState(false);
  const [isFollow, setIsFollow] = useState(false);
  const [isActive, setIsActive] = useState<"post" | "saved">("post");
  const navigate = useNavigate();

  const { id } = useParams();
  const userId = Number(id);

  useEffect(() => {
    // Tunggu initAuth selesai dulu sebelum redirect
    // Kalau langsung cek isAuthenticated saat isLoading=true, nilainya false
    // padahal token mungkin valid — ini yang bikin redirect ke login padahal sudah login
    if (!isAuthLoading && !isAuthenticated) {
      navigate("/auth/login");
    }
  }, [isAuthLoading, isAuthenticated]);

  useEffect(() => {
    const fetchUserDetail = async () => {
      const user = await detailUser(userId);
      setFeed(user.user.feed);
      setUser({
        id: user.user.id,
        username: user.user.username,
        displayname: user.user.display_name,
        bio: user.user.bio?.bio,
        email: user.user.email,
        image: user.user.image,
      });
      setLoading(true);
    };
    fetchUserDetail();
  }, []);

  const fetchFollow = async () => {
    const res = await getFollowers(userId);
    setFollowers(res.followingMaping);
  };

  const fetchFollowers = async () => {
    const res = await getFollowersUser(userId);
    setFollowing(res.followingMaping);
  };

  useEffect(() => {
    fetchFollow();
    fetchFollowers();
  }, [userId]);

  const getStatus = async () => {
    const res = await getFollowers(userId);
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
  }, [userId, currentUser_id]);

  const handleSelectedFeed = (f: GetFeedProps) => {

    setSelectedFeed(f);
    setPostingOverview(!postingOverview);
  };

  useEffect(() => {
    const fetchBookmark = async () => {
      const res = await getBookmark(user.id);
      setBookmark(res.bookmark);
    };
    fetchBookmark();
  }, [user.id]);

  return (
    <AppLayout classname={!loading ? "justify-between" : ""}>
      {!loading ? (
        <UserDetailSkeleton />
      ) : (
        <main className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
            <UserDetailHeader
              fetchFollowing={fetchFollow}
              getStatus={getStatus}
              isFollow={isFollow}
              setIsFollow={setIsFollow}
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
                    description={`@${user.username} hasn't shared any posts yet.`}
                  />
                )
              ) : bookmark.length > 0 ? (
                user.id === authUser?.id ? (
                  bookmark.map((item: GetFeedProps) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`View saved post by @${user.username}`}
                      className="group aspect-square cursor-pointer overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF]"
                      onClick={() => handleSelectedFeed(item.feed)}>
                      <UserDetailFeed image={item.feed.image} />
                    </button>
                  ))
                ) : (
                  <UserDetailEmptyState
                    icon={<IoLockClosedOutline size={28} aria-hidden="true" />}
                    title="Saved posts are private"
                    description={`Saved posts from @${user.username} are hidden.`}
                  />
                )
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
            <PostingOverview
              handlingReport={() => selectedFeed.id}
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

export default UserDetail;
