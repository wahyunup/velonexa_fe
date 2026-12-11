const ChatListSkeleton = () => {
  return (
    <div className="flex items-center gap-3 rounded-xl px-3 py-3 md:px-4">
      <div className="h-12 w-12 shrink-0 animate-pulse rounded-full bg-gray-200" />
      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-3.5 w-2/3 animate-pulse rounded bg-gray-200" />
        <div className="h-3 w-full max-w-48 animate-pulse rounded bg-gray-100" />
      </div>
    </div>
  );
};

export default ChatListSkeleton