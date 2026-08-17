import RecomUser from "../ui/RecomUser";
import { getAllUser } from "../../services/userApi";
import { useEffect, useState } from "react";
import RecomendationSkeleton from "../../skeleton/Recommendation/RecommendationSkeleton";
import { useAuthStore } from "../../store/authStore";

const RecomFoll = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();

  const usersFillter = users.filter((u: { id: number }) => u.id !== user?.id);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await getAllUser();
      setUsers(Array.isArray(res) ? res : []);
      setLoading(true);
    };
    fetchUser();
  }, []);

  

  return (
    <div className="lg:flex flex-col gap-[10px] hidden">
      <h1 className="2xl:text-[24px] lg:text-[20px] font-medium">Recomendation</h1>

      <div
        className={`flex ${
          !loading
            ? "justify-center items-center px-1"
            : " flex-col gap-[24px] h-[240px]  overflow-hidden hover:overflow-y-scroll thin-scrollbar stable-scrollbar px-1 duration-200 transition-all"
        }`}>
        {!loading ? (
          // <FaSpinner size={23} className="animate-spin" />
          <div className="flex flex-col gap-[24px]">
{
          Array.from({length: 4}).map((_, index) => (

            <RecomendationSkeleton key={`recommendation-skeleton-${index}`} />
          ))}
          </div>

          
        ) : (
          <>
            {usersFillter.map((user: any) => (
              <RecomUser
                key={user.id}
                id={user.id}
                image={user.image}
                username={user.username}
                displayname={user.display_name}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default RecomFoll;
