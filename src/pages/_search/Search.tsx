import AppLayout from "../layout/AppLayout";
import SearchPartial from "../../components/partials/Search";
import { useEffect, useState } from "react";
import { searchUsers } from "../../services/userApi";
import { useNavigate } from "react-router-dom";
import SearchResultSkeleton from "../../skeleton/SearchResult/SearchResultSkeleton";
import { IoSearchOutline } from "react-icons/io5";

type SearchUser = {
  id: number;
  username: string;
  image: string | null;
};

const Search = () => {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState<SearchUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let isCurrentSearch = true;
    const query = search.trim();

    if (query === "") {
      setSearchResult([]);
      setSearchError(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setSearchError(null);

    const timeout = setTimeout(async () => {
      try {
        const results = await searchUsers(query);
        if (isCurrentSearch) {
          setSearchResult(results);
          setSearchError(null);
        }
      } catch {
        if (isCurrentSearch) {
          setSearchResult([]);
          setSearchError("Search is temporarily unavailable. Please try again.");
        }
      } finally {
        if (isCurrentSearch) {
        setIsLoading(false);
        }
      }
    }, 300);

    return () => {
      isCurrentSearch = false;
      clearTimeout(timeout);
    };
  }, [search]);

  return (
    <AppLayout classname="">
      <main className="min-h-[calc(100vh-5rem)] w-full px-4 py-6 md:min-h-screen md:px-8 md:py-10">
        <div className="mx-auto flex w-full max-w-3xl flex-col">
          <SearchPartial search={search} setSearch={setSearch} />
          <div className="mt-5 flex flex-col gap-1">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <SearchResultSkeleton key={`search-skeleton-${index}`} />
              ))
            ) : searchError ? (
              <p role="alert" className="px-4 py-8 text-center text-sm text-red-600">
                {searchError}
              </p>
            ) : searchResult.length > 0 ? (
              searchResult.map((user) => (
                <button
                  type="button"
                  key={user.id}
                  className="flex items-center gap-3 rounded-xl p-3 text-left transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-[#3971FF]"
                  onClick={() => navigate(`/userdetail/${user.id}`)}>
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gray-100">
                    <img
                      src={user.image ?? "/logo/logo-velonexa.png"}
                      className="h-full w-full object-cover"
                      alt=""
                    />
                  </div>
                  <span className="font-medium text-[#344054]">
                    @{user.username}
                  </span>
                </button>
              ))
            ) : search.trim() ? (
              <div className="flex flex-col items-center px-4 py-16 text-center">
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gray-100 text-[#667085]">
                  <IoSearchOutline size={28} aria-hidden="true" />
                </div>
                <h2 className="text-lg font-semibold text-[#101828]">
                  No users found
                </h2>
                <p className="mt-2 text-sm text-[#667085]">
                  Try another username or check the spelling.
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center px-4 py-16 text-center">
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-[#3971FF]">
                  <IoSearchOutline size={28} aria-hidden="true" />
                </div>
                <h2 className="text-lg font-semibold text-[#101828]">
                  Find your people
                </h2>
                <p className="mt-2 text-sm text-[#667085]">
                  Search for a username to discover people on Velonexa.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </AppLayout>
  );
};

export default Search;
