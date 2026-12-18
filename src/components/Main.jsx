import Button from "../elements/Button";
import {
    FaFacebookF,
    FaInstagram,
    FaSpotify,
    FaTiktok,
    FaTwitch,
    FaWhatsapp,
    FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Main(){

    const socialLinks = [
        { id: "instagram", href: "https://www.instagram.com/datotovar", icon: FaInstagram },
        { id: "twitter", href: "https://twitter.com/datotovar", icon: FaXTwitter },
        { id: "facebook", href: "https://www.facebook.com/DatoTovarfb/", icon: FaFacebookF },
        { id: "tiktok", href: "https://www.tiktok.com/@datotovar", icon: FaTiktok },
        { id: "whatsapp", href: "https://whatsapp.com/channel/0029VaDUL8V7j6fwym4usU14", icon: FaWhatsapp },
        { id: "youtube", href: "https://www.youtube.com/@datotovar", icon: FaYoutube },
        { id: "spotify", href: "https://open.spotify.com/intl-es/artist/5TMlDvCbDsvQYkvU1uMCF9?si=fk7nyVjfSvOCs4ykvAd3gQ", icon: FaSpotify },
        { id: "twitch", href: "https://www.twitch.tv/danndato", icon: FaTwitch },
    ];

    return(
        <section className="flex min-h-[76vh] md:min-h-[84vh] flex-col justify-center items-start gap-6 scroll-mt-24" id="main">

            {/* Contenido — z-10 para estar encima del mesh */}
            <div className="relative z-10" data-aos="fade-up" data-aos-delay="40" data-aos-duration="800">
                <h1 className="relative z-10 flex flex-col md:flex-row items-start gap-6 text-7xl font-extralight text-[var(--primary)]">
                    <span>DATO</span>{" "}<span className="text-[var(--secondary)]">TOVAR</span>
                </h1>
            </div>

            <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" data-aos="fade-right" data-aos-delay="120" data-aos-duration="700" />

            <p className="relative z-10 text-lg text-[var(--white)] max-w-md uppercase tracking-wide font-thin" data-aos="fade-left" data-aos-delay="180" data-aos-duration="900">
                Artista independiente, rapero y productor musical de Guadalajara. Más de una década de hip-hop, cultura y creatividad. Creador de contenido y apasionado por la tecnología y el arte digital.
            </p>

            <div className="relative z-10 flex flex-wrap items-center gap-4" data-aos="fade-up" data-aos-delay="220" data-aos-duration="800">
                <Button variant="primary" size="lg" href="/projects">
                    Ver proyectos
                </Button>
                <div className="flex gap-5 items-center">
                    {socialLinks.map((social) => (
                        <a
                            key={social.id}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[var(--primary)] hover:text-[var(--white)] transition-colors"
                            aria-label={social.id}
                        >
                            <social.icon className="h-6 w-6" />
                        </a>
                    ))}
                </div>
            </div>

        </section>
    )
}

export default Main;