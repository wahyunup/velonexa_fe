import NotificationList from "./NotificationList";
import { IoNotificationsOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { getNotif } from "../../services/NotifApi";
import { socket } from "../../socket/socket";

type NotificationItem = {
  id: number;
  isRead: boolean;
  type: string | null;
  actor: {
    id: number;
    image: string | null;
    username: string;
  };
  feed: { image: string } | null;
};

const Notification = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notification, setNotification] = useState<NotificationItem[]>([]);

  useEffect(() => {
    let isActive = true;
    let isFetching = false;

    const handleNewNotification = (newNotif: NotificationItem) => {
      setNotification((prev) =>
        prev.some((notif) => notif.id === newNotif.id)
          ? prev
          : [newNotif, ...prev]
      );
    };

    socket.on("new_notification", handleNewNotification);

    const fetchNotif = async () => {
      if (isFetching) return;
      isFetching = true;

      try {
        const res = await getNotif();
        const fetchedNotifications: NotificationItem[] = Array.isArray(res)
          ? res
          : [];
        if (isActive) {
          setNotification((prev) => {
            const notificationsById = new Map(
              [...prev, ...fetchedNotifications].map((notif) => [notif.id, notif])
            );
            return Array.from(notificationsById.values());
          });
        }
      } catch (error) {
        if (isActive) {
          console.error("Failed to load notifications:", error);
        }
      } finally {
        isFetching = false;
      }
    };
    void fetchNotif();
    const pollingId = window.setInterval(() => {
      void fetchNotif();
    }, 15000);

    return () => {
      isActive = false;
      window.clearInterval(pollingId);
      socket.off("new_notification", handleNewNotification);
    };
  }, []);

  return (
    <>
      <div className="lg:flex justify-end relative 2xl:mt-10 2xl:mb-10 2xl:top-10 lg:top-5 lg:mb-5 lg:mt-5 hidden">
        <div
          className="bg-[#dde7ff] hover:bg-[#cddcfd] border-[#d0deff] border p-2 rounded-full relative cursor-pointer"
          onMouseEnter={() => setIsOpen(true)}
          onClick={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}>
          <IoNotificationsOutline size={32} color="#3971FF" />
          {notification.length > 0 &&
            notification.some((n) => n.isRead === false) && (
              <>
                <div className="bg-red-700 w-[9px] h-[9px] rounded-full absolute top-3 animate-ping right-[13px]"></div>
                <div className="bg-red-700 w-[9px] h-[9px] rounded-full absolute top-3 right-[13px]"></div>
              </>
            )}
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white w-lg p-5 rounded-xl absolute top-12 z-[100] 2xl:max-h-[600px] md:max-h-[460px] overflow-y-scroll thin-scrollbar shadow-xl/5 transition-all duration-200 transform"
              onMouseEnter={() => setIsOpen(true)}>
              {/* <h1 className="text-[25px] mt-3 font-medium text-[#101010]">Notification</h1> */}
              <div className="flex flex-col gap-2">
                {notification.length > 0 ? (
                  notification.map((notif) => (
                    <>
                      {notif.type === "like" ? (
                        <NotificationList
                          notif_id={notif.id}
                          user_id={notif.actor.id}
                          actorImage={notif.actor.image ?? ""}
                          imageFeed={notif.feed?.image ?? ""}
                          username={notif.actor.username}>
                          like your post
                        </NotificationList>
                      ) : notif.type === "comment" ? (
                        <NotificationList
                          notif_id={notif.id}
                          user_id={notif.actor.id}
                          actorImage={notif.actor.image ?? ""}
                          imageFeed={notif.feed?.image ?? ""}
                          username={notif.actor.username}>
                          comment your post
                        </NotificationList>
                      ) : notif.type === "follow" ? (
                        <NotificationList
                          notif_id={notif.id}
                          user_id={notif.actor.id}
                          actorImage={notif.actor.image ?? ""}
                          imageFeed={notif.feed?.image ?? ""}
                          username={notif.actor.username}>
                          Following you
                        </NotificationList>
                      ) : notif.type === "comment like" ? (
                        <NotificationList
                          notif_id={notif.id}
                          user_id={notif.actor.id}
                          actorImage={notif.actor.image ?? ""}
                          imageFeed={notif.feed?.image ?? ""}
                          username={notif.actor.username}>
                          like your comment
                        </NotificationList>
                      ) : (
                        ""
                      )}
                    </>
                  ))
                ) : (
                  <>
                    <span className="text-gray-800 text-center text-md">
                      No notifications yet <br /> go explore and make something
                      happen!
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* mobile */}
      <div className="md:hidden relative" onClick={() => setIsOpen(!isOpen)}>
        <IoNotificationsOutline size={30} color="#3971FF" />
        {notification.length > 0 &&
          notification.some((n) => n.isRead === false) && (
            <>
              <div className="bg-red-700 w-[9px] h-[9px] rounded-full absolute top-1 animate-ping right-[4px]"></div>
              <div className="bg-red-700 w-[9px] h-[9px] rounded-full absolute top-1 right-[4px]"></div>
            </>
          )}

         <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white md:w-lg w-[371px] md:p-5 p-2 rounded-xl absolute top-12 -right-17 z-[100] max-h-[500px] 2xl:max-h-[600px] md:max-h-[460px] overflow-y-scroll thin-scrollbar shadow-xl/5 transition-all duration-200 transform"
              onMouseEnter={() => setIsOpen(true)}>
              {/* <h1 className="text-[25px] mt-3 font-medium text-[#101010]">Notification</h1> */}
              <div className="flex flex-col gap-2">
                {notification.length > 0 ? (
                  notification.map((notif) => (
                    <>
                      {notif.type === "like" ? (
                        <NotificationList
                          notif_id={notif.id}
                          user_id={notif.actor.id}
                          actorImage={notif.actor.image ?? ""}
                          imageFeed={notif.feed?.image ?? ""}
                          username={notif.actor.username}>
                          like your post
                        </NotificationList>
                      ) : notif.type === "comment" ? (
                        <NotificationList
                          notif_id={notif.id}
                          user_id={notif.actor.id}
                          actorImage={notif.actor.image ?? ""}
                          imageFeed={notif.feed?.image ?? ""}
                          username={notif.actor.username}>
                          comment your post
                        </NotificationList>
                      ) : notif.type === "follow" ? (
                        <NotificationList
                          notif_id={notif.id}
                          user_id={notif.actor.id}
                          actorImage={notif.actor.image ?? ""}
                          imageFeed={notif.feed?.image ?? ""}
                          username={notif.actor.username}>
                          Following you
                        </NotificationList>
                      ) : notif.type === "comment like" ? (
                        <NotificationList
                          notif_id={notif.id}
                          user_id={notif.actor.id}
                          actorImage={notif.actor.image ?? ""}
                          imageFeed={notif.feed?.image ?? ""}
                          username={notif.actor.username}>
                          like your comment
                        </NotificationList>
                      ) : (
                        ""
                      )}
                    </>
                  ))
                ) : (
                  <>
                    <span className="text-gray-800 text-center text-md">
                      No notifications yet <br /> go explore and make something
                      happen!
                    </span>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Notification;
