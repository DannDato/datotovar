import Dato from "../assets/img/about-img.webp";

import CleanLayout from "../layout/CleanLayout";
import Footer from "../components/Footer";

function Biography() {
    return (
        <CleanLayout>
            {/* Color de fondo para resaltar el contenido */}
            <div className="absolute top-0 left-0 w-full h-full bg-[var(--primary)] opacity-3 -z-10 pointer-events-none" />
            {/* Contenido */}
            <div className="flex flex-col items-start gap-6 py-10 relative z-10">
                <h4 className="relative text-sm font-thin text-[var(--white)] tracking-widest uppercase mb-[-20px]" data-aos="fade-up" data-aos-delay="100">
                    ¿Quieres saber mas sobre mi historia?
                </h4>
                <h1 className="relative z-10 text-5xl md:text-7xl font-extralight text-[var(--primary)]" data-aos="fade-up" data-aos-delay="200">
                    DATO_TOVAR...
                </h1>
                <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    <div className="right">
                        <p className="relative z-10 text-lg text-[var(--white)] tracking-wide font-thin text-justify" data-aos="fade-up" data-aos-delay="400">
                            Dato Tovar, Artista con una trayectoria de mas de 10 años de experiencia en la industria musical del
                            genero urbano Hip Hop, con muchas presentaciones en vivo dentro y fuera de la republica mexicana colaborando
                            en escenario con artistas internacionalmente reconocidos como
                            <strong className="getUp">
                                Ambkor, She, Gera Mx, Charles Ans, Nach, Nathy peluso.
                            </strong>
                            Ademas de diferentes presentaciones en eventos culturales en pro de la diversidad y reconstrucción
                            del tejido social por parte de la secretaría de cultura de Jalisco.
                            <br /><br />
                            Originario de Guadalajara, Jalisco, ha dedicado su vida a la música como un vehículo
                            de expresión, evolución y conexión cultural. Su estilo está definido por el hip hop
                            clásico con elementos de la música electrónica, creando su propia identidad sonora.
                            <br /><br />

                            Desde sus inicios, Dato Tovar ha formado parte activa del crecimiento del hip hop en México,
                            al punto de que su nombre es sinónimo de autenticidad y compromiso con la cultura urbana, lo cual
                            lo ha llevado a presentarse en eventos masivos y festivales emblemáticos
                            como
                            <strong className="getUp">
                                GDL Joven, Festival 212, C3 Stage y rooftop, Vinil Fest, Slam Poetry Nacional,
                            </strong>
                            frente a audiencias de más de cinco mil personas.
                            <br /><br />
                            En 2013 fundó su primer estudio DD Records, que más adelante evolucionó hasta convertirse en DannProd,
                            un espacio creativo dedicado a la producción musical y audiovisual profesional.
                            Desde ahí ha colaborado con talentos emergentes y consagrados de la escena,
                            incluyendo proyectos junto a ZkhPro — el estudio de rap tapatío que vio nacer a grandes exponentes como Ckan—,
                            además de producir y trabajar con artistas como Namwey y Coil Zinnalias.
                            <br /><br />
                            Sin embargo... <br />
                            Su compromiso con la cultura va más allá del escenario.
                        </p>
                    </div>

                    <div className="left w-full h-auto flex justify-center items-center" data-aos="fade-up" data-aos-delay="400">
                        <img
                            src={Dato}
                            alt="Dato Tovar"
                            className="w-full h-auto object-cover"
                            data-aos="fade-up"
                            data-aos-delay="600"
                        />
                    </div>
                </div>
                <div>
                    <p className="text-lg text-[var(--white)] tracking-wide font-thin text-justify" >
                        <br /><br />
                        Dato Tovar ha sido <strong>tallerista</strong> y formador en <strong>programas sociales y culturales</strong>,
                        impartiendo clases de rap y DJ a niños y adolescentes en colaboración con la Secretaría de Cultura de Jalisco,
                        Universidad ITESO, Universidad de Guadalajara, el DIF México, Policía de Guadalajara, y Colmenas de Zapopan,
                        fomentando la creatividad como herramienta de transformación para la recuperación social.

                        <br /><br />
                        También ha representado a México a nivel internacional,
                        participando como <strong>invitado especial</strong> en el
                        <strong className="getUp">
                            Simposio Internacional de Hip Hop en La Habana, Cuba,
                        </strong>
                        fortaleciendo los lazos artísticos entre países latinoamericanos.
                        <br /><br />
                        Hoy, Dato Tovar expande su arte al mundo digital a través del <strong>streaming</strong> en
                        <strong className="getUp">Twitch y Kick, </strong>
                        donde fusiona su faceta musical con contenido dinámico e interactivo.
                        Su comunidad online refleja la misma energía y compromiso que ha mantenido en su carrera musical:
                        cercanía, talento y evolución constante.

                        Dato Tovar no solo es un nombre dentro del hip hop, sino una marca creativa en movimiento,
                        un artista que transforma momento, palabra y conexión en una experiencia que trasciende el escenario.
                    </p>
                </div>
            </div>
            
        </CleanLayout>
    );
}

export default Biography;