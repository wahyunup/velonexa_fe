import { IoPlayCircleOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import AppLayout from "../layout/AppLayout";

const Reels = () => {
  const navigate = useNavigate();

  return (
    <AppLayout classname="flex">
      <main className="flex min-h-[calc(100vh-5rem)] w-full items-center justify-center px-5 py-12 md:min-h-screen">
        <div className="flex max-w-lg flex-col items-center text-center">
          <div className="mb-6 grid h-20 w-20 place-items-center rounded-3xl bg-blue-50 text-[#3971FF]">
            <IoPlayCircleOutline size={44} aria-hidden="true" />
          </div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#3971FF]">
            Coming soon
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#101828] md:text-4xl">
            Reels are on the way
          </h1>
          <p className="mt-4 text-base leading-7 text-[#667085]">
            Short videos are being prepared. In the meantime, discover photos
            and stories shared by the community.
          </p>
          <button
            type="button"
            onClick={() => navigate("/explore")}
            className="mt-7 rounded-xl bg-[#3971FF] px-5 py-3 font-semibold text-white transition hover:bg-[#245de5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF]">
            Explore posts
          </button>
        </div>
      </main>
    </AppLayout>
  );
};

export default Reels;