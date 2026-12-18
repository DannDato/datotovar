import NavBar from "../components/NavBar";
import Mesh from "../elements/Mesh";
import Footer from "../components/Footer";

function CleanLayout({ children }) {
  return (
    <div className="h-screen flex flex-col bg-[var(--background)]/80 backdrop-blur-sm">
      <NavBar scrollContainerId="clean-layout-scroll" />
        <main id="clean-layout-scroll" className=" p-3 md:p-10 flex-1 relative overflow-y-auto pt-25 md:pt-30">
            {/* <Mesh /> */}
            {/* <div className="relative w-full p-6 md:p-10 bg-[var(--background)] backdrop-blur-xs border border-[var(--primary)]/30" id="bio">
            </div> */}
              <div className="relative w-full p-6 md:p-10" id="bio">
                {/* <Mesh /> */}
                {children}
              </div>
            <Footer />
        </main>
    </div>
  );
}

export default CleanLayout;