import CleanLayout from "../layout/CleanLayout";
import Button from "../elements/Button";
import { Link } from "react-router-dom";
import { FaDownload, FaMicrophone, FaComments, FaGraduationCap, FaWhatsapp, FaEnvelope, FaSpotify, FaYoutube, FaTwitch } from "react-icons/fa";
import { biographyParagraphs } from "../content/biography";
import StagePhoto from "../assets/photos/photo4.webp";
import DjPhoto from "../assets/photos/photo2.webp";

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
    return <header className="mb-6"><h2 className="text-base md:text-lg font-light mb-1">{title}</h2>{children && <p className="text-sm">{children}</p>}</header>;
}

function Dossier() {
    return (
        <CleanLayout>
            <article className="relative z-10 mx-auto w-full max-w-7xl text-[var(--white)] leading-[1.65] flex flex-col gap-y-6 md:gap-y-9" aria-label="Dossier artístico de Dato Tovar">
                <header className="min-h-[29rem] grid grid-cols-[minmax(0,44fr)_minmax(0,56fr)] items-start overflow-hidden border border-[color:rgba(220,196,140,0.33)] bg-[var(--background)]">
                    <div className="relative min-w-0 min-h-[29rem] overflow-hidden">
                        <img 
                            className="absolute inset-0 block w-full h-full object-cover" 
                            style={{ objectPosition: '28% center' }}
                            fetchPriority="high" 
                            src={`${import.meta.env.BASE_URL}img/dato-dossier-hero.webp`} 
                            width={2400} 
                            height={806} 
                            alt="Dato Tovar, rapero y productor de Guadalajara" 
                        />
                        <div 
                            className="absolute inset-0 pointer-events-none hidden lg:block" 
                            style={{ background: 'linear-gradient(90deg, transparent 72%, #171717 100%)' }}
                        />
                        <div 
                            className="absolute inset-0 pointer-events-none lg:hidden" 
                            style={{ background: 'linear-gradient(180deg, transparent 83%, #171717 100%)' }}
                        />
                    </div>
                    <div className="min-w-0 p-5 md:p-10 lg:p-12">
                        <span className="block text-xs font-bold tracking-widest uppercase text-[var(--primary)]">PRESS KIT 2027 / GUADALAJARA, JALISCO</span>
                        <h1 className="text-4xl md:text-5xl lg:text-5xl font-light leading-tight my-3 lg:my-5">
                            Dato Tovar.<br /><span className="text-[var(--primary)]">Una vida en la cultura.</span>
                        </h1>
                        <p className="text-xs font-bold tracking-widest uppercase text-[var(--primary)]">DATO TOVAR / ARTISTA INDEPENDIENTE</p>
                        <p className="text-sm mb-2 text-[var(--white)]/80">Rapero, productor y creador de contenido. Más de una década construyendo música, comunidad y experiencias desde la independencia, con presencia dentro y fuera de México.</p>
                        <p className="text-sm text-[var(--primary)]">Disponible para contrataciones nacionales e internacionales.</p>
                    </div>
                </header>

                

                <section id="contrataciones" className="p-4 md:p-7 lg:p-11 border border-[color:rgba(220,196,140,0.22)] bg-[var(--background)]/90 min-w-0" style={{ background: '#f7f5ef', color: '#20201e' }}>
                    <SectionHeading title="Lleva el hip-hop a tu evento">Tres formas de conectar con tu público, desde el escenario hasta el aula.</SectionHeading>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 min-w-0">
                        {services.map(service => { const Icon = service.icon; return <div className="border border-[#d6d0c4] bg-[#fffdf8] p-5 flex flex-col" id={service.id} key={service.id}>
                            <div className="flex items-center text-[#795f32] mb-4"><Icon aria-hidden="true" /></div>
                            <h3 className="text-sm font-bold text-[#20201e] mb-2">{service.title}</h3>
                            <p className="text-xs text-[#4a4842] mb-auto">{service.description}</p>
                            <span className="text-xs font-bold text-[#795f32] mt-auto pt-2.5 border-t border-[#ded8cc]">{service.audience}</span>
                        </div>; })}
                    </div>
                </section>

                <section className="p-4 md:p-7 lg:p-11 border border-[color:rgba(220,196,140,0.22)] bg-[var(--background)]/90 min-w-0">
                    <SectionHeading title="Desde San Andrés">Guadalajara es mi cuna, mi alma, mi lugar.</SectionHeading>
                    <div className="max-w-2xl pl-3 md:pl-6">
                        <p className="mt-0 text-sm text-[var(--white)]/80">{biographyParagraphs[0]}</p>
                        <p className="text-sm text-[var(--white)]/80 mt-4 mb-6" style={{
                            maxHeight: '3.3em',
                            overflow: 'hidden',
                            WebkitMaskImage: 'linear-gradient(to bottom, #000 24%, transparent 100%)',
                            maskImage: 'linear-gradient(to bottom, #000 24%, transparent 100%)'
                        }}>{biographyParagraphs[1]}</p>
                        <Link className="inline-flex items-center gap-2 text-[var(--primary)] underline underline-offset-3 text-xs font-normal" to="/biography">Conoce mi historia completa →</Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 min-w-0 mt-6">{[["Aprendizaje","Grafiti, DJing, escritura y rap"],["Conexión","Estudios, colegas y comunidad"],["Representación","Formación y escenarios"],["Libertad creativa","Crear y disfrutar"]].map(([title,text])=><div key={title} className="border-t border-[color:rgba(220,196,140,0.70)] pt-3"><h3 className="text-sm font-bold text-[var(--white)] mt-0">{title}</h3><p className="text-xs text-[var(--white)]/80 mb-0">{text}</p></div>)}</div>
                </section>

                <section className="p-4 md:p-7 lg:p-11 border border-[color:rgba(220,196,140,0.22)] bg-[var(--background)]/90 min-w-0" style={{ background: '#f7f5ef', color: '#20201e' }}>
                    <SectionHeading title="Cultura que se comparte">La música también se construye fuera del escenario.</SectionHeading>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">{[["10,000+","Personas alcanzadas"],["6","Años de labor cultural"]].map(([value,label])=><div key={label} className="bg-[#ebe6da] p-4 md:p-6 border-t-2 border-[#b69a5b]"><strong className="block text-[#795f32] text-2xl md:text-3xl font-medium leading-tight">{value}</strong><span className="block text-xs text-[#4a4842] mt-2">{label}</span></div>)}</div>
                    <p className="text-xs text-[#635f55] mt-4">Alcance directo e indirecto y cifras estimadas por el artista.</p>
                    <p className="text-sm text-[#4a4842] mt-2">Durante seis años, Dato Tovar impulsó talleres lúdicos, formación artística, difusión, gestión cultural y organización de eventos. Su trabajo incluyó actividades en Guadalajara, Tonalá, Tlaquepaque y Zapopan, así como en otros municipios de Jalisco. Esta labor le ha valido diversos reconocimientos y ha contribuido a su proyección nacional e internacional.</p>
                    <h3 className="text-sm font-bold text-[#20201e] mt-6 mb-2.5">Experiencia institucional y comunitaria</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-0 pl-0 list-none">{institutions.map(item=><li key={item} className="border-b border-[#d6d0c4] py-2.5 text-xs font-normal text-[#4a4842]">{item}</li>)}</ul>
                    <blockquote className="text-base md:text-lg leading-tight font-medium mt-6 pl-4 border-l-3 border-[#b69a5b] text-[#20201e]">"Conocimiento que no se comparte, se pierde."
                        <cite className="block font-normal text-[#795f32] text-xs uppercase tracking-widest mt-2">Dato Tovar</cite>
                    </blockquote>
                </section>

                <section className="p-4 md:p-7 lg:p-11 border border-[color:rgba(220,196,140,0.22)] bg-[var(--background)]/90 min-w-0">
                    <SectionHeading title="De Jalisco al escenario">Una trayectoria de presentaciones y encuentros culturales dentro y fuera de México.</SectionHeading>
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,36%)] gap-6 items-center">
                        <div>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-0 pl-0 list-none">{venues.map(item=><li key={item} className="border-b border-[color:rgba(220,196,140,0.22)] py-2.5 text-xs font-normal text-[var(--white)]">{item}</li>)}</ul>
                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-stretch mt-6 border border-[color:rgba(220,196,140,0.33)] p-4">
                                <strong className="text-[var(--primary)] text-4xl leading-tight font-light">2018</strong>
                                <div className="flex-1"><h3 className="text-sm font-bold text-[var(--white)] mt-0">La Habana, Cuba</h3><p className="text-xs text-[var(--white)]/80">Invitado al Simposio Internacional de Hip Hop, un momento clave en mi proyección internacional.</p></div>
                            </div>
                        </div>
                        <img loading="lazy" src={StagePhoto} width={1080} height={1080} decoding="async" alt="Dato Tovar durante una presentación en vivo" className="block w-full max-w-96 h-auto aspect-square object-contain justify-self-center border border-[color:rgba(220,196,140,0.33)]" />
                    </div>
                </section>

                <section className="p-4 md:p-7 lg:p-11 border border-[color:rgba(220,196,140,0.22)] bg-[var(--background)]/90 min-w-0" style={{ background: '#f7f5ef', color: '#20201e' }}>
                    <SectionHeading title="Crear, producir, conectar">Un recorrido musical construido desde el oficio, la curiosidad y el trabajo independiente.</SectionHeading>
                    <div className="grid grid-cols-1 sm:grid-cols-[14rem_1fr] items-center gap-1 bg-[#ebe6da] mb-5 p-3">
                        <img loading="lazy" src={DjPhoto} width={1080} height={1080} decoding="async" alt="Dato Tovar frente a su equipo de DJ" className="block w-full max-w-56 h-auto aspect-square object-contain justify-self-center" />
                        <div className="p-4"><h3 className="text-sm font-bold text-[#20201e]">DannProd</h3><p className="text-xs text-[#4a4842]">Mi estudio y espacio de creación musical. Como productor busco que cada sonido tenga una intención: reforzar el mensaje y contar una historia.</p></div>
                    </div>
                    <a className="inline-flex items-center gap-2 text-[#795f32] font-bold text-xs mt-4" href="https://open.spotify.com/intl-es/artist/5TMlDvCbDsvQYkvU1uMCF9" target="_blank" rel="noreferrer"><FaSpotify aria-hidden="true"/> Escuchar en Spotify ↗</a>
                    <h3 className="text-sm font-bold text-[#20201e] mt-6 mb-2.5">Conexiones artísticas</h3>
                    <p className="text-xs text-[#4a4842] mb-2">Artistas con quienes he compartido estudio y/o escenario a lo largo de mi trayectoria:</p>
                    <ul className="grid grid-cols-2 md:grid-cols-3 gap-0 pl-0 list-none">{artists.map(artist=><li key={artist} className="border-b border-[#d6d0c4] py-2.5 text-xs font-normal text-[#4a4842]">{artist}</li>)}</ul>
                </section>

                <section className="p-4 md:p-7 lg:p-11 border border-[color:rgba(220,196,140,0.22)] bg-[var(--background)]/90 min-w-0">
                    <SectionHeading title="La creatividad no tiene un solo formato">De la música a las comunidades digitales.</SectionHeading>
                    <p className="text-sm text-[var(--white)]/80">Como Dato Tovar y DannDato, llevo esa misma inquietud creativa a YouTube y al streaming. Comparto conocimientos sobre tecnología, hardware, producción musical y arte digital; en directo exploro videojuegos, sesiones creativas y conversaciones con mi comunidad. Mi etapa como creador de contenido es una extensión natural de mi historia: aprender, experimentar y compartir.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        <a href="https://www.youtube.com/@datotovar" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 border border-[color:rgba(220,196,140,0.33)] hover:bg-[color:rgba(220,196,140,0.09)] min-w-0"><FaYoutube aria-hidden="true" className="text-[var(--primary)] flex-shrink-0 text-6"/><div className="flex-1 min-w-0"><h3 className="text-sm font-bold text-[var(--white)]">YouTube</h3><p className="text-xs text-[var(--white)]/80 mt-1">Tecnología, tutoriales y proyectos creativos.</p></div><span aria-hidden="true" className="ml-2 text-[var(--primary)]">↗</span></a>
                        <a href="https://www.twitch.tv/danndato" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 border border-[color:rgba(220,196,140,0.33)] hover:bg-[color:rgba(220,196,140,0.09)] min-w-0"><FaTwitch aria-hidden="true" className="text-[var(--primary)] flex-shrink-0 text-6"/><div className="flex-1 min-w-0"><h3 className="text-sm font-bold text-[var(--white)]">Twitch</h3><p className="text-xs text-[var(--white)]/80 mt-1">Streaming de variedad y comunidad.</p></div><span aria-hidden="true" className="ml-2 text-[var(--primary)]">↗</span></a>
                    </div>
                    <p className="text-sm text-[var(--white)]/80 mt-4">También he explorado el streaming en Kick y proyectos tecnológicos y de gaming, conectando mi interés por la creación de contenido con la música y la tecnología.</p>
                    <Link className="inline-flex items-center gap-2 text-[var(--primary)] underline underline-offset-3 text-xs font-normal mt-4" to="/projects">Explorar todos mis proyectos →</Link>
                </section>

                
                <section className="p-4 md:p-7 lg:p-11 border border-[color:rgba(220,196,140,0.22)] bg-[var(--background)]/90 min-w-0" style={{ borderColor: '#dcc48c88',  }} id="booking">
                    <SectionHeading title="Hagamos que suceda.">Rap en vivo, charlas y talleres. Disponible para eventos en México y en el extranjero.</SectionHeading>
                    <p className="text-sm text-[var(--white)]/80">Cuéntame qué estás organizando, en qué ciudad y para qué público. Coordinemos el formato que mejor se adapte a tu evento.</p>
                    <h3 className="text-sm font-bold text-[var(--white)] mt-6 mb-3">Preguntas frecuentes para contratación</h3>
                    <dl className="grid gap-3 my-6">
                        <div className="border-t border-[color:rgba(220,196,140,0.27)] pt-3.5">
                            <dt className="font-semibold text-[var(--primary)] text-xs mb-1">¿Dónde puedo contratar a Dato Tovar?</dt>
                            <dd className="m-0 leading-relaxed text-xs text-[var(--white)]/80">Desde Guadalajara, Jalisco, estoy disponible para eventos nacionales e internacionales. Escríbeme por correo o WhatsApp con la fecha, ciudad y tipo de evento.</dd>
                        </div>
                        <div className="border-t border-[color:rgba(220,196,140,0.27)] pt-3.5">
                            <dt className="font-semibold text-[var(--primary)] text-xs mb-1">¿Qué formatos de show están disponibles?</dt>
                            <dd className="m-0 leading-relaxed text-xs text-[var(--white)]/80">Rapero solista con pistas estéreo, rapero con DJ y formato ampliado con DJ y dos voces adicionales. Consulta el <a href={`${import.meta.env.BASE_URL}docs/Dato_Tovar_Rider_Tecnico.pdf`} className="underline underline-offset-3 text-[var(--primary)]">rider técnico 2027</a> para conocer las plantas de escenario y el equipo necesario.</dd>
                        </div>
                        <div className="border-t border-[color:rgba(220,196,140,0.27)] pt-3.5">
                            <dt className="font-semibold text-[var(--primary)] text-xs mb-1">¿Qué talleres y charlas imparte Dato Tovar?</dt>
                            <dd className="m-0 leading-relaxed text-xs text-[var(--white)]/80">Talleres de rap, producción musical y DJ, así como charlas sobre la cultura hip-hop, sus elementos, mi trayectoria como rapero y la independencia artística.</dd>
                        </div>
                        <div className="border-t border-[color:rgba(220,196,140,0.27)] pt-3.5">
                            <dt className="font-semibold text-[var(--primary)] text-xs mb-1">¿Dónde puedo escuchar su música?</dt>
                            <dd className="m-0 leading-relaxed text-xs text-[var(--white)]/80">En <a href="https://open.spotify.com/artist/5TMlDvCbDsvQYkvU1uMCF9" target="_blank" rel="noreferrer" className="underline underline-offset-3 text-[var(--primary)]">Spotify</a> y <a href="https://www.youtube.com/@datotovar" target="_blank" rel="noreferrer" className="underline underline-offset-3 text-[var(--primary)]">YouTube</a>. Encuentra mi discografía y mis lanzamientos en estas plataformas.</dd>
                        </div>
                    </dl>
                    <div className="flex flex-wrap gap-2.5"><Button variant="outline" href="mailto:contacto@dannprod.com"><FaEnvelope aria-hidden="true"/> contacto@dannprod.com</Button></div>
                    {/* <Link className="inline-flex items-center gap-2 text-[var(--primary)] underline underline-offset-3 text-xs font-normal mt-3" to="/contact">Más opciones de contacto →</Link> */}
                </section>
                <section id="dossier-descargas" className="p-4 md:p-7 lg:p-11 border border-[color:rgba(220,196,140,0.22)] bg-[var(--background)]/90 min-w-0 scroll-mt-4" aria-labelledby="downloads-title">
                    <div><h2 id="downloads-title" className="text-sm md:text-base lg:text-lg font-light text-[var(--primary)] mb-4">Material oficial</h2></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 min-w-0">
                        {documents.map(doc => <div className="border border-[color:rgba(220,196,140,0.27)] p-4 flex flex-col items-start gap-1 bg-[color:rgba(255,255,255,0.025)]" key={doc.file}>
                            <span className="block text-xs font-bold tracking-widest uppercase text-[var(--primary)]">PDF / 2027</span>
                            <h3 className="text-sm font-bold leading-tight overflow-break-words text-[var(--white)]">{doc.title}</h3>
                            <p className="text-xs text-[var(--white)]/80 mb-2">{doc.description}</p>
                            <Button href={`${import.meta.env.BASE_URL}docs/${doc.file}`} download={doc.file}><FaDownload aria-hidden="true" />{doc.action}</Button>
                        </div>)}
                    </div>
                </section>
            </article>
        </CleanLayout>
    );
}

export default Dossier;
