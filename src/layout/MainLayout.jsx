
import NavBar from "../components/NavBar";
import Avatar from "../assets/img/banner.webp";
import SideBar from "../components/Sidebar";


function MainLayout({ children }) {
    return (
         <div style={{ paddingLeft: "72px" }}>
            <SideBar avatarSrc={Avatar} />
            <NavBar />
            {children}
        </div>
    );
}
export default MainLayout;