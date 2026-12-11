import SidebarSetting from "../../components/partials/SidebarSetting";
import AppLayout from "./AppLayout";

const SettingsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <AppLayout classname="">
      <div className="flex w-full flex-col gap-5 px-4 py-6 md:px-6 lg:ml-[25px] lg:mr-[25px] lg:mt-[80px] lg:flex-row lg:justify-between lg:gap-[25px]">
        <SidebarSetting />
        {children}
      </div>
    </AppLayout>
  );
};

export default SettingsLayout;
