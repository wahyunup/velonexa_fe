import { IoIosSearch } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import type { ChangeEvent } from "react";

const SearchPartial = ({
  setSearch,
  search,
}: {
  setSearch: (value: string) => void;
  search: string;
}) => {
  return (
    <div className="flex flex-col gap-5">
        <h1 className="text-2xl font-medium text-[#101828]">Search</h1>
        <div className="flex h-[52px] items-center rounded-xl border border-[#F0F0F0] bg-white px-4 outline-[#F0F0F0]">
          <input
            className="h-full w-full rounded-xl bg-transparent outline-none placeholder:text-[#BDBDBD]"
            placeholder="Search usernames"
            type="text"
            value={search}
            aria-label="Search users"
            onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />

          {search !== "" ? (
            <button
              type="button"
              aria-label="Clear search"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#BDBDBD] hover:bg-gray-100"
              onClick={() => setSearch("")}>
              <RxCross2 size={22} aria-hidden="true" />
            </button>
          ) : (
            <IoIosSearch size={22} color="#BDBDBD" aria-hidden="true" />
          )}
        </div>
    </div>
  );
};

export default SearchPartial;
