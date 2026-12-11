import type { ReactNode } from "react";

interface UserDetailEmptyStateProps {
  icon: ReactNode;
  title: string;
  description: ReactNode;
}

const UserDetailEmptyState = ({
  icon,
  title,
  description,
}: UserDetailEmptyStateProps) => {
  return (
    <div className="col-span-3 flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-[#E4ECFC] bg-white px-6 py-10 text-center">
      <div className="mb-1 grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-[#3971FF]">
        {icon}
      </div>
      <h2 className="text-lg font-semibold text-[#101828]">{title}</h2>
      <p className="mt-1 max-w-md text-sm leading-6 text-[#667085]">
        {description}
      </p>
    </div>
  );
};

export default UserDetailEmptyState;
