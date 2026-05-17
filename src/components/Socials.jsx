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

const socialsMock = {
    headline: "Mis redes",
    subheadline: "Plataformas principales",
    socialLinks: [
        { id: "instagram", label: "Instagram", href: "https://www.instagram.com/datotovar", icon: FaInstagram },
        { id: "twitter", label: "Twitter / X", href: "https://twitter.com/datotovar", icon: FaXTwitter },
        { id: "facebook", label: "Facebook", href: "https://www.facebook.com/DatoTovarfb/", icon: FaFacebookF },
        { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@datotovar", icon: FaTiktok },
        { id: "whatsapp", label: "WhatsApp Channel", href: "https://whatsapp.com/channel/0029VaDUL8V7j6fwym4usU14", icon: FaWhatsapp },
    ],
    platformLinks: [
        { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@datotovar", icon: FaYoutube },
        { id: "spotify", label: "Spotify", href: "https://open.spotify.com/intl-es/artist/5TMlDvCbDsvQYkvU1uMCF9?si=fk7nyVjfSvOCs4ykvAd3gQ", icon: FaSpotify },
        { id: "twitch", label: "Twitch", href: "https://www.twitch.tv/danndato", icon: FaTwitch },
    ],
};

function Socials(){
    return(
        <section className="w-full min-h-[82vh] py-10 scroll-mt-24" id="socials">
            <div className="flex flex-col items-end gap-6 text-right">
                <h2 className="relative z-10 text-5xl md:text-7xl font-extralight text-[var(--primary)]" data-aos="fade-up" data-aos-delay="200" data-aos-duration="2000">
                    {socialsMock.headline}
                </h2>

                <span className="relative z-10 separator w-16 h-px bg-[var(--primary)]" data-aos="fade-right" data-aos-delay="300" data-aos-duration="2000" />

                <p className="relative z-10 text-base md:text-lg text-[var(--white)]/85 tracking-wide font-thin" data-aos="fade-up" data-aos-delay="300" data-aos-duration="2000">
                    {socialsMock.subheadline}
                </p>

                <div className="relative z-10 flex w-full flex-wrap justify-end gap-3" data-aos="fade-up" data-aos-delay="400" data-aos-duration="2000">
                    {socialsMock.socialLinks.map((item) => (
                        <a
                            key={item.id}
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 border border-[color:rgba(220,196,140,0.35)] bg-[color:rgba(255,255,255,0.04)] px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-[0.1em] text-[var(--primary)] transition-all hover:bg-[var(--primary)] hover:text-[var(--background)]"
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </a>
                    ))}
                </div>

                <div className="relative z-10 grid w-full grid-cols-1 md:grid-cols-3 gap-3" data-aos="fade-up" data-aos-delay="500" data-aos-duration="3000">
                    {socialsMock.platformLinks.map((item) => (
                        <a
                            key={item.id}
                            href={item.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between border border-[color:rgba(220,196,140,0.3)] bg-[var(--background)] p-4 text-[var(--white)] transition-transform hover:scale-[1.01]"
                            data-aos="fade-up"
                            data-aos-delay="500"
                            data-aos-duration="3000"
                        >
                            <span className="flex items-center gap-3 text-sm md:text-base font-bold uppercase tracking-tight">
                                <item.icon className="h-5 w-5 text-[var(--primary)]" />
                                {item.label}
                            </span>
                            <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--primary)]/85 group-hover:text-[var(--primary)]">
                                Abrir
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Socials;