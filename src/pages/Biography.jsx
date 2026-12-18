import { Fragment } from "react";
import { biographyParagraphs } from "../content/biography";

import CleanLayout from "../layout/CleanLayout";
import Photos from "../components/Photos";
import Button from "../elements/Button";

function Biography() {
    return (
        <CleanLayout>
            {/* <div className="absolute top-0 left-0 w-full h-full bg-[var(--primary)] opacity-10 -z-10 pointer-events-none" /> */}

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start gap-6 py-10 md:py-14">
                <p className="relative text-sm font-thin text-[var(--white)] tracking-widest uppercase mb-[-20px]" data-aos="fade-up" data-aos-delay="100" data-aos-duration="1800">
                    ¿Quieres saber más sobre mi historia?
                </p>

                <h1 className="relative z-10 text-4xl md:text-7xl font-extralight text-[var(--primary)] leading-[1.05]" data-aos="fade-up" data-aos-delay="220" data-aos-duration="1800">
                    Biografía de Dato Tovar
                </h1>

                <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" data-aos="fade-right" data-aos-delay="320" data-aos-duration="1800" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    <div className="right">
                        <p className="relative z-10 text-base md:text-lg text-[var(--white)] tracking-wide leading-relaxed font-thin text-justify">
                            {biographyParagraphs.slice(0, 4).map((paragraph, index) => (
                            <Fragment key={index}>{index > 0 && <><br /><br /></>}{paragraph}</Fragment>
                        ))}
                        </p>
                    </div>

                    <div className="left w-full h-auto flex justify-center items-center">
                        <img
                            src={`${import.meta.env.BASE_URL}img/dato-biografia.webp`}
                            width={1200} height={1200} decoding="async"
                            alt="Dato Tovar, artista independiente de Guadalajara, Jalisco"
                            className="w-full h-auto object-cover border border-[color:rgba(220,196,140,0.28)]"
                        />
                    </div>
                </div>

                <div>
                    <p className="text-base md:text-lg text-[var(--white)] tracking-wide leading-relaxed font-thin text-justify" >
                        {biographyParagraphs.slice(4).map((paragraph, index) => (
                            <Fragment key={index}>{index > 0 && <><br /><br /></>}{paragraph}</Fragment>
                        ))}
                    </p>
                </div>

                <Button href="/dossier">Ver dossier y contrataciones</Button>

                <div className="w-full pt-4 md:pt-8">
                    <Photos />
                </div>
            </div>
            
        </CleanLayout>
    );
}

export default Biography;