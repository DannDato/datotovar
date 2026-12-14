import Button from "../elements/Button";

const fixedHomeProjects = [
    {
        id: "home-youtube",
        title: "Youtube",
        status: "En curso",
        category: "Plataforma",
        image: "/img/youtube.jpg",
        link: "https://www.youtube.com/@datotovar",
    },
    {
        id: "home-twitch",
        title: "Twitch",
        status: "En curso",
        category: "Streaming",
        image: "/img/twitch.webp",
        link: "https://www.twitch.tv/danndato",
    },
    {
        id: "home-musica",
        title: "Musica",
        status: "Discografía",
        category: "Hip-hop",
        image: "/img/profile-web.webp",
        link: "https://open.spotify.com/intl-es/artist/5TMlDvCbDsvQYkvU1uMCF9?si=YCacQL-uSsmCdtZ05L2p9g",
    },
];

function Proys(){
    return(
        <section className="flex w-full min-h-[84vh] flex-col justify-center items-end gap-6 py-10 text-right scroll-mt-24" id="proys">

            <h2 className="relative z-10 text-5xl md:text-7xl font-extralight text-[var(--primary)]" data-aos="fade-up" data-aos-delay="200" data-aos-duration="2000">
                Proyectos principales
            </h2>

            <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" data-aos="fade-right" data-aos-delay="300" data-aos-duration="2000" />

            <p className="relative z-10 text-lg text-[var(--white)] tracking-wide font-thin" data-aos="fade-up" data-aos-delay="400" data-aos-duration="2000">
               Streams, Youtube & Música
            </p>

            <div className="relative z-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3" data-aos="fade-up" data-aos-delay="500" data-aos-duration="3000">
                {fixedHomeProjects.map((project) => (
                    <a
                        key={project.id}
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="group relative aspect-square overflow-hidden border border-[color:rgba(220,196,140,0.32)] bg-[var(--background)]"
                        data-aos="fade-up"
                        data-aos-delay="500"
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.72),rgba(0,0,0,0.3))]" />

                        <div className="relative z-10 flex h-full flex-col justify-between p-4 text-left">
                            <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center border border-[color:rgba(220,196,140,0.55)] bg-[color:rgba(220,196,140,0.12)] px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-[var(--primary)]">
                                    {project.category}
                                </span>
                                <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--white)]/80">
                                    {project.status}
                                </span>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold uppercase tracking-tight text-[var(--white)]">
                                    {project.title}
                                </h3>
                                <span className="mt-2 inline-block text-[11px] uppercase tracking-[0.16em] text-[var(--primary)] transition-opacity group-hover:opacity-80">
                                    Ir al proyecto
                                </span>
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            <Button
                href="/projects"
                variant="primary"
                data-aos="fade-up" data-aos-delay="600"
                data-aos-duration="3000"
            >
               Ver todos los proyectos
            </Button>

        </section>
    )
}

export default Proys;