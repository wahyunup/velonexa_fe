import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

const ConfirmationModal = ({
  handleFalse,
  handleTrue,
  heading,
  subheading,
  lableTrue,
  isLoading = false,
}: {
  handleFalse: () => void;
  handleTrue: () => void;
  heading: string;
  subheading: string;
  lableTrue: ReactNode;
  isLoading?: boolean;
}) => {
  return (
    <>
      <div className="bg-black/60 backdrop-blur-sm fixed inset-0 flex justify-center items-center z-10">
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white px-8 py-10 flex items-center gap-4 flex-col rounded-3xl w-sm">
            <h1 className="font-semibold text-2xl">{heading}</h1>
            <p className="text-center text-sm text-gray-600">{subheading}</p>
            <div className="flex gap-2 w-full mt-3">
              <button
                type="button"
                onClick={handleFalse}
                disabled={isLoading}
                className="cursor-pointer bg-white border hover:bg-[#ffeeee] border-gray-500 hover:border-[#E55757] hover:text-[#E55757] text-black font-medium w-full h-12 rounded-2xl text-sm disabled:cursor-not-allowed disabled:opacity-50">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleTrue}
                disabled={isLoading}
                aria-busy={isLoading}
                className="cursor-pointer hover:bg-[#c54c4c] bg-[#E55757] text-white font-medium w-full h-12 rounded-2xl text-sm disabled:cursor-not-allowed disabled:opacity-60">
                {lableTrue}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
};

export default ConfirmationModal;
