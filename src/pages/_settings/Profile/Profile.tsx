import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import SettingsLayout from "../../layout/SettingsLayout";
import {
  editUser,
  getUserDetail,
  uploadPhotoUser,
} from "../../../services/userApi";
import { toast } from "react-toastify";
import { AnimatePresence, motion } from "framer-motion";
import { SyncLoader } from "react-spinners";
import { isAxiosError } from "axios";
import {
  IoCameraOutline,
  IoCloseOutline,
  IoCloudUploadOutline,
} from "react-icons/io5";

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
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isProfileLoading, setIsProfileLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const uploadButtonRef = useRef<HTMLButtonElement>(null);
  const photoDialogRef = useRef<HTMLElement>(null);

  const openUpload = () => setIsOpen(true);
  const closeUpload = useCallback(() => {
    setIsOpen(false);
    setFile(null);
  }, []);

  const handleUploadPhoto = async () => {
    if (!file) {
      toast.warning("Please select a photo first");
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.warning("Choose an image file to continue");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setIsLoading(true);
      const res = await uploadPhotoUser(formData);
      setDataUser((prev) => ({ ...prev, image: res.image }));
      closeUpload();
      toast.success("Upload success");
    } catch (error: unknown) {
      const message = isAxiosError<{ msg?: string }>(error)
        ? error.response?.data?.msg
        : undefined;
      toast.error(message ?? "Upload failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  useEffect(() => {
    if (!isOpen) return;

    const dialog = photoDialogRef.current;
    if (!dialog) return;
    const uploadButton = uploadButtonRef.current;

    const getFocusableElements = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );

    getFocusableElements()[0]?.focus();

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeUpload();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (!firstElement || !lastElement) return;

      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? lastElement : firstElement).focus();
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleDialogKeyDown);
    return () => {
      document.removeEventListener("keydown", handleDialogKeyDown);
      uploadButton?.focus();
    };
  }, [isOpen, closeUpload]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getUserDetail();
        if (!res?.user) {
          toast.error("Failed to load profile");
          return;
        }

        setDataUser({
          bio: res.user.bio?.bio ?? "",
          display_name: res.user.display_name ?? "",
          username: res.user.username ?? "",
          image: res.user.image ?? "",
        });
      } catch (error: unknown) {
        console.error(
          error instanceof Error ? error.message : "Failed to load profile"
        );
        toast.error("Failed to load profile");
      } finally {
        setIsProfileLoading(false);
      }
    };
    void fetchUser();
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setDataUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!dataUser.username.trim() || !dataUser.display_name.trim()) {
      toast.warning("Username and name are required");
      return;
    }

    try {
      setIsUpdating(true);
      const res = await editUser(dataUser);
      toast.success(res.msg || "Profile updated successfully");
    } catch (error: unknown) {
      const message = isAxiosError<{ msg?: string }>(error)
        ? error.response?.data?.msg
        : undefined;
      toast.warning(message ?? "Internal server error");
    } finally {
      setIsUpdating(false);
    }
  };

  const completedProfileFields = [
    dataUser.display_name.trim(),
    dataUser.username.trim(),
    dataUser.bio.trim(),
    dataUser.image,
  ].filter(Boolean).length;
  const profileCompletion = Math.round((completedProfileFields / 4) * 100);

  return (
    <SettingsLayout>
      <div className="mx-auto w-full min-w-0 max-w-[1160px] flex-1">
        <header className="flex flex-col justify-between gap-4 border-b border-[#E4ECFC] pb-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#101828] md:text-[28px]">
              Profile
            </h1>
            <p className="mt-1.5 max-w-xl text-sm leading-6 text-[#667085]">
              Update the details other members see when they visit your profile.
            </p>
          </div>
        </header>

        <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(250px,0.8fr)_minmax(0,1.6fr)]">
          <section className="min-w-0 overflow-hidden rounded-2xl border border-[#E4ECFC] bg-white">
            <div className="border-b border-[#E4ECFC] bg-[#F8FAFC] px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#667085]">
                Profile preview
              </p>
            </div>

            <div className="p-5">
              <div className="flex min-w-0 items-center gap-4">
                <img
                  className="h-20 w-20 shrink-0 rounded-full border-2 border-[#DDE7FF] object-cover"
                  src={dataUser.image || "/logo/logo-velonexa.png"}
                  alt={`${dataUser.display_name || "Your"} profile`}
                />
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-[#101828]">
                    {isProfileLoading
                      ? "Loading profile..."
                      : dataUser.display_name || "Your profile"}
                  </p>
                  <p className="mt-1 truncate text-sm text-[#667085]">
                    @{dataUser.username || "username"}
                  </p>
                </div>
              </div>

              <p className="mt-5 min-h-12 whitespace-pre-wrap break-words text-sm leading-6 text-[#475569]">
                {dataUser.bio || "Your bio will appear here once you add it."}
              </p>

              <button
                ref={uploadButtonRef}
                type="button"
                onClick={openUpload}
                disabled={isProfileLoading || isUpdating}
                className="mt-5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#D0D5DD] px-4 text-sm font-medium text-[#344054] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] disabled:cursor-not-allowed disabled:opacity-50">
                <IoCameraOutline size={18} aria-hidden="true" />
                Change photo
              </button>

              <div className="mt-6 border-t border-[#E4ECFC] pt-4">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[#344054]">
                    Profile completeness
                  </p>
                  <p className="shrink-0 text-xs text-[#667085]">
                    {completedProfileFields} of 4
                  </p>
                </div>
                <div
                  role="progressbar"
                  aria-label="Profile completeness"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={profileCompletion}
                  className="h-1.5 overflow-hidden rounded-full bg-[#E9EEF7]">
                  <div
                    className="h-full rounded-full bg-[#3971FF] transition-[width]"
                    style={{ width: `${profileCompletion}%` }}
                  />
                </div>
              </div>
            </div>
          </section>

          <form
            onSubmit={handleEdit}
            aria-busy={isUpdating}
            className="min-w-0 overflow-hidden rounded-2xl border border-[#E4ECFC] bg-white">
            <div className="border-b border-[#E4ECFC] bg-[#F8FAFC] px-5 py-4 md:px-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3971FF]">
                Your information
              </p>
              <h2 className="mt-1 text-lg font-semibold text-[#101828]">
                Personal details
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                These details help other members recognize you.
              </p>
            </div>

            <div className="grid gap-5 px-5 py-5 md:grid-cols-2 md:gap-x-6 md:px-6 md:py-6">
              <div className="min-w-0">
                <label
                  htmlFor="display_name"
                  className="mb-2 block text-sm font-medium text-[#344054]">
                  Display name
                </label>
                <input
                  id="display_name"
                  onChange={handleChange}
                  name="display_name"
                  value={dataUser.display_name}
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  disabled={isProfileLoading || isUpdating}
                  required
                  className="h-11 w-full rounded-xl border border-[#D0D5DD] bg-white px-3.5 text-sm text-[#101828] outline-none transition placeholder:text-[#98A2B3] focus:border-[#3971FF] focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50"
                />
                <p className="mt-1.5 text-xs text-[#667085]">
                  This is the name shown on your profile.
                </p>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="username"
                  className="mb-2 block text-sm font-medium text-[#344054]">
                  Username
                </label>
                <div className="flex h-11 overflow-hidden rounded-xl border border-[#D0D5DD] bg-white transition focus-within:border-[#3971FF] focus-within:ring-2 focus-within:ring-blue-100">
                  <span className="flex items-center border-r border-[#EAECF0] bg-[#F8FAFC] px-3.5 text-sm text-[#667085]">
                    @
                  </span>
                  <input
                    id="username"
                    onChange={handleChange}
                    name="username"
                    value={dataUser.username}
                    type="text"
                    autoComplete="username"
                    placeholder="username"
                    disabled={isProfileLoading || isUpdating}
                    required
                    className="min-w-0 flex-1 px-3.5 text-sm text-[#101828] outline-none placeholder:text-[#98A2B3] disabled:bg-gray-50"
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#667085]">
                  Your username is how people can mention you.
                </p>
              </div>

              <div className="md:col-span-2">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="bio"
                    className="block text-sm font-medium text-[#344054]">
                    Bio
                  </label>
                  <span className="shrink-0 text-xs text-[#667085]">
                    {dataUser.bio.length} characters
                  </span>
                </div>
                <textarea
                  id="bio"
                  onChange={handleChange}
                  name="bio"
                  value={dataUser.bio}
                  rows={4}
                  placeholder="Tell people a little about yourself"
                  disabled={isProfileLoading || isUpdating}
                  className="w-full resize-y rounded-xl border border-[#D0D5DD] bg-white px-3.5 py-3 text-sm leading-6 text-[#101828] outline-none transition placeholder:text-[#98A2B3] focus:border-[#3971FF] focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-[#E4ECFC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
              <p className="text-xs leading-5 text-[#667085]">
                Your profile details are visible to other members.
              </p>
              <button
                type="submit"
                disabled={isProfileLoading || isUpdating}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#3971FF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#245de5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                {isUpdating ? (
                  <SyncLoader size={7} margin={1} color="#fff" speedMultiplier={0.6} />
                ) : (
                  "Save changes"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="profile-photo-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeUpload}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101828]/50 px-4 py-6 backdrop-blur-sm">
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="profile-photo-title"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(event) => event.stopPropagation()}
              ref={photoDialogRef}
              className="w-full max-w-md rounded-2xl border border-[#E4ECFC] bg-white p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="profile-photo-title"
                    className="text-lg font-semibold text-[#101828]">
                    Update profile photo
                  </h2>
                  <p className="mt-1 text-sm text-[#667085]">
                    Choose a clear photo so people can recognize you.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close dialog"
                  onClick={closeUpload}
                  disabled={isLoading}
                  className="grid h-9 w-9 shrink-0 place-items-center text-[#667085] hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] disabled:opacity-50">
                  <IoCloseOutline size={22} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#D0D5DD] bg-[#F8FAFC]">
                {previewUrl ? (
                  <img
                    className="h-full w-full object-contain"
                    src={previewUrl}
                    alt="Selected profile photo preview"
                  />
                ) : (
                  <div className="flex flex-col items-center px-6 text-center">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-[#3971FF]">
                      <IoCloudUploadOutline size={26} aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-[#344054]">
                      Select a photo to preview it here
                    </p>
                    <p className="mt-1 text-xs text-[#98A2B3]">
                      Use a JPG, PNG, or other image file
                    </p>
                  </div>
                )}
              </div>

              <input
                className="sr-only"
                type="file"
                accept="image/*"
                name="profile-photo"
                id="profile-photo-file"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  setFile(event.target.files?.[0] ?? null);
                }}
              />
              <label
                htmlFor="profile-photo-file"
                className="mt-4 flex h-11 cursor-pointer items-center justify-center rounded-xl border border-[#D0D5DD] px-4 text-sm font-medium text-[#344054] transition-colors hover:bg-gray-50 focus-within:ring-2 focus-within:ring-blue-100">
                Choose photo
              </label>

              <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeUpload}
                  disabled={isLoading}
                  className="h-11 rounded-xl border border-[#D0D5DD] px-4 text-sm font-semibold text-[#344054] hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] disabled:opacity-50">
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleUploadPhoto}
                  disabled={!file || isLoading}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[#3971FF] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#245de5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3971FF] disabled:cursor-not-allowed disabled:opacity-50">
                  {isLoading ? (
                    <SyncLoader size={7} margin={1} color="#fff" speedMultiplier={0.6} />
                  ) : (
                    "Upload photo"
                  )}
                </button>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </SettingsLayout>
  );
};

export default Profile;
