import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { useNavigate } from "react-router-dom";
import { searchUsers } from "../../services/userApi";
import { useAuthStore } from "../../store/authStore";

type SearchUser = {
  id: number;
  username: string;
  image: string | null;
};

const ListUser = ({
  handleFalse,
}: {
  handleFalse: () => void;
}) => {
  const [hover, setHover] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<SearchUser[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState(false);
  const { user } = useAuthStore();
  const navigate = useNavigate();

  // Search dengan debounce — filter dilakukan di backend
  useEffect(() => {
    let isCurrentSearch = true;
    const query = search.trim();

    if (query === "") {
      setResults([]);
      setIsSearching(false);
      setSearchError(false);
      return;
    }

    setIsSearching(true);
    setSearchError(false);
    const timeout = setTimeout(async () => {
      try {
        const data = await searchUsers(query);
        if (isCurrentSearch) {
          setResults(data.filter((u: SearchUser) => u.id !== user?.id));
        }
      } catch {
        if (isCurrentSearch) {
          setResults([]);
          setSearchError(true);
        }
      } finally {
        if (isCurrentSearch) {
          setIsSearching(false);
        }
      }
    }, 300);

    return () => {
      isCurrentSearch = false;
      clearTimeout(timeout);
    };
  }, [search, user?.id]);
  
  return (
    <>
      <div className="bg-black/50 backdrop-blur-sm inset-0 fixed flex items-center justify-center z-[100]">
        <div className="bg-white px-8 py-9 rounded-2xl relative w-150">
          <button
            onClick={handleFalse}
            className="cursor-pointer absolute top-5 right-5">
            <RxCross2 size={20} />
          </button>

          <h1 className="text-lg font-medium mb-4">New Conversation</h1>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search users"
            placeholder="Search username..."
            className="w-full border border-gray-200 rounded-xl px-4 py-2 outline-none text-sm mb-4 focus:border-[#3971FF]"
          />

          <div className="flex flex-col gap-2 items-center thin-scrollbar overflow-y-scroll h-80">
            {isSearching ? (
              <span className="text-sm text-gray-400 mt-10">Searching...</span>
            ) : searchError ? (
              <span className="mt-10 text-sm text-red-600" role="alert">
                Search is temporarily unavailable. Please try again.
              </span>
            ) : results.length === 0 && search.trim() !== "" ? (
              <span className="text-sm text-gray-400 mt-10">No users found</span>
            ) : results.length === 0 ? (
              <span className="text-sm text-gray-400 mt-10">Type a username to search</span>
            ) : (
              results.map((u) => (
                <div key={u.id} className="flex justify-between w-full items-center hover:bg-gray-50 p-3 rounded-2xl">
                  <div className="flex gap-3 items-center">
                    <div className="h-12 w-12 overflow-hidden rounded-full">
                      <img
                        className="w-full h-full object-cover"
                        src={u.image ?? "/logo/logo-velonexa.png"}
                        alt=""
                      />
                    </div>
                    <h1 className="text-sm">{u.username}</h1>
                  </div>

                  <button
                    onClick={() => navigate(`/userdetail/${u.id}`)}
                    onMouseEnter={() => setHover(u.id)}
                    onMouseLeave={() => setHover(null)}
                    className="cursor-pointer h-fit p-[10px] text-[#3971FF] hover:outline hover:outline-[#3971FF] bg-[#ebf1ff] rounded-xl flex items-center gap-1 text-[14px]">
                    <AnimatePresence mode="wait">
                      {hover === u.id && (
                        <motion.span
                          initial={{ x: -10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: -10, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}>
                          message
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <IoChatbubbleEllipsesOutline size={25} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ListUser;
