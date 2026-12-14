import Button from "../elements/Button";

function Main(){

    return(
        <section className="flex min-h-[76vh] md:min-h-[84vh] flex-col justify-center items-start gap-6 scroll-mt-24" id="main">

            {/* Contenido — z-10 para estar encima del mesh */}
            <div className="relative z-10" data-aos="fade-up" data-aos-delay="40" data-aos-duration="800">
                <h1 className="relative z-10 flex flex-col md:flex-row items-start gap-6 text-7xl font-extralight text-[var(--primary)]">
                    <span>DATO</span>{" "}<span className="text-[var(--secondary)]">TOVAR</span>
                </h1>
            </div>

            <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" data-aos="fade-right" data-aos-delay="120" data-aos-duration="700" />

            <p className="relative z-10 text-lg text-[var(--white)] max-w-md uppercase tracking-wide font-thin" data-aos="fade-left" data-aos-delay="180" data-aos-duration="900">
                Artista independiente, rapero y productor musical de Guadalajara. Más de una década de hip-hop, cultura y creatividad. Creador de contenido y apasionado por la tecnología y el arte digital.
            </p>

            <div className="relative z-10 flex flex-wrap items-center gap-3" data-aos="fade-up" data-aos-delay="220" data-aos-duration="800">
                <Button variant="primary" size="lg" href="/projects">
                    Ver proyectos
                </Button>
                <Button variant="outline" size="lg" href="/dossier">
                    Dossier / Contrataciones
                </Button>
            </div>

        </section>
    )
}

export default Main;