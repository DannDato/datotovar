import { Link } from "react-router-dom";

function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="w-full border-t border-[var(--primary)]/30 bg-[var(--background)]/90 backdrop-blur-sm -mt-5 mx-auto">
            {/* <Mesh/> */}
            <div className="mx-auto w-full px-6 md:px-10 md:py-10 z-10 relative">
                <div className="flex flex-col gap-8 md:justify-between ">
                    <div className="flex flex-row justify-between items-center gap-4 pt-10">
                        <p className="text-[var(--primary)] text-xl tracking-[0.18em] uppercase font-light" >
                            Dato Tovar
                        </p>
                        <p className="text-[var(--white)]/80 text-sm font-thin hidden md:block" >
                            Creativo, productor musical y streamer apasionado por la tecnología y el arte digital
                        </p>
                        <Link
                            to="/"
                            className="text-[var(--primary)] text-xs tracking-[0.22em] uppercase font-thin hover:text-[var(--white)] transition-colors duration-200"
                            
                        >
                            Website
                        </Link>
                    </div>

                    <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    </nav>
                </div>

                <div className="mt-8 pt-5 border-t border-[var(--primary)]/30 text-center " >
                    <p className="text-[var(--white)]/65 text-xs tracking-wide font-thin space-y-10">
                        © {year} Dato Tovar. Todos los derechos reservados. 
                        <br/>
                        <b>
                            Sitio web diseñado y desarrollado por Dato Tovar en <a href="https://datech.dannprod.com" target="_blank" className="underline hover:text-[var(--primary)] transition-colors duration-200">Datech</a>
                        </b>
                    </p>
                    <div></div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
