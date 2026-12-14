import { useEffect, useRef, useState } from "react";
import { FaEnvelope, FaInstagram, FaWhatsapp } from "react-icons/fa";
import CleanLayout from "../layout/CleanLayout";

const contactInfo = {
    email: "contacto@dannprod.com",
    instagram: "https://www.instagram.com/datotovar",
};

function Contact() {
    const [toastMessage, setToastMessage] = useState("");
    const toastTimerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (toastTimerRef.current) {
                clearTimeout(toastTimerRef.current);
            }
        };
    }, []);

    const showToast = (message) => {
        setToastMessage(message);
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
        }
        toastTimerRef.current = setTimeout(() => {
            setToastMessage("");
        }, 1800);
    };

    const copyEmailToClipboard = async () => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(contactInfo.email);
            } else {
                const textArea = document.createElement("textarea");
                textArea.value = contactInfo.email;
                textArea.style.position = "fixed";
                textArea.style.opacity = "0";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                document.execCommand("copy");
                document.body.removeChild(textArea);
            }

            showToast("Correo copiado");
        } catch {
            showToast("No se pudo copiar el correo");
        }
    };

    return (
        <CleanLayout>
            <div className="absolute top-0 left-0 w-full h-full bg-[var(--primary)] opacity-10 -z-10 pointer-events-none" />

            <section className="relative z-10 mx-auto w-full max-w-3xl py-8 md:py-12">

                <header className="text-center mb-10" data-aos="fade-up" data-aos-duration="800">
                    <h1 className="text-4xl md:text-6xl font-extralight text-[var(--primary)] uppercase tracking-wide">
                        Contacto
                    </h1>
                    <p className="mt-3 text-sm md:text-base text-[var(--white)]/80 font-thin tracking-wide">
                        Contrataciones nacionales e internacionales: rap en vivo, charlas y talleres.
                    </p>
                    <p className="mt-2 text-xs md:text-sm text-[var(--white)]/60 tracking-wide">
                        Cuéntame el tipo de evento, fecha, ciudad y público. Podemos coordinar el formato por correo o WhatsApp.
                    </p>
                </header>

                <div className="space-y-4">
                    <a href="https://wa.me/523312493170" target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-3 rounded-2xl border border-[color:rgba(220,196,140,0.35)] bg-[var(--background)] p-5 text-white hover:scale-[1.01] transition-transform">
                        <span className="flex items-center gap-3 text-sm md:text-base font-bold"><FaWhatsapp className="h-5 w-5 text-[var(--primary)]" /> +52 33 1249 3170</span>
                        <span className="text-[10px] md:text-xs uppercase text-[var(--primary)]">WhatsApp</span>
                    </a>
                    <a href={`mailto:${contactInfo.email}`} className="block border border-[var(--primary)]/35 p-4 text-sm text-[var(--primary)] hover:text-white">Enviar correo →</a>
                    <button
                        type="button"
                        onClick={copyEmailToClipboard}
                        className="group w-full flex items-center justify-between gap-3 rounded-2xl border border-[color:rgba(220,196,140,0.35)] bg-[var(--background)] p-5 text-white text-left transition-transform hover:scale-[1.01]"
                        data-aos="fade-up"
                        data-aos-delay="80"
                        data-aos-duration="800"
                        aria-label="Copiar correo"
                    >
                        <span className="min-w-0 flex items-center gap-3 text-sm md:text-base font-bold tracking-wide">
                            <FaEnvelope className="h-5 w-5 text-[var(--primary)]" />
                            <span className="break-all">{contactInfo.email}</span>
                        </span>
                        <span className="shrink-0 text-[10px] md:text-xs uppercase tracking-[0.14em] text-[var(--primary)]/90">
                            Copiar correo
                        </span>
                    </button>

                    {toastMessage && (
                        <p
                            className="px-1 text-xs md:text-sm font-bold tracking-wide text-[var(--mainNegative)]"
                            role="status"
                            aria-live="polite"
                        >
                            {toastMessage}
                        </p>
                    )}

                    <a
                        href={contactInfo.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-2xl border border-[color:rgba(220,196,140,0.35)] bg-[var(--background)] p-5 text-white transition-transform hover:scale-[1.01]"
                        data-aos="fade-up"
                        data-aos-delay="140"
                        data-aos-duration="800"
                    >
                        <span className="flex items-center gap-3 text-sm md:text-base font-bold tracking-wide">
                            <FaInstagram className="h-5 w-5 text-[var(--primary)]" />
                            @datotovar
                        </span>
                        <span className="text-[10px] md:text-xs uppercase tracking-[0.14em] text-[var(--primary)]/90">
                            Abrir Instagram
                        </span>
                    </a>
                </div>
            </section>

        </CleanLayout>
    );
}

export default Contact;
