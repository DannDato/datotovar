import MainLayout from "../layout/MainLayout";
import Mesh from "../elements/Mesh";
import Main from "../components/Main";
import Bio from "../components/Bio";
import Footer from "../components/Footer";

function Home(){
    return(
        <MainLayout>
            <section className="min-h-screen flex flex-col-reverse md:flex-row m-0">

                <div className="w-full md:w-3/6">
                    {/* Vacio para que se vea el fondo */}
                </div >
                <div className="w-full md:w-3/6 relative overflow-hidden bg-[var(--background)]/80 backdrop-blur-md text-white p-8 m-0 border border-[var(--primary)]/30">
                    <Mesh />         
                    <Main />
                    <Bio />
                </div>
            </section>
            <Footer />
        </MainLayout>
    )
}

export default Home;