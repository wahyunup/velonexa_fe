import Sidebar from "../../components/partials/Sidebar";
import { ToastContainer } from "react-toastify";

const AppLayout = ({
  children,
  classname,
  hideMobileSidebar = false,
}: {
  children: React.ReactNode;
  classname: string;
  hideMobileSidebar?: boolean;
}) => {
  // bg-[#FCFCFC]
  return (
    <>
    
      <div
        className={`${classname} relative min-h-screen bg-[#FCFCFC] flex flex-col-reverse md:flex-row ${hideMobileSidebar ? "" : "pb-20 md:pb-0"}`}>
       
        {/* sidebar */}
        <Sidebar hideMobile={hideMobileSidebar} />
        {children}
      </div>
      <ToastContainer />
    </>
  );
};

export default AppLayout;
