import Button from "../elements/Button";

function Bio(){
    return(
        <section className="flex w-full min-h-[84vh] flex-col justify-center items-end gap-6 text-right scroll-mt-24" id="bio" >

            {/* Contenido — z-10 para estar encima del mesh */}
            <h2 className="relative z-10 text-5xl md:text-7xl font-extralight text-[var(--primary)]" data-aos="fade-up" data-aos-delay="80" data-aos-duration="850">
                BIOGRAFÍA
            </h2>

            <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" data-aos="fade-right" data-aos-delay="140" data-aos-duration="700" />

            <p className="relative z-10 max-w-3xl text-base md:text-lg text-[var(--white)] tracking-wide font-thin" data-aos="fade-up" data-aos-delay="180" data-aos-duration="900">
                Rapero y productor independiente de Guadalajara, Jalisco, con más de una década de trayectoria en el hip-hop mexicano. Desde San Andrés hasta escenarios como <strong className="font-bold">GDL Joven, Festival 212, C3 Stage, Vinil Fest y Slam Poetry Nacional</strong>, su camino está marcado por la autenticidad, la música y la comunidad.
                <br/><br/>
                Su trabajo cultural incluye seis años de formación y difusión de la cultura hip-hop, con un alcance directo e indirecto estimado de más de 10,000 personas. Hoy también comparte su creatividad como productor en DannProd y creador de contenido digital.
            </p>
            <Button
                href="/biography"
                variant="primary"
                data-aos="fade-up" data-aos-delay="220" data-aos-duration="800"
            >
               Leer más
            </Button>
            <Button href="/dossier" variant="outline">Ver dossier artístico</Button>

        </section>
    )
}

export default Bio;