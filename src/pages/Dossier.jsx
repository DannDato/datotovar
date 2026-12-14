import CleanLayout from "../layout/CleanLayout";
import Button from "../elements/Button";
import { Link } from "react-router-dom";
import { FaDownload, FaMicrophone, FaComments, FaGraduationCap, FaWhatsapp, FaEnvelope, FaSpotify, FaYoutube, FaTwitch } from "react-icons/fa";
import { biographyParagraphs } from "../content/biography";
import StagePhoto from "../assets/photos/photo4.webp";
import DjPhoto from "../assets/photos/photo2.webp";
import "./Dossier.css";

const documents = [
    { title: "Dossier artístico 2027", description: "Perfil, trayectoria, experiencia cultural y datos de contratación.", file: "PressKit_DatoTovar_2027.pdf", action: "Descargar Dossier" },
    { title: "Rider técnico 2027", description: "Tres configuraciones de show, plantas de escenario y requerimientos de audio.", file: "Dato_Tovar_Rider_Tecnico.pdf", action: "Descargar Rider técnico" },
];

const services = [
    { id: "rap-en-vivo", icon: FaMicrophone, title: "Rap en vivo", description: "Del circuito underground al escenario: un show con identidad propia, letras que invitan a reflexionar y una trayectoria que conecta con la cultura hip-hop. Disponible en formato solista, con DJ o formato ampliado con dos voces adicionales.", audience: "Festivales · conciertos · eventos públicos y privados" },
    { id: "charlas", icon: FaComments, title: "Charlas y conferencias", description: "Una conversación desde la experiencia real: qué es el hip-hop, sus elementos y su dimensión cultural, el camino de un rapero independiente y el valor de compartir el conocimiento.", audience: "Universidades · foros · centros culturales · encuentros juveniles" },
    { id: "talleres", icon: FaGraduationCap, title: "Talleres formativos", description: "Rap, producción musical y DJ: experiencias prácticas para explorar la escritura, el ritmo, el sonido y la creatividad. Una manera de acercar la cultura a nuevos públicos y facilitar su expresión artística.", audience: "Escuelas · comunidades · instituciones · programas culturales" },
];

const artists = ["Ambkor", "Xenon", "Nathy Peluso", "Gera MX", "Charles Ans", "Danger", "Santa RM", "Anexo Leyruk", "Manotas", "Achepe", "Apache", "Shé", "Nach", "Coil Zinnalias", "Namwey"];
const venues = ["GDL Joven", "Festival 212", "C3 Stage / C3 Rooftop", "Vinil Fest", "Slam Poetry Nacional", "Concha Acústica", "Laboratorio de Arte y Variedades (LARVA)", "Festival Más Hip-Hop Menos Violencia", "Esencia Hip Hop", "URBBA Anniversary’s", "Feria Nacional del Piteado · Zacatecas", "Almas Libres · Colima", "Ciudad de México"];
const institutions = ["Secretaría de Cultura de Jalisco", "Arte sin Paredes", "DIF Guadalajara, Zapopan y Tonalá", "Centros culturales de Guadalajara", "CIAC / Policía de Guadalajara", "Colmenas de Zapopan", "Instituto de la Juventud de Zapopan"];

function SectionHeading({ title, children }) {
    return <header className="dossier-heading"><h2>{title}</h2>{children && <p>{children}</p>}</header>;
}

