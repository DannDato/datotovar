
import NavBar from "../components/NavBar";
import SideBar from "../components/Sidebar";


function MainLayout({ children }) {
    return (
         <div className="pt-16 md:pl-[72px]">
            <SideBar/>
            <NavBar/>
            {children}
        </div>
    );
}
export default MainLayout;