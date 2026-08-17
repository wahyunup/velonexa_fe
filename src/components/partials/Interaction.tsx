import ButtonPost from "../ui/ButtonPost";
import Notification from "./Notification";
import RecomFoll from "./RecomFoll";

const Interaction = ({
  username,
  profileImage,
  isLoading,
}: {
  username: string;
  profileImage: string;
  isLoading: boolean
}) => {



  return (
    <div className="sticky hidden lg:top-0 lg:right-0 lg:flex flex-col gap-6">
      <Notification/>
      <h1 className="2xl:text-[24px] md:hidden lg:text-[20px] font-medium 2xl:block">Created</h1>
      <ButtonPost profileImage={profileImage} isLoading={isLoading} username={username} />
      <RecomFoll />
        
    </div>
  );
};

export default Interaction;
