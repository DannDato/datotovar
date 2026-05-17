import Button from "../elements/Button";

function Bio(){
    return(
        <div className="flex flex-col justify-center items-end gap-6 h-dvh text-right w-full" id="bio">

            {/* Contenido — z-10 para estar encima del mesh */}
            <h1 className="relative z-10 text-7xl font-extralight text-[var(--primary)]" data-aos="fade-up" data-aos-delay="200">
                BIOGRAFÍA
            </h1>

            <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" />

            <p className="relative z-10 text-lg text-[var(--white)] tracking-wide font-thin" data-aos="fade-up" data-aos-delay="400">
               Dato Tovar, Artista con una trayectoria de mas de 10 años de experiencia en la industria musical del 
                genero urbano Hip Hop, desde sus inicios ha formado parte activa del crecimiento del hip hop en México,
                lo cual lo ha llevado a presentarse en eventos masivos y festivales emblemáticos 
                como <strong className="font-bold">GDL Joven, Festival 212, C3 Stage y rooftop, Vinil Fest, Slam Poetry Nacional</strong>,
                <br/><br/>                
                Dato Tovar no solo es un nombre dentro del hip hop, sino una marca creativa en movimiento, 
                un artista que transforma momento, palabra y conexión en una experiencia que trasciende el escenario.
            </p>
            <Button
                href="/biography"
                variant="primary"
                data-aos="fade-up" data-aos-delay="600"
            >
               Leer más
            </Button>

        </div>
    )
}

export default Bio;