const UserDetailSkeleton = () => {
  return (
    <div
      aria-busy="true"
      aria-label="Loading profile"
      className="min-w-0 flex-1">
      <div className="mx-auto w-full max-w-5xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <section className="rounded-2xl border border-[#E4ECFC] bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
            <div className="h-20 w-20 shrink-0 animate-pulse rounded-full bg-gray-200 motion-reduce:animate-none sm:h-24 sm:w-24" />

            <div className="min-w-0 flex-1">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="h-6 w-40 animate-pulse rounded-lg bg-gray-200 motion-reduce:animate-none" />
                  <div className="mt-2 h-3 w-24 animate-pulse rounded-md bg-gray-200 motion-reduce:animate-none" />
                </div>
                <div className="h-10 w-28 animate-pulse rounded-xl bg-gray-200 motion-reduce:animate-none" />
              </div>

              <div className="mt-4 grid max-w-lg grid-cols-3 divide-x divide-[#E4ECFC] border-y border-[#E4ECFC] py-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <div className="h-4 w-8 animate-pulse rounded-md bg-gray-200 motion-reduce:animate-none" />
                    <div className="h-3 w-14 animate-pulse rounded-md bg-gray-200 motion-reduce:animate-none" />
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2">
                <div className="h-3 w-full max-w-lg animate-pulse rounded-md bg-gray-200 motion-reduce:animate-none" />
                <div className="h-3 w-3/4 max-w-md animate-pulse rounded-md bg-gray-200 motion-reduce:animate-none" />
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto mt-5 flex w-fit items-center gap-1 rounded-2xl bg-gray-100 p-1">
          <div className="h-10 w-28 animate-pulse rounded-xl bg-gray-200 motion-reduce:animate-none" />
          <div className="h-10 w-28 animate-pulse rounded-xl bg-gray-200 motion-reduce:animate-none" />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-1.5 sm:gap-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="aspect-square animate-pulse rounded-xl bg-gray-200 motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDetailSkeleton;
