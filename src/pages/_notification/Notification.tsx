import { useCallback, useEffect, useState } from "react";
import AppLayout from "../layout/AppLayout";
import { getNotif } from "../../services/NotifApi";
import NotificationList from "../../components/partials/NotificationList";
import { SyncLoader } from "react-spinners";

type NotificationItem = {
  id: number;
  type: string;
  actor: {
    id: number;
    image: string | null;
    username: string;
  };
  feed: { image: string } | null;
};

const Notification = () => {
  const [notification, setNotification] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNotifications = useCallback(async (isRetry = false) => {
    setIsLoading(true);
    if (!isRetry) setError(null);
    try {
      const res = await getNotif();
      setNotification(Array.isArray(res) ? res : []);
      setError(null);
    } catch {
      setError("Notifications could not be loaded. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchNotifications();
  }, [fetchNotifications]);

  const visibleNotifications = notification.filter((notif) =>
    ["like", "comment", "follow"].includes(notif.type)
  );

  return (
    <AppLayout classname="">
      <main className="min-h-[calc(100vh-5rem)] w-full min-w-0 px-4 py-6 md:min-h-screen md:px-8 md:py-10">
        <div className="mx-auto w-full max-w-3xl">
          <h1 className="text-2xl font-semibold text-[#101828]">Notifications</h1>
          <div className="mt-6 flex flex-col gap-2 md:mt-9">
            {isLoading && !error ? (
              <p className="py-12 text-center text-sm text-[#667085]" role="status">
                Loading notifications…
              </p>
            ) : error ? (
              <div className="py-12 text-center">
                <p className="text-sm text-red-600" role="alert">{error}</p>
                <button
                  type="button"
                  onClick={() => void fetchNotifications(true)}
                  disabled={isLoading}
                  aria-busy={isLoading}
                  className="mt-3 inline-flex min-w-24 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-[#3971FF] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60">
                  {isLoading ? (
                    <SyncLoader size={5} margin={1} color="#3971FF" />
                  ) : (
                    "Try again"
                  )}
                </button>
              </div>
            ) : visibleNotifications.length === 0 ? (
              <div className="rounded-2xl bg-white px-4 py-14 text-center">
                <h2 className="font-medium text-[#101828]">No notifications yet</h2>
                <p className="mt-2 text-sm text-[#667085]">
                  When people interact with your posts, you’ll see it here.
                </p>
              </div>
            ) : (
              visibleNotifications.map((notif) => (
                <NotificationList
                  key={notif.id}
                  notif_id={notif.id}
                  user_id={notif.actor.id}
                  actorImage={notif.actor.image ?? ""}
                  imageFeed={notif.feed?.image ?? ""}
                  username={notif.actor.username}>
                  {notif.type === "like"
                    ? "liked your post"
                    : notif.type === "comment"
                      ? "commented on your post"
                      : "followed you"}
                </NotificationList>
              ))
            )}
          </div>
        </div>
      </main>
    </AppLayout>
  );
};

export default Notification;
