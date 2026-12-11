import { useEffect, useState } from "react";
import { createComment, getComment } from "../../services/comentApi";
import { FiSend } from "react-icons/fi";
import CommentList from "../ui/CommentList";
import { createNotification } from "../../services/NotifApi";
import { motion, AnimatePresence } from "framer-motion";
import type { CommentProps } from "../ui";
import { MdVerified } from "react-icons/md";
import CommentListSkeleton from "../../skeleton/CommentList/CommentListSkeleton";
import { SyncLoader } from "react-spinners";
import { useAuthStore } from "../../store/authStore";

const PostingOverview = ({
  handlePostingOverview,
  user_id,
  username,
  image,
  description,
  feedId,
  profileImage,
}: {
  handlePostingOverview: () => void;
  user_id: number;
  username: string;
  createdAt: string;
  address: string;
  image: string;
  profileImage: string;
  description: string;
  like_count: number;
  feedId: number;
  handlingReport: (feed_id: number) => void;
}) => {
  const [comments, setComments] = useState<CommentProps[]>([]);
  const [commentForm, setCommentForm] = useState({ content: "" });
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingSendComment, setIsLoadingSendComment] = useState(false);

  const { user, isLoading: isLoadingUserProfile } = useAuthStore();

  // Ambil komentar
  useEffect(() => {
    const fetchComment = async () => {
      setIsLoading(true);
      try {
        const res = await getComment(feedId);
        setComments(res.data);
        setIsLoading(false);
      } catch (error: any) {
        console.log(error.msg);
        setIsLoading(false);
      }
    };
    fetchComment();
  }, [feedId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCommentForm({ content: e.target.value });
  };

  const handleCreateComment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoadingSendComment(true);
    try {
      if (!commentForm.content.trim()) {
        setIsLoadingSendComment(false);
        return;
      }
      const content = commentForm.content;
      setCommentForm({ content: "" });

      await createComment(feedId, content);
      const res = await getComment(feedId);
      setComments(res.data);

      createNotification({
        target_id: user_id,
        type: "comment",
        feed_id: feedId,
      });

      setIsLoadingSendComment(false);
    } catch (error) {
      console.error("Failed to post comment", error);
      setIsLoadingSendComment(false);
    }
  };

  return (
    <>
      <div className="justify-center fixed inset-0 z-10 flex items-center w-full h-full">
        <div
          className="fixed inset-0 z-10 cursor-pointer bg-black/20 backdrop-blur-xs"
          onClick={handlePostingOverview}></div>

        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white 2xl:px-3 2xl:py-3 lg:p-3 2xl:w-[1120.5px] 2xl:h-[800px] hidden lg:w-[850px] lg:h-[600px] z-20 rounded-2xl md:flex gap-3">
            {/* Bagian gambar */}
            <div className="flex flex-col gap-[15px]">
              <div
                onClick={() => setIsOpen(true)}
                className="2xl:w-[603px] 2xl:h-full rounded-2xl overflow-hidden cursor-zoom-in bg-black h-full flex items-center lg:w-[450px]">
                <img
                  className="object-cover aspect-square w-full"
                  src={image}
                  alt="feed"
                />
              </div>

              {isOpen && (
                <div
                  className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 cursor-zoom-out"
                  onClick={() => setIsOpen(false)}>
                  <img
                    src={image}
                    className="max-w-[90%] max-h-[90%] rounded-md shadow-lg"
                    alt="feed zoom"
                  />
                </div>
              )}
            </div>

            {/* Bagian komentar */}
            <div className="flex flex-col gap-3 bg-white w-full">
              <div className="2xl:w-full overflow-y-scroll thin-scrollbar flex flex-col justify-between p-5 rounded-2xl border border-[#EFEFEF] h-full">
                <div className="border-b-1 border-[#EFEFEF] py-4 mb-5">
                  <div className="flex items-center gap-4 pb-3">
                    <a
                      href={`/userdetail/${user_id}`}
                      className="h-8 w-8 cursor-pointer overflow-hidden rounded-full">
                      <img
                        src={profileImage}
                        className="w-full h-full object-cover"
                        alt="profile"
                      />
                    </a>
                    <div className="flex items-center gap-1">
                      <a
                        href={`/userdetail/${user_id}`}
                        className="cursor-pointer text-sm font-semibold">
                        {username}
                      </a>
                      <MdVerified color="#3971FF" />
                    </div>
                  </div>
                  <p className="text-sm">~ {description}</p>
                </div>

                {/* List komentar */}
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <CommentListSkeleton key={i} />
                  ))
                ) : (
                  <div className="2xl:h-full lg:h-[350px]">
                    {comments.length === 0 ? (
                      <div className="flex justify-center items-center h-full">
                        <p className="text-gray-500">belum ada komentar</p>
                      </div>
                    ) : (
                      comments.map((comment: CommentProps) => (
                        <CommentList
                          key={comment.id}
                          user_id={comment.user.id}
                          image={comment.user.image}
                          createdAt={comment.likes.createdAt}
                          field_comment={comment.field_comment}
                          username={comment.user.username}
                          commentId={comment.id}
                          feedId={feedId}
                        />
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* Form input komentar */}
              <div className="bg-white sticky bottom-0 w-full">
                <form
                  onSubmit={handleCreateComment}
                  className="bg-gray-100 rounded-full flex pl-[7px] pr-[20px] items-center justify-between ">
                  <div className="flex items-center gap-3">
                    {isLoadingUserProfile ? (
                      <div className="bg-gray-300 h-[30px] w-[30px] rounded-full animate-pulse"></div>
                    ) : (
                      <div className="h-[30px] w-[30px] rounded-full overflow-hidden">
                        <img
                          src={user?.image}
                          alt="user"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <input
                      className="py-[11px] outline-none text-sm"
                      type="text"
                      name="comment"
                      placeholder="comment ..."
                      value={commentForm.content}
                      onChange={handleChange}
                    />
                  </div>

                  {isLoadingSendComment ? (
                    <SyncLoader
                      size={8}
                      margin={1}
                      color="#3971FF"
                      speedMultiplier={0.5}
                    />
                  ) : (
                    <button type="submit" className="cursor-pointer">
                      <FiSend size={18.04} color="#0047FF" />
                    </button>
                  )}
                </form>
              </div>
            </div>
          </motion.div>

          {/* Bagian mobile */}
          <div className="z-10 flex items-center flex-col md:hidden bg-white w-full h-160 fixed bottom-0 rounded-t-2xl">
            <div
              
              className="h-2 w-20 rounded-full mt-5 bg-gray-200"></div>
            <div className="mt-5 w-[95%] h-fit overflow-y-scroll thin-scrollbar stable-scrollbar">
              <div>
                {isLoading ? (
                  Array.from({ length: 7 }).map((_, i) => (
                    <CommentListSkeleton key={i} />
                  ))
                ) : (
                  <div className="2xl:h-full lg:h-[350px] h-180">
                    {comments.length === 0 ? (
                      <div className="flex justify-center items-center h-full">
                        <p className="text-gray-500">belum ada komentar</p>
                      </div>
                    ) : (
                      comments.map((comment: CommentProps) => (
                        <CommentList
                          key={comment.id}
                          user_id={comment.user.id}
                          image={comment.user.image}
                          createdAt={comment.likes.createdAt}
                          field_comment={comment.field_comment}
                          username={comment.user.username}
                          commentId={comment.id}
                          feedId={feedId}
                        />
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
            <div className="bg-white sticky bottom-0 p-3 w-full">
              <form
                onSubmit={handleCreateComment}
                className="bg-gray-100 rounded-full flex pl-[7px] pr-[20px] items-center justify-between ">
                <div className="flex items-center gap-3 w-full">
                  {isLoadingUserProfile ? (
                    <div className="bg-gray-300 h-[30px] w-[30px] rounded-full animate-pulse"></div>
                  ) : (
                    <div className="h-[30px] w-[30px] rounded-full overflow-hidden">
                      <img
                        src={user?.image}
                        alt="user"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <input
                    className="py-[11px] w-full outline-none text-sm"
                    type="text"
                    name="comment"
                    placeholder="comment ..."
                    value={commentForm.content}
                    onChange={handleChange}
                  />
                </div>

                {isLoadingSendComment ? (
                  <SyncLoader
                    size={8}
                    margin={1}
                    color="#3971FF"
                    speedMultiplier={0.5}
                  />
                ) : (
                  <button type="submit" className="cursor-pointer">
                    <FiSend size={18.04} color="#0047FF" />
                  </button>
                )}
              </form>
            </div>
          </div>
        </AnimatePresence>
      </div>
    </>
  );
};

export default PostingOverview;
