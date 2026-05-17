
function Main(){
    return(
        <div className="flex flex-col justify-center items-start gap-6 h-dvh" id="main">

            {/* Contenido — z-10 para estar encima del mesh */}
            <h1 className="relative z-10 text-7xl font-extralight text-[var(--primary)]">
                DATO_TOVAR
            </h1>

            <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" />

            <p className="relative z-10 text-lg text-[var(--white)] max-w-md uppercase tracking-wide">
                Creativo, productor musical y streamer apasionado por la tecnología y el arte digital.
            </p>

            <a
                href="#main"
                className="group relative z-10 flex items-center gap-2 text-[var(--primary)] text-sm font-bold tracking-widest uppercase no-underline transition-colors duration-200 hover:text-white"
            >
                <span>Ver proyectos</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[var(--primary)] group-hover:w-full transition-all duration-300 ease-out" />
            </a>

        </div>
    )
}

export default Main;