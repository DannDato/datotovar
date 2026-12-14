import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import CleanLayout from "../layout/CleanLayout";

const featuredProjects = [
    {
        id: "Youtube",
        title: "Youtube",
        status: "En curso",
        category: "Plataforma",
        image: "/img/youtube.jpg",
        description:
            "Como creador de contenido, en YouTube comparto mi experiencia con la tecnología, reviews de hardware, tutoriales de producción musical y arte digital. Es un espacio para experimentar, enseñar y conectar con una comunidad creativa. Conocimiento que no se comparte, se pierde.",
        link: "https://www.youtube.com/@datotovar",
    },
    {
        id: "Streaming",
        title: "Twitch",
        status: "En curso",
        category: "Streaming",
        image: "/img/twitch.webp",
        description:
            "Como DannDato llevo mi creatividad al directo con streams de variedad: videojuegos, sesiones de producción musical, tecnología, cultura pop y conversaciones con la comunidad. Consulta mi canal de Twitch para conocer las próximas transmisiones.",
        link: "https://www.twitch.tv/danndato",
    },
    {
        id: "Music",
        title: "Música",
        status: "Discografía",
        category: "Hip-hop",
        image: "/img/profile-web.webp",
        description:
            "Mi música nace de la experiencia, la crítica social y la reflexión. Combino boom bap, lo-fi y sonidos contemporáneos. Escucha mi discografía en Spotify y descubre mi trabajo como rapero y productor independiente. Actualmente mi prioridad es crear y disfrutar la música.",
        link: "https://open.spotify.com/intl-es/artist/5TMlDvCbDsvQYkvU1uMCF9",
    },
    {
        id: "Datech",
        title: "Datech",
        status: "En curso",
        category: "Tecnología",
        image: "/img/datechSquare.png",
        description:
            "Actualmente estoy trabajando en distintos proyectos dentro de mi empresa Datech, en la cual nos dedicamos a desarrollar soluciones tecnologicas para todo tipo de proyectos, desde lo creativo hasta lo empresarial. En Datech contamos con el mejor equipo de profesionales en desarrollo web, software a medida, diseño gráfico, producción audiovisual y marketing digital, lo que nos permite ofrecer un servicio integral y de alta calidad a nuestros clientes. Si tienes una idea o proyecto en mente, no dudes en contactarnos para llevarlo a la realidad.",
        link: "https://datech.dannprod.com",
    },
    {
        id: "TDT",
        title: "Tierra de Todos",
        status: "En desarrollo",
        category: "Gaming",
        image: "/img/tdt.png",
        description:
            "Tierra de todos es un proyecto que muchos ya conocen, un servidor de Minecraft que fundé hace algunos años y que actualmente se encuentra en desarrollo para su lanzamiento de la edición 3. Este proyecto mi comunidad de jugadores, donde buscamos crear un espacio inclusivo, divertido y lleno de aventuras para todos los que saben disfrutar del juego. Estamos trabajando en nuevas características, eventos y contenido exclusivo para ofrecer una experiencia única a nuestros jugadores. Si eres fan de Minecraft y quieres formar parte de esta comunidad, ¡mantente atento a nuestras redes sociales para más información sobre el relanzamiento!",
        link: "https://tdt.dannprod.com",
    },
];

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setSelectedProject(null);
            }
        };

        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, []);

    useEffect(() => {
        const originalOverflow = document.body.style.overflow;

        if (selectedProject) {
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.body.style.overflow = originalOverflow;
        };
    }, [selectedProject]);

    return (
        <CleanLayout>
            <div className="absolute top-0 left-0 w-full h-full bg-[var(--primary)] opacity-10 -z-10 pointer-events-none" />

            <div className="flex flex-col items-start gap-6 py-10 relative z-10">
                <p className="relative text-sm font-thin text-[var(--white)] tracking-widest uppercase mb-[-20px]" data-aos="fade-up" data-aos-delay="100" data-aos-duration="1800">
                    A veces ni yo se cuantos proyectos tengo, pero aquí te dejo algunos...
                </p>

                <h1 className="relative z-10 text-5xl md:text-7xl font-extralight text-[var(--primary)]" data-aos="fade-up" data-aos-delay="220" data-aos-duration="1800">
                    Mis proyectos...
                </h1>

                <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" data-aos="fade-right" data-aos-delay="320" data-aos-duration="1800" />

                <p className="max-w-3xl text-sm md:text-base font-thin tracking-wide text-[var(--white)]/75" data-aos="fade-up" data-aos-delay="420" data-aos-duration="1800">
                    Estos son todos mis proyectos actuales y pasados, desde mis streams, mi canal de youtube, mi música y mis proyectos tecnológicos. Si quieres saber mas sobre alguno de ellos, haz click en el proyecto para ver mas detalles.
                </p>

                <section className="w-full pt-4" aria-label="Grid de proyectos">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4 [grid-auto-flow:dense]">
                        {featuredProjects.map((project) => (
                            <button
                                key={project.id}
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="group relative aspect-square w-full overflow-hidden rounded-none border border-[color:rgba(220,196,140,0.32)] bg-[var(--background)] text-left"
                            >
                                <img
                                    src={project.image}
                                    alt={`${project.title} — proyecto de Dato Tovar`}
                                    loading="lazy" decoding="async"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.72),rgba(0,0,0,0.28))]" />

                                <div className="relative z-10 flex h-full flex-col justify-between p-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center border border-[color:rgba(220,196,140,0.55)] bg-[color:rgba(220,196,140,0.12)] px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-[var(--primary)]">
                                            {project.category}
                                        </span>
                                        <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--white)]/75">
                                            {project.status}
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-base md:text-lg font-bold uppercase tracking-tight text-[var(--white)] leading-tight">
                                            {project.title}
                                        </h3>
                                        <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[var(--primary)]/90">
                                            Ver detalle
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Las descripciones y enlaces son accesibles también sin abrir los modales. */}
                <section className="w-full border-t border-[var(--primary)]/30 pt-5" aria-labelledby="project-directory-title">
                    <h2 id="project-directory-title" className="text-xl font-light text-[var(--primary)] mb-3">Conoce mis proyectos y plataformas</h2>
                    {featuredProjects.map(project => (
                        <details key={project.id} className="border-b border-[var(--primary)]/20 py-3">
                            <summary className="cursor-pointer text-sm font-medium text-[var(--white)]">{project.title} · {project.category}</summary>
                            <p className="mt-3 text-sm text-[var(--white)]/80 leading-relaxed">{project.description}</p>
                            <a className="inline-block mt-2 text-sm underline text-[var(--primary)]" href={project.link} target="_blank" rel="noreferrer">Visitar {project.title} ↗</a>
                        </details>
                    ))}
                </section>
            </div>

            {selectedProject &&
                createPortal(
                    <div
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-4"
                        role="button"
                        tabIndex={0}
                        data-aos="fade"
                        data-aos-duration="350"
                        onClick={() => setSelectedProject(null)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                                setSelectedProject(null);
                            }
                        }}
                    >
                        <div
                            className="relative flex h-[88vh] w-full max-w-3xl flex-col overflow-hidden border border-[color:rgba(220,196,140,0.35)] bg-[var(--background)] md:h-[82vh]"
                            data-aos="zoom-in-up"
                            data-aos-duration="500"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                aria-label="Cerrar modal"
                                className="absolute right-3 top-3 z-20 inline-flex items-center border border-[color:rgba(220,196,140,0.45)] bg-[color:rgba(23,23,23,0.75)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--primary)] backdrop-blur-sm"
                                onClick={() => setSelectedProject(null)}
                            >
                                Cerrar
                            </button>

                            <div className="relative h-48 w-full shrink-0 overflow-hidden md:h-64">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    className="h-full w-full object-cover"
                                />
                                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.7),transparent_55%)]" />
                            </div>

                            <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain p-5 md:p-7">
                                <div className="mb-4 flex flex-wrap items-center gap-2">
                                    <span className="inline-flex items-center border border-[color:rgba(220,196,140,0.5)] bg-[color:rgba(220,196,140,0.08)] px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--primary)]">
                                        {selectedProject.category}
                                    </span>
                                    <span className="inline-flex items-center border border-[color:rgba(255,255,255,0.25)] px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--white)]/80">
                                        {selectedProject.status}
                                    </span>
                                </div>

                                <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-[var(--primary)]">
                                    {selectedProject.title}
                                </h3>

                                <p className="mt-4 text-sm md:text-base leading-relaxed text-[var(--white)]/85">
                                    {selectedProject.description}
                                </p>

                                <div className="mt-6 flex flex-wrap items-center gap-3 pb-2">
                                    {selectedProject.link && (
                                        <a
                                            href={selectedProject.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center border border-[var(--primary)] bg-[var(--primary)] px-4 py-2 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--background)] transition-opacity hover:opacity-90"
                                        >
                                            Ir al proyecto
                                        </a>
                                    )}

                                </div>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}
        </CleanLayout>
    );
}

export default Projects;