import { IoKeyOutline } from "react-icons/io5";
import { PiUser } from "react-icons/pi";
import { TfiEmail } from "react-icons/tfi";
import Input from "../ui/Input";
import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { api } from "../../lib/api";
import { useAuthStore } from "../../store/authStore";
import AuthBrandPanel from "./AuthBrandPanel";
import { SyncLoader } from "react-spinners";
const RegisterPartial = ({
  classname,
}: {
  classname: string;
}) => {
  const [useForm, setUseForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUseForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (useForm.password !== useForm.confirmPassword) {
      toast.warning("Passwords do not match");
      return;
    }

    try {
      setIsLoading(true);
      const res = await api.post("/users", useForm);
      toast.success(res.data.msg, {
        onClose: () => navigate("/auth/login"),
      });
    } catch (error: any) {
      toast.warning(error.response?.data?.msg || "Internal Server Error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`${classname} min-h-screen w-full bg-white`}>
      <AuthBrandPanel />
      <main className="flex min-h-screen w-full items-center justify-center px-5 py-8 md:w-1/2 md:px-10 lg:px-16">
        <form
          onSubmit={handleRegister}
          className="flex w-full max-w-[480px] flex-col gap-6 md:gap-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-semibold tracking-tight text-[#101828] md:text-[37px]">
                Create your account
              </h1>
              <p className="text-base text-[#667085] md:text-lg">
                Join Velonexa and share what matters to you.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:gap-4">
              <Input
                placeholder="Username"
                type="text"
                name="username"
                onchange={handleChange}
                value={useForm.username}>
                <PiUser size={22} color="#98A2B3" />
              </Input>
              <Input
                placeholder="Email address"
                type="email"
                name="email"
                onchange={handleChange}
                value={useForm.email}>
                <TfiEmail size={22} color="#98A2B3" />
              </Input>
              <Input
                placeholder="Password"
                type="password"
                name="password"
                onchange={handleChange}
                value={useForm.password}>
                <IoKeyOutline size={22} color="#98A2B3" />
              </Input>
              <Input
                placeholder="Confirm password"
                type="password"
                name="confirmPassword"
                onchange={handleChange}
                value={useForm.confirmPassword}>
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
                <span>Creating account...</span>
              </>
            ) : (
              "Create account"
            )}
          </button>

          <p className="text-center text-sm text-[#667085] md:text-base">
            Already have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/auth/login")}
              className="cursor-pointer font-semibold text-[#2860e8] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-[#3971FF]">
              Sign in
            </button>
          </p>
        </form>
      </main>
      <ToastContainer />
    </div>
  );
};

export default RegisterPartial;
