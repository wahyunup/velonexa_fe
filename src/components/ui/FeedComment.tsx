import { useEffect, useState } from "react";
import { createComment, getComment } from "../../services/comentApi";
import { FiSend } from "react-icons/fi";
import { createNotification } from "../../services/NotifApi";
import { SyncLoader } from "react-spinners";

const FeedComment = ({
  handlePostingOverview,
  feedId,
  user,
  target_id,
  isLoadingUser,
}: {
  handlePostingOverview: () => void;
  feedId: number;
  user: any;
  target_id: number;
  isLoadingUser: boolean;
}) => {
  const [comments, setComments] = useState([]);
  const [commentForm, setCommentForm] = useState({
    content: "",
  });
  const [isLoadingSendComment, setIsLoadingSendComment] = useState(false);

  useEffect(() => {
    const fetchComment = async () => {
      try {
        const res = await getComment(feedId);
        const dataComment = res.data;
        setComments(dataComment);
      } catch (error: any) {
        console.log(error.msg);
      }
    };
    fetchComment();
  }, [feedId]);

  const handleCreateComment = async (e: any) => {
    e.preventDefault();
    setIsLoadingSendComment(true);
    try {
      if (!commentForm.content.trim()) {
        setIsLoadingSendComment(false);
        return;
      }
      await createComment(feedId, commentForm.content);
      const res = await getComment(feedId);
      setComments(res.data);
      setCommentForm({ content: "" });
      setIsLoadingSendComment(false);
      createNotification({
        target_id: target_id,
        type: "comment",
        feed_id: feedId,
      });
    } catch (error) {
      console.error("Failed to post comment", error);
    }
  };

  const handleChange = (e: any) => {
    setCommentForm({ content: e.target.value });
  };

  return (
    <>
      <div className="flex flex-col gap-2">
        <span
          onClick={handlePostingOverview}
          className="text-sm md:text-[14px] text-[#888888] font-medium cursor-pointer">
          see {comments.length} comment
        </span>
        <form
          onSubmit={handleCreateComment}
          className="flex items-center bg-[#F8F8F8] rounded-full py-[8px] pr-[15px] gap-3 pl-[10px]">
          <div className="overflow-hidden rounded-full aspect-square w-10 h-8">
            {isLoadingUser ? (
              <div className="w-20 h-20 bg-gray-200 object-cover animate-pulse"></div>
            ) : (
              <img
                src={user.profileImage}
                className="w-full h-full object-cover"
                alt=""
              />
            )}
          </div>
          <input
            type="text"
            onChange={handleChange}
            value={commentForm.content}
            name="comment"
            className="w-full outline-0 md:text-[15px] text-sm"
            placeholder="comment"
          />
          {isLoadingSendComment ? (
            <SyncLoader
              size={8}
              margin={1}
              color="#3971FF"
              speedMultiplier={0.5}
            />
          ) : (
            <button type="submit" className="cursor-pointer">
              <FiSend size={20} color="#0047FF" />
            </button>
          )}
        </form>
      </div>

      
    </>
  );
};

export default FeedComment;
