import Button from "../elements/Button";

function Bio(){
    return(
        <section className="flex w-full min-h-[84vh] flex-col justify-center items-end gap-6 text-right scroll-mt-24" id="bio" >

            {/* Contenido — z-10 para estar encima del mesh */}
            <h1 className="relative z-10 text-5xl md:text-7xl font-extralight text-[var(--primary)]" data-aos="fade-up" data-aos-delay="80" data-aos-duration="850">
                BIOGRAFÍA
            </h1>

            <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" data-aos="fade-right" data-aos-delay="140" data-aos-duration="700" />

            <p className="relative z-10 max-w-3xl text-base md:text-lg text-[var(--white)] tracking-wide font-thin" data-aos="fade-up" data-aos-delay="180" data-aos-duration="900">
               Dato Tovar, Artista con una trayectoria de mas de 10 años de experiencia en la industria musical del 
                genero urbano Hip Hop, desde sus inicios ha formado parte activa del crecimiento del hip hop en México,
                lo cual lo ha llevado a presentarse en eventos masivos y festivales emblemáticos 
                como <strong className="font-bold">GDL Joven, Festival 212, C3 Stage y rooftop, Vinil Fest, Slam Poetry Nacional</strong>,
                <br/><br/>
                <span className="hidden  md:inline"> 
                    Dato Tovar no solo es un nombre dentro del hip hop, sino una marca creativa en movimiento, 
                    un artista que transforma momento, palabra y conexión en una experiencia que trasciende el escenario.
                </span>          
            </p>
            <Button
                href="/biography"
                variant="primary"
                data-aos="fade-up" data-aos-delay="220" data-aos-duration="800"
            >
               Leer más
            </Button>

        </section>
    )
}

export default Bio;