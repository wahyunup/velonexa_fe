import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import SettingsLayout from "../../layout/SettingsLayout";
import {
  editUser,
  getUserDetail,
  uploadPhotoUser,
} from "../../../services/userApi";
import { toast, ToastContainer } from "react-toastify";
import { AnimatePresence, motion } from "framer-motion";
import { SyncLoader } from "react-spinners";

interface ProfileFormState {
  username: string;
  display_name: string;
  bio: string;
  image: string;
}

const Profile = () => {
  const [dataUser, setDataUser] = useState<ProfileFormState>({
    username: "",
    display_name: "",
    bio: "",
    image: "",
  });

  const [isOpen, setIsOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleIsOpen = () => {
    setIsOpen((prev) => !prev);
    if (isOpen) {
      setFile(null);
    }
  };

  const handleUploadPhoto = async () => {
    if (!file) {
      toast.warning("Please select a photo first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setIsLoading(true);
      const res = await uploadPhotoUser(formData);
      setDataUser((prev) => ({ ...prev, image: res.image }));
      setIsOpen(false);
      setFile(null);
      toast.success("Upload success");
    } catch (error: any) {
      toast.error(error?.response?.data?.msg || "Upload failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getUserDetail();

        setDataUser({
          bio: res.user.bio?.bio ?? "",
          display_name: res.user.display_name ?? "",
          username: res.user.username ?? "",
          image: res.user.image ?? "",
        });
      } catch (error: any) {
        console.log(error.response?.data?.msg ?? "Failed to load profile");
      }
    };
    fetchUser();
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setDataUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = async (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault();

    if (!dataUser.username.trim() || !dataUser.display_name.trim()) {
      toast.warning("Username and name are required");
      return;
    }

    try {
      setIsUpdating(true);
      const res = await editUser(dataUser);
      toast.success(res.msg || "Profile updated successfully");
    } catch (error: any) {
      const err = error.response?.data?.msg || "internal server error";
      console.log("dapet dari error", err);
      toast.warning(err);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <SettingsLayout>
        <div className="flex-col flex  gap-[28px] w-full">
          <div className="flex justify-between items-center w-full bg-[#F8F8F8] outline-1 outline-[#EFEFEF] h-[189px] rounded-4xl px-[50px]">
            <div className="w-[111px] h-[111px] overflow-hidden rounded-full outline-3 outline-[#5484FF]">
              <img
                className="object-cover w-full h-full"
                src={dataUser.image || "/logo/logo-velonexa.png"}
                alt="profile preview"
              />
            </div>

            <button
              onClick={handleIsOpen}
              disabled={isUpdating}
              className="px-[16px] py-[11px] text-[#5484FF] outline-1 outline-[#A7C0FF] bg-[#EFF4FF] rounded-xl cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
              Change Image
            </button>
          </div>

          <form
            onSubmit={handleEdit}
            className="w-full px-[41px] py-[37px] bg-[#F8F8F8] outline-1 outline-[#EFEFEF] rounded-4xl">
            <div className="flex flex-col gap-[33px]">
              <div>
                <h1 className="text-[19px] font-medium">Profile</h1>
                <p className="text-[15px] text-[#999999]">
                  Update your account settings
                </p>
              </div>

              <div className="flex flex-col gap-[16px]">
                <input
                  onChange={handleChange}
                  name="bio"
                  value={dataUser.bio}
                  type="text"
                  placeholder="Bio"
                  disabled={isUpdating}
                  className="placeholder:text-[#BDBDBD] bg-[#F5F5F5] outline outline-[#F0F0F0] h-[52px] px-[20px] rounded-xl disabled:opacity-60"
                />
                <input
                  onChange={handleChange}
                  name="display_name"
                  value={dataUser.display_name}
                  type="text"
                  placeholder="Name"
                  disabled={isUpdating}
                  className="placeholder:text-[#BDBDBD] bg-[#F5F5F5] outline outline-[#F0F0F0] h-[52px] px-[20px] rounded-xl disabled:opacity-60"
                />
                <input
                  onChange={handleChange}
                  name="username"
                  value={dataUser.username}
                  type="text"
                  placeholder="Username"
                  disabled={isUpdating}
                  className="placeholder:text-[#BDBDBD] bg-[#F5F5F5] outline outline-[#F0F0F0] h-[52px] px-[20px] rounded-xl disabled:opacity-60"
                />
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                type="submit"
                disabled={isUpdating}
                className="bg-[#EFF4FF] outline outline-[#3971FF] text-[#3971FF] w-[156px] h-[43px] rounded-xl cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center">
                {isUpdating ? <SyncLoader size={8} margin={1} color="#3971FF" speedMultiplier={0.6} /> : "Update"}
              </button>
            </div>
          </form>
        </div>

        {isOpen && (
          <div className="flex justify-center items-center bg-black/20 backdrop-blur-xs fixed inset-0">
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                exit={{ opacity: 1, scale: 1 }}
                className="p-6 bg-white ease-in-out flex flex-col gap-7 justify-between rounded-4xl z-10">
                {!file ? (
                  <>
                    <input
                      className="hidden"
                      type="file"
                      name=""
                      id="file-upload"
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        if (e.target.files && e.target.files[0]) {
                          setFile(e.target.files?.[0]);
                        }
                      }}
                    />
                    <label
                      htmlFor="file-upload"
                      className="outline-2 w-[400px] h-[350px] outline-[#3971FF] flex justify-center items-center rounded-3xl outline-dashed cursor-pointer">
                      upload file here
                    </label>
                  </>
                ) : (
                  <div className="w-[400px] h-[350px] overflow-hidden rounded-3xl">
                    <img
                      className="w-full h-full object-cover"
                      src={URL.createObjectURL(file)}
                      alt=""
                    />
                  </div>
                )}
                <div className="flex flex-row-reverse gap-2 justify-between">
                  {isLoading ? (
                    <button className=" bg-[#3971FF] text-white outline-1 py-3 w-[85%] rounded-2xl">
                      <SyncLoader
                        size={8}
                        margin={1}
                        color="#fff"
                        speedMultiplier={0.5}
                      />
                    </button>
                  ) : (
                    <button
                      onClick={handleUploadPhoto}
                      className="cursor-pointer bg-[#3971FF] text-white outline-1 py-3 w-[85%] rounded-2xl">
                      upload image
                    </button>
                  )}

                  <button
                    onClick={handleIsOpen}
                    className="cursor-pointer bg-red-400 text-red-900  p-2 w-[15%] rounded-2xl">
                    x
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </SettingsLayout>
    </>
  );
};

export default Profile;
