import AppLayout from "../layout/AppLayout";
import SearchPartial from "../../components/partials/Search";
import { useEffect, useState } from "react";
import { searchUsers } from "../../services/userApi";
import { useNavigate } from "react-router-dom";
import SearchResultSkeleton from "../../skeleton/SearchResult/SearchResultSkeleton";

const Search = () => {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (search.trim() === "") {
      setSearchResult([]);
      return;
    }

    setIsLoading(true);

    // Debounce 300ms — tunggu user selesai ketik sebelum hit backend
    const timeout = setTimeout(async () => {
      const results = await searchUsers(search.trim());
      setSearchResult(results);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  return (
    <AppLayout classname="">
      <div className="flex w-full gap-5 p-10 h-screen">
        <div className="flex flex-col w-full">
          <SearchPartial search={search} setSearch={setSearch} />
          <div className="flex flex-col mt-5 gap-1">
            {isLoading
              ? Array.from({ length: 3 }).map(() => <SearchResultSkeleton />)
              : !isLoading
                ? searchResult.map((user: any) => (
                    <div
                      className="flex gap-3 items-center hover:bg-gray-100 rounded-full p-2  cursor-pointer"
                      onClick={() => navigate(`/userdetail/${user.id}`)}
                    >
                      <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
                        <img
                          src={user.image}
                          className=" object-cover w-full h-full"
                          alt=""
                        />
                      </div>
                      <span>@{user.username}</span>
                    </div>
                  ))
                : null}
          </div>
        </div>

        {/* tagline */}
        <div className="w-[40%] hidden lg:inline">
          <h1 className="text-[27px] font-medium mb-7">Tagline</h1>
          <div className="flex gap-2 flex-wrap ">
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #diluar
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #digidaw
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
            <span className="bg-[#f8f8f8] p-2 rounded-lg text-[15px] border-1 border-[#ececec] text-gray-700">
              #test
            </span>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Search;