function Dossier() {
    return (
        <CleanLayout>
            <article className="dossier relative z-10 mx-auto w-full max-w-7xl" aria-label="Dossier artístico de Dato Tovar">
                <header className="dossier-hero">
                    <div className="dossier-hero-media">
                        <img className="dossier-hero-image" fetchPriority="high" src={`${import.meta.env.BASE_URL}img/dato-dossier-hero.webp`} width={2400} height={806} alt="Dato Tovar, rapero y productor de Guadalajara" />
                    </div>
                    <div className="dossier-hero-content">
                        <span className="dossier-kicker">PRESS KIT 2027 / GUADALAJARA, JALISCO</span>
                        <h1>Dato Tovar.<br /><span>Una vida en la cultura.</span></h1>
                        <p className="dossier-identity">DATO TOVAR / ARTISTA INDEPENDIENTE</p>
                        <p>Rapero, productor y creador de contenido. Más de una década construyendo música, comunidad y experiencias desde la independencia, con presencia dentro y fuera de México.</p>
                        <p className="dossier-availability">Disponible para contrataciones nacionales e internacionales.</p>
                        <div className="dossier-actions">
                            <Button href="https://wa.me/523312493170" target="_blank"><FaWhatsapp aria-hidden="true" /> Contratar</Button>
                            <a className="dossier-outline" href="#dossier-descargas">Material de contratación</a>
                        </div>
                    </div>
                </header>

                <section id="dossier-descargas" className="dossier-downloads" aria-labelledby="downloads-title">
                    <div><h2 id="downloads-title">Material oficial</h2></div>
                    <div className="dossier-grid two">
                        {documents.map(doc => <div className="dossier-download" key={doc.file}>
                            <span className="dossier-kicker">PDF / 2027</span><h3>{doc.title}</h3><p>{doc.description}</p>
                            <Button href={`${import.meta.env.BASE_URL}docs/${doc.file}`} download={doc.file}><FaDownload aria-hidden="true" />{doc.action}</Button>
                        </div>)}
                    </div>
                </section>

                <section id="contrataciones" className="dossier-section dossier-light">
                    <SectionHeading title="Lleva el hip-hop a tu evento">Tres formas de conectar con tu público, desde el escenario hasta el aula.</SectionHeading>
                    <div className="dossier-grid three">
                        {services.map(service => { const Icon = service.icon; return <div className="dossier-service" id={service.id} key={service.id}><div className="dossier-service-top"><Icon aria-hidden="true" /></div><h3>{service.title}</h3><p>{service.description}</p><span className="dossier-audience">{service.audience}</span></div>; })}
                    </div>
                </section>

                <section className="dossier-section">
                    <SectionHeading title="Desde San Andrés">Guadalajara es mi cuna, mi alma, mi lugar.</SectionHeading>
                    <div className="dossier-bio">
                        <p className="dossier-bio-intro">{biographyParagraphs[0]}</p>
                        <details className="dossier-bio-details">
                            <summary>
                                <span className="dossier-bio-preview">{biographyParagraphs[1]}</span>
                                <span className="dossier-bio-toggle">
                                    <span className="dossier-bio-more">Leer más de mi biografía</span>
                                    <span className="dossier-bio-less">Leer menos</span>
                                    <span className="dossier-bio-chevron" aria-hidden="true" />
                                </span>
                            </summary>
                            <div className="dossier-bio-full">
                                {biographyParagraphs.slice(2).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                            </div>
                        </details>
                    </div>
                    <div className="dossier-grid four dossier-timeline">{[["Aprendizaje","Grafiti, DJing, escritura y rap"],["Conexión","Estudios, colegas y comunidad"],["Representación","Formación y escenarios"],["Libertad creativa","Crear y disfrutar"]].map(([title,text])=><div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
                    <Link className="dossier-text-link" to="/biography">Conoce mi historia completa →</Link>
                </section>

                <section className="dossier-section dossier-light">
                    <SectionHeading title="Cultura que se comparte">La música también se construye fuera del escenario.</SectionHeading>
                    <div className="dossier-grid two dossier-stats">{[["10,000+","Personas alcanzadas"],["6","Años de labor cultural"]].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
                    <p className="dossier-note">Alcance directo e indirecto y cifras estimadas por el artista.</p>
                    <p>Durante seis años, Dato Tovar impulsó talleres lúdicos, formación artística, difusión, gestión cultural y organización de eventos. Su trabajo incluyó actividades en Guadalajara, Tonalá, Tlaquepaque y Zapopan, así como en otros municipios de Jalisco. Esta labor le ha valido diversos reconocimientos y ha contribuido a su proyección nacional e internacional.</p>
                    <h3 className="dossier-subheading">Experiencia institucional y comunitaria</h3>
                    <ul className="dossier-grid two dossier-list">{institutions.map(item=><li key={item}>{item}</li>)}</ul>
                    <blockquote>“Conocimiento que no se comparte, se pierde.”<cite>Dato Tovar</cite></blockquote>
                </section>

                <section className="dossier-section">
                    <SectionHeading title="De Jalisco al escenario">Una trayectoria de presentaciones y encuentros culturales dentro y fuera de México.</SectionHeading>
                    <div className="dossier-stage">
                        <div><ul className="dossier-grid two dossier-list">{venues.map(item=><li key={item}>{item}</li>)}</ul><div className="dossier-cuba"><strong>2018</strong><div><h3>La Habana, Cuba</h3><p>Invitado al Simposio Internacional de Hip Hop, un momento clave en mi proyección internacional.</p></div></div></div>
                        <img loading="lazy" src={StagePhoto} width={1080} height={1080} decoding="async" alt="Dato Tovar durante una presentación en vivo" />
                    </div>
                </section>

                <section className="dossier-section dossier-light">
                    <SectionHeading title="Crear, producir, conectar">Un recorrido musical construido desde el oficio, la curiosidad y el trabajo independiente.</SectionHeading>
                    <div className="dossier-studio"><img loading="lazy" src={DjPhoto} width={1080} height={1080} decoding="async" alt="Dato Tovar frente a su equipo de DJ" /><div><h3>DannProd</h3><p>Mi estudio y espacio de creación musical. Como productor busco que cada sonido tenga una intención: reforzar el mensaje y contar una historia.</p></div></div>
                    <a className="dossier-dark-link" href="https://open.spotify.com/intl-es/artist/5TMlDvCbDsvQYkvU1uMCF9" target="_blank" rel="noreferrer"><FaSpotify aria-hidden="true"/> Escuchar en Spotify ↗</a>
                    <h3 className="dossier-subheading">Conexiones artísticas</h3><p>Artistas con quienes he compartido estudio y/o escenario a lo largo de mi trayectoria:</p>
                    <ul className="dossier-grid three dossier-list dossier-artists">{artists.map(artist=><li key={artist}>{artist}</li>)}</ul>
                </section>

                <section className="dossier-section">
                    <SectionHeading title="La creatividad no tiene un solo formato">De la música a las comunidades digitales.</SectionHeading>
                    <p>Como Dato Tovar y DannDato, llevo esa misma inquietud creativa a YouTube y al streaming. Comparto conocimientos sobre tecnología, hardware, producción musical y arte digital; en directo exploro videojuegos, sesiones creativas y conversaciones con mi comunidad. Mi etapa como creador de contenido es una extensión natural de mi historia: aprender, experimentar y compartir.</p>
                    <div className="dossier-grid two dossier-platforms">
                        <a href="https://www.youtube.com/@datotovar" target="_blank" rel="noreferrer"><FaYoutube aria-hidden="true"/><div><h3>YouTube</h3><p>Tecnología, tutoriales y proyectos creativos.</p></div><span aria-hidden="true">↗</span></a>
                        <a href="https://www.twitch.tv/danndato" target="_blank" rel="noreferrer"><FaTwitch aria-hidden="true"/><div><h3>Twitch</h3><p>Streaming de variedad y comunidad.</p></div><span aria-hidden="true">↗</span></a>
                    </div>
                    <p>También he explorado el streaming en Kick y proyectos tecnológicos y de gaming, conectando mi interés por la creación de contenido con la música y la tecnología.</p>
                    <Link className="dossier-text-link" to="/projects">Explorar todos mis proyectos →</Link>
                </section>

                <section className="dossier-section dossier-booking" id="booking">
                    <SectionHeading title="Hagamos que suceda.">Rap en vivo, charlas y talleres. Disponible para eventos en México y en el extranjero.</SectionHeading>
                    <p>Cuéntame qué estás organizando, en qué ciudad y para qué público. Coordinemos el formato que mejor se adapte a tu evento.</p>
                    <h3 className="dossier-subheading">Preguntas frecuentes para contratación</h3>
                    <dl className="dossier-faq">
                        <div><dt>¿Dónde puedo contratar a Dato Tovar?</dt><dd>Desde Guadalajara, Jalisco, estoy disponible para eventos nacionales e internacionales. Escríbeme por correo o WhatsApp con la fecha, ciudad y tipo de evento.</dd></div>
                        <div><dt>¿Qué formatos de show están disponibles?</dt><dd>Rapero solista con pistas estéreo, rapero con DJ y formato ampliado con DJ y dos voces adicionales. Consulta el <a href={`${import.meta.env.BASE_URL}docs/Dato_Tovar_Rider_Tecnico.pdf`}>rider técnico 2027</a> para conocer las plantas de escenario y el equipo necesario.</dd></div>
                        <div><dt>¿Qué talleres y charlas imparte Dato Tovar?</dt><dd>Talleres de rap, producción musical y DJ, así como charlas sobre la cultura hip-hop, sus elementos, mi trayectoria como rapero y la independencia artística.</dd></div>
                        <div><dt>¿Dónde puedo escuchar su música?</dt><dd>En <a href="https://open.spotify.com/artist/5TMlDvCbDsvQYkvU1uMCF9" target="_blank" rel="noreferrer">Spotify</a> y <a href="https://www.youtube.com/@datotovar" target="_blank" rel="noreferrer">YouTube</a>. Encuentra mi discografía y mis lanzamientos en estas plataformas.</dd></div>
                    </dl>
                    <div className="dossier-actions"><Button href="https://wa.me/523312493170" target="_blank"><FaWhatsapp aria-hidden="true"/> +52 33 1249 3170</Button><Button variant="outline" href="mailto:contacto@dannprod.com"><FaEnvelope aria-hidden="true"/> contacto@dannprod.com</Button></div>
                    <Link className="dossier-text-link" to="/contact">Más opciones de contacto →</Link>
                </section>
            </article>
        </CleanLayout>
    );
}

export default Dossier;
