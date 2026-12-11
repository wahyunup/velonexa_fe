import Button from "../ui/Button";
import SidebarNav from "../ui/SidebarNav";
import { GoHome } from "react-icons/go";
import {
  IoChatbubbleEllipsesOutline,
  IoSearchOutline,
  IoCompassOutline,
} from "react-icons/io5";
import { AiOutlineMessage } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";
import { MdVerified } from "react-icons/md";
import ConfirmationModal from "../modal/Confirmation";
import { FaPowerOff } from "react-icons/fa";
import { CiSquarePlus } from "react-icons/ci";
import UploadContent from "./UploadContent";
import { SyncLoader } from "react-spinners";
import { isAxiosError } from "axios";
import { api } from "../../lib/api";
import { useAuthStore } from "../../store/authStore";

const Sidebar = ({ hideMobile = false }: { hideMobile?: boolean }) => {
  const { user, isLoading, clearAuth } = useAuthStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenPosting, setIsOpenPosting] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const data = {
    displayname: user?.displayname ?? "",
    username: user?.username ?? "",
    image: user?.image ?? "",
  };

  const logOut = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      const res = await api.patch("/users/logout");
      clearAuth();
      setIsOpen(false);
      return toast.success(res.data?.msg, {
        onClose: () => navigate("/auth/login"),
      });
    } catch (error: unknown) {
      const message = isAxiosError<{ msg?: string }>(error)
        ? error.response?.data?.msg
        : undefined;
      toast.error(message ?? "Logout failed. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleOpenModal = () => setIsOpen(true);

  return (
    <>
      {/* w-[372px] */}

      {/* sizebar large size */}
      <div className=" p-[15px] 2xl:flex lg:hidden hidden flex-col h-screen justify-between bg-white border border-r-[#ECECEC] sticky top-0 z-10">
        <div>
          <div className="flex flex-col items-center border-b border-b-[#f1f1f1] py-10">
            {isLoading ? (
              <>
                <div className="2xl:w-[143px] 2xl:h-[143px] lg:w-[110px] lg:h-[110px] bg-gray-100 rounded-full animate-pulse"></div>
                <div className="bg-gray-100 mt-[13px] 2xl:h-3 2xl:w-25 lg:h-2 lg:w-20  animate-pulse"></div>
                <div className="bg-gray-100 mt-[10px] 2xl:h-3 2xl:w-30 lg:h-2 lg:w-25 animate-pulse"></div>
              </>
            ) : (
              <>
                <a
                  className="2xl:w-[143px] 2xl:h-[143px] lg:w-[110px] lg:h-[110px] overflow-hidden rounded-full outline-[#3971FF] 2xl:outline-4 outline-3"
                  href="/curentuserdetail">
                  <img
                    className="object-cover w-full h-full"
                    src={data?.image || undefined}
                    alt="profile-image"
                  />
                </a>

                <span className="text-center 2xl:text-[19px] lg:text-[16px] pt-[13px] flex items-center gap-1 justify-center">
                  {data?.displayname}
                  <MdVerified className=" right-0 bottom-10" color="#3971FF" />
                </span>

                <span className="text-center 2xl:text-[15px] lg:text-[13px] text-[#A5A5A5]">
                  @{data?.username}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-10 2xl:w-[300px] lg:w-[250px]">
            <SidebarNav icon={<GoHome size={32} />} href="/">
              Home
            </SidebarNav>
            <SidebarNav icon={<IoSearchOutline size={32} />} href="/search">
              Search
            </SidebarNav>
            <SidebarNav icon={<AiOutlineMessage size={32} />} href="/message">
              Message
            </SidebarNav>
            <SidebarNav icon={<IoCompassOutline size={32} />} href="/explore">
              Explore
            </SidebarNav>
          </div>
        </div>

        <Button
          classname="bg-[#E55757] text-white py-[13px] text-[15px] rounded-xl cursor-pointer w-full"
          onClick={handleOpenModal}>
          <div className="flex items-center justify-center">
            <span>Logout</span>
            {/* <IoLogOutOutline size={32}/> */}
          </div>
        </Button>
      </div>

      {/*sidebar medium size */}
      <div className="2xl:hidden p-[15px] lg:flex hidden flex-col h-screen justify-between bg-white border border-r-[#ECECEC] sticky top-0 z-50">
        <div>
          <div className="flex flex-col items-center border-b border-b-[#f1f1f1] py-10">
            {isLoading ? (
              <>
                <div className="2xl:w-[143px] 2xl:h-[143px] lg:w-[40px] lg:h-[40px] bg-gray-100 rounded-full animate-pulse"></div>
                {/* <div className="bg-gray-100 mt-[13px] 2xl:h-3 2xl:w-25 lg:h-2 lg:w-20  animate-pulse"></div>
                <div className="bg-gray-100 mt-[10px] 2xl:h-3 2xl:w-30 lg:h-2 lg:w-25 animate-pulse"></div> */}
              </>
            ) : (
              <>
                <a
                  className="2xl:w-[143px] 2xl:h-[143px] lg:w-[40px] lg:h-[40px] overflow-hidden rounded-full outline-[#3971FF] 2xl:outline-4 outline-2"
                  href="/curentuserdetail">
                  <img
                    className="object-cover w-full h-full"
                    src={data?.image || undefined}
                    alt="profile-image"
                  />
                </a>

                <span className="text-center 2xl:text-[19px] lg:text-[16px] pt-[13px] flex items-center gap-1 justify-center">
                  {/* {data?.displayname} */}
                  {/* <MdVerified className=" right-0 bottom-10" color="#3971FF" /> */}
                </span>

                <span className="text-center 2xl:text-[15px] lg:text-[13px] text-[#A5A5A5]">
                  {/* @{data?.username} */}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-10 2xl:w-full g:w-full">
            <SidebarNav icon={<GoHome size={32} />} href="/" ariaLabel="Home"></SidebarNav>
            <SidebarNav
              icon={<IoSearchOutline size={32} />}
              href="/search"
              ariaLabel="Search"></SidebarNav>
            <SidebarNav
              icon={<IoChatbubbleEllipsesOutline size={32} />}
              href="/message"
              ariaLabel="Messages"></SidebarNav>
            <SidebarNav
              icon={<IoCompassOutline size={32} />}
              href="/explore"
              ariaLabel="Explore"></SidebarNav>
            <button
              type="button"
              aria-label="Create a post"
              onClick={() => setIsOpenPosting(true)}
              className="w-full cursor-pointer rounded-xl p-3 text-left text-[#ABABAB] hover:bg-[#F8F8F8]">
              <CiSquarePlus size={32} />
            </button>
          </div>
        </div>

        <Button
          classname="bg-[#E55757] text-white py-[18px] text-[15px] rounded-xl cursor-pointer w-full"
          onClick={handleOpenModal}>
          <div className="flex items-center text-center justify-center">
            {/* <span>Logout</span> */}
            <FaPowerOff size={17} />
          </div>
        </Button>
      </div>

      {!hideMobile && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex h-20 w-full items-center justify-around gap-0 border-t border-gray-200 bg-white px-1 md:hidden">
        <SidebarNav icon={<GoHome size={24} />} href="/" ariaLabel="Home" classname="!p-1 !border-0 !justify-center" buttonClassname="flex-1"></SidebarNav>
        <SidebarNav
          icon={<IoSearchOutline size={24} />}
          href="/search"
          ariaLabel="Search"
          classname="!p-1 !border-0 !justify-center"
          buttonClassname="flex-1"></SidebarNav>
        <button
          type="button"
          aria-label="Create a post"
          onClick={() => setIsOpenPosting(true)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#3971FF] to-[#0048ff] text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF]">
          <CiSquarePlus size={30} aria-hidden="true" />
        </button>
        <SidebarNav
          icon={<IoChatbubbleEllipsesOutline size={24} />}
          href="/message"
          ariaLabel="Messages"
          classname="!p-1 !border-0 !justify-center"
          buttonClassname="flex-1"></SidebarNav>
        <SidebarNav
          icon={<IoCompassOutline size={24} />}
          href="/explore"
          ariaLabel="Explore"
          classname="!p-1 !border-0 !justify-center"
          buttonClassname="flex-1"></SidebarNav>
        </div>
      )}

      {isOpen && (
        <ConfirmationModal
          heading="Leaving So Soon?"
          subheading="You’ll be signed out of your account. Don’t worry, you can log back in anytime."
          lableTrue={
            isLoggingOut ? (
              <SyncLoader
                size={8}
                margin={1}
                color="#fff"
                speedMultiplier={0.5}
              />
            ) : (
              "Logout"
            )
          }
          isLoading={isLoggingOut}
          handleFalse={() => setIsOpen(false)}
          handleTrue={logOut}
        />
      )}

      {isOpenPosting ? (
        <UploadContent
          profileImage={data.image}
          onclick={() => setIsOpenPosting(false)}
          username={data.username}
          isLoadingProfile={isLoading}
        />
      ) : null}
    </>
  );
};

export default Sidebar;
