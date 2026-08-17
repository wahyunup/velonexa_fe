import { ToastContainer } from "react-toastify";
import { useEffect } from "react";
import AppLayout from "../layout/AppLayout";
import Feed from "../../components/partials/Feed";
import Interaction from "../../components/partials/Interaction";
import { useNavigate } from "react-router-dom";
import Saweria from "../../components/ui/Saweria";
import { useAuthStore } from "../../store/authStore";

const Home = () => {
  const { user, isLoading, isAuthenticated, initAuth } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    initAuth();
  }, []);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/auth/login");
    }
  }, [isLoading, isAuthenticated]);

  const userData = {
    id: user?.id ?? 0,
    username: user?.username ?? "",
    profileImage: user?.image ?? "",
  };

  return (
    <div>
      <ToastContainer />
      <AppLayout classname="">
        <div className="flex justify-around w-full">
          <div></div>
          <div>
            <Feed isLoadingUser={isLoading} user={userData} />
          </div>
          <div>
            <Interaction
              isLoading={isLoading}
              profileImage={userData.profileImage}
              username={userData.username}
            />
            <Saweria />
          </div>
        </div>
      </AppLayout>
    </div>
  );
};

export default Home;
