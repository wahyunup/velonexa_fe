import { useState } from "react";
import { BsPersonGear } from "react-icons/bs";
import type { UserProps } from "../../pages/type";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { SyncLoader } from "react-spinners";
import { api } from "../../lib/api";

const ProfileToogle = ({ userData }: { userData: UserProps }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const Navigate = useNavigate();

  const logOut = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const res = await api.patch("/users/logout");
      return toast.success(res.data?.msg, {
        onClose: () => Navigate("/auth/login"),
      });
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="relative">
      <BsPersonGear
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer"
        size={30}
        color="#3971FF"
      />
      {isOpen && (
        <>
          <div className="absolute bg-white rounded-xl right-0 p-2 top-12 w-[180px] text-center flex flex-col gap-1">
            {userData.id === 0 ? (
              <div className="bg-slate-50 rounded-lg py-2 text-sm flex items-center gap-2 justify-center">
                <div className="w-7 h-7 overflow-hidden rounded-full bg-slate-200 animate-pulse"></div>
                <span className="h-2 bg-slate-200 w-20 animate-pulse"></span>
              </div>
            ) : (
              <a
                href={"/curentuserdetail"}
                className="bg-slate-50 rounded-lg py-2 text-sm flex items-center gap-2 justify-center">
                <div className="w-7 h-7 overflow-hidden rounded-full">
                  <img
                    src={userData?.profileImage}
                    className="h-full w-full"
                    alt=""
                  />
                </div>
                <span>{userData.username}</span>
              </a>
            )}
            <div className="bg-red-100 rounded-lg py-2 text-sm">
              <button
                type="button"
                onClick={logOut}
                disabled={isLoading}
                aria-busy={isLoading}
                className="cursor-pointer text-red-400 disabled:cursor-not-allowed">
                {isLoading ? (
                  <SyncLoader
                    size={8}
                    margin={1}
                    color="#f87171"
                    speedMultiplier={0.5}
                  />
                ) : (
                  "Logout"
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProfileToogle;
