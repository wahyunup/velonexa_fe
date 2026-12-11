import type { ChangeEvent, FormEvent } from "react";
import { IoKeyOutline } from "react-icons/io5";
import { PiUser } from "react-icons/pi";
import Input from "../ui/Input";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import { useAuthStore } from "../../store/authStore";
import AuthBrandPanel from "./AuthBrandPanel";
import { SyncLoader } from "react-spinners";

const PartialLogin = ({ classname }: { classname: string }) => {
  const [useForm, setUseForm] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, initAuth } = useAuthStore();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUseForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await api.post("/users/login", useForm);
      toast.success(res.data.msg);
      await initAuth();
      navigate("/");
    } catch (error: any) {
      toast.warning(error.response?.data?.msg || "Too Many Requests, Please wait 5 minutes before trying again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className={`${classname} min-h-screen w-full bg-white`}>
      <main className="flex min-h-screen w-full items-center justify-center px-5 py-10 md:w-1/2 md:px-10 lg:px-16">
        <form
          onSubmit={handleLogin}
          className="flex w-full max-w-[480px] flex-col gap-8 md:gap-10">
          <div className="flex flex-col gap-8 md:gap-10">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-semibold tracking-tight text-[#101828] md:text-[37px]">
                Welcome back
              </h1>
              <p className="text-base text-[#667085] md:text-lg">
                Sign in to continue to your Velonexa feed.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <Input
                name="email"
                onchange={handleChange}
                value={useForm.email}
                placeholder="Email address"
                type="email">
                <PiUser size={22} color="#98A2B3" />
              </Input>
              <Input
                name="password"
                onchange={handleChange}
                value={useForm.password}
                placeholder="Password"
                type="password">
                <IoKeyOutline size={22} color="#98A2B3" />
              </Input>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            aria-busy={isLoading}
            className="flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#3971FF] px-4 text-lg font-semibold text-white shadow-sm transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] disabled:cursor-not-allowed disabled:opacity-60 md:h-16 md:text-xl">
            {isLoading ? (
              <>
                <SyncLoader size={7} margin={1} color="#fff" speedMultiplier={0.6} />
                <span>Signing in...</span>
              </>
            ) : (
              "Sign in"
            )}
          </button>

          <p className="text-center text-sm text-[#667085] md:text-base">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/auth/register")}
              className="cursor-pointer font-semibold text-[#2860e8] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-[#3971FF]">
              Create an account
            </button>
          </p>
        </form>
      </main>
      <AuthBrandPanel />
      <ToastContainer />
    </div>
  );
};

export default PartialLogin;
