import { IoClose } from "react-icons/io5";
import { createFeed } from "../../services/FeedApi";
import { useEffect, useState } from "react";
import { HiOutlinePhoto } from "react-icons/hi2";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { IoLocationOutline } from "react-icons/io5";
import { SyncLoader } from "react-spinners";

const UploadContent = ({
  onclick,
  username,
  profileImage,
  isLoadingProfile,
}: {
  onclick: () => void;
  username: string;
  profileImage: string;
  isLoadingProfile: boolean;
}) => {
  const [form, setForm] = useState({
    address: "",
    description: "",
  });
  const [file, setFile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("description", form.description);
      formData.append("address", form.address);

      if (!form.address || !form.description || !file) {
        toast.error("semuanya harus diisi");
        return setIsLoading(false);
      }

      setIsLoading(true);
      await createFeed(formData);
      location.reload();
    } catch (error) {
      console.log("gagal submit");
    }
  };

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <div className="fixed hidden inset-0 lg:flex justify-center bg-black/20 backdrop-blur-xs items-center z-[100]">
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white flex flex-col gap-5 p-3 w-3xl rounded-2xl">
            <div className="flex justify-between">
              <span className="flex justify-end"></span>
              <span className="text-center text-[20px] mb-2 font-medium text-[#CFCFCF]">
                Create New Post
              </span>
              <span
                onClick={onclick}
                className="flex justify-end cursor-pointer">
                <IoClose color="red" size={30} />
              </span>
            </div>

            <div className="flex gap-[37px]">
              {/* upload gambar */}
              <div className="overflow-hidden rounded-2xl h-[392px] w-[50%] flex justify-center items-center ">
                {!file ? (
                  <input
                    id="file-upload"
                    type="file"
                    name="image"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                ) : (
                  <img
                    className="h-full w-full object-cover"
                    src={URL.createObjectURL(file)}
                    alt=""
                  />
                )}

                {!file && (
                  <label
                    htmlFor="file-upload"
                    className="text-[#D3D3D3] text-sm rounded-2xl border-2 border-[#DCDCDC] border-dashed w-[60%] h-[70%] flex justify-center items-center underline flex-col gap-5 cursor-pointer">
                    <HiOutlinePhoto size={50} color="#D3D3D3" /> upload image
                  </label>
                )}
              </div>

              <div className="flex flex-col gap-[25px] w-[50%]">
                {/* user header scope */}
                {isLoadingProfile ? (
                  <div className="flex items-center gap-5">
                    <div className="w-[42px] h-[42px] rounded-full overflow-hidden">
                      <div className="bg-gray-100 h-full w-full animate-pulse"></div>
                    </div>
                    <span className="text-lg h-3 w-20 bg-gray-100 animate-pulse"></span>
                  </div>
                ) : (
                  <div className="flex items-center gap-5">
                    <div className="w-[42px] h-[42px] rounded-full overflow-hidden">
                      <img
                        className="object-cover w-full h-full"
                        src={profileImage}
                        alt=""
                      />
                    </div>
                    <span className="text-lg">{username}</span>
                  </div>
                )}

                {/* text area scope */}
                <div className="flex items-end flex-col h-full">
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="outline-none w-full resize-none h-full placeholder:text-[16px] text-[16px] placeholder:text-[#ACABAB]"
                    placeholder="Write a caption . . ."
                  />
                  <span className=" text-[#ACABAB]">
                    {form.description.length}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center gap-2">
                <IoLocationOutline size={22} color="#ABABAB" />
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Add Location"
                  className="outline-none placeholder:text-[16px] w-full text-[16px] placeholder:text-[#ABABAB]"
                />
              </div>
              {isLoading ? (
                <button className="bg-[#3971FF] py-[19px] text-white flex justify-center rounded-xl">
                  <SyncLoader
                    size={8}
                    margin={1}
                    color="#fff"
                    speedMultiplier={0.5}
                  />
                </button>
              ) : isLoadingProfile ? (
                <button className="bg-[#6d96ff] py-[12px] text-white rounded-xl ">
                  Upload
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="bg-[#3971FF] py-[12px] text-white rounded-xl cursor-pointer">
                  Upload
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* mobile */}
      <AnimatePresence>
        {/* backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] md:hidden"
          onClick={onclick}
        />

        {/* bottom sheet */}
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.y > 100) {
              onclick();
            }
          }}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-[101] bg-white md:hidden rounded-t-3xl p-4 flex flex-col items-center gap-6">
          {/* drag handle */}
          <div className="w-16 h-2 bg-gray-300 rounded-full" />

          {/* upload area */}
          <div className="w-full h-64 flex justify-center items-center border-2 border-dashed border-gray-300 rounded-xl overflow-hidden">
            {!file ? (
              <input
                id="file-upload"
                type="file"
                name="image"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            ) : (
              <img
                className="h-full w-full object-cover"
                src={URL.createObjectURL(file)}
                alt=""
              />
            )}

            {!file && (
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center gap-2 text-gray-400 cursor-pointer">
                <HiOutlinePhoto size={50} /> Upload image
              </label>
            )}
          </div>

          <div className="flex flex-col gap-[25px] w-[100%]">
            {/* user header scope */}
            {isLoadingProfile ? (
              <div className="flex items-center gap-5">
                <div className="w-[42px] h-[42px] rounded-full overflow-hidden">
                  <div className="bg-gray-100 h-full w-full animate-pulse"></div>
                </div>
                <span className="text-lg h-3 w-20 bg-gray-100 animate-pulse"></span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-[42px] h-[42px] rounded-full overflow-hidden">
                  <img
                    className="object-cover w-full h-full"
                    src={profileImage}
                    alt=""
                  />
                </div>
                <span className="">{username}</span>
              </div>
            )}

            {/* text area scope */}
            <div className="flex items-end flex-col h-full">
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className="outline-none w-full resize-none h-50 placeholder:text-[#ACABAB] "
                placeholder="Write a caption . . ."
              />
              <span className=" text-[#ACABAB]">{form.description.length}</span>
            </div>
          </div>

          <div className="flex flex-col gap-[16px] w-full">
            <div className="flex items-center gap-2">
              <IoLocationOutline size={22} color="#ABABAB" />
              <input
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Add Location"
                className="outline-none w-full placeholder:text-[#ABABAB]"
              />
            </div>
            {isLoading ? (
              <button className="bg-[#3971FF] py-[19px] text-white flex justify-center rounded-xl">
                <SyncLoader
                  size={8}
                  margin={1}
                  color="#fff"
                  speedMultiplier={0.5}
                />
              </button>
            ) : isLoadingProfile ? (
              <button className="bg-[#6d96ff] py-[12px] text-white rounded-xl ">
                Upload
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="bg-[#3971FF] py-[12px] text-white rounded-xl cursor-pointer">
                Upload
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default UploadContent;
