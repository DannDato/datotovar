import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { editionYear } from "../seo/site.js";
import {
    FaAmazon,
    FaFacebookF,
    FaGlobe,
    FaInstagram,
    FaMugHot,
    FaPaperPlane,
    FaPaw,
    FaPaypal,
    FaSpotify,
    FaTiktok,
    FaTwitch,
    FaWhatsapp,
    FaYoutube,
    FaEnvelope,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import CleanLayout from "../layout/CleanLayout";

const linksPageMock = {
    profile: {
        name: "Dato Tovar",
        subtitle: "Music & Digital Content",
        image: "/img/profile-web.webp",
    },
    business: {
        title: "Business & Contact",
        cta: "Hagamos Negocios",
        email: "contacto@dannprod.com",
        href: "mailto:contacto@dannprod.com",
        icon: FaEnvelope,
    },
    social: [
        { label: "Instagram", href: "https://www.instagram.com/datotovar", icon: FaInstagram },
        { label: "Twitter / X", href: "https://twitter.com/datotovar", icon: FaXTwitter },
        { label: "Facebook", href: "https://www.facebook.com/DatoTovarfb/", icon: FaFacebookF },
        { label: "TikTok", href: "https://www.tiktok.com/@datotovar", icon: FaTiktok },
        { label: "WhatsApp Channel", href: "https://whatsapp.com/channel/0029VaDUL8V7j6fwym4usU14", icon: FaWhatsapp },
    ],
    mainPlatforms: [
        { label: "YouTube", href: "https://www.youtube.com/@datotovar", icon: FaYoutube },
        { label: "Spotify", href: "https://open.spotify.com/intl-es/artist/5TMlDvCbDsvQYkvU1uMCF9?si=fk7nyVjfSvOCs4ykvAd3gQ", icon: FaSpotify },
        { label: "Twitch", href: "https://www.twitch.tv/danndato", icon: FaTwitch },
        { label: "Pagina web", href: "/", internal: true, icon: FaGlobe },
    ],
    support: [
        {
            label: "GoFundMe <- Estamos recaudando fondos para Chop",
            href: "https://www.gofundme.com/f/a-cubrir-la-quimioterapia-de-chop",
            icon: FaPaw,
        },
        { label: "PayPal <- Donaciones", href: "https://paypal.me/DannDatoPay?locale.x=es_XC&country.x=MX", icon: FaPaypal },
        { label: "Buy Me a Coffee <- Donaciones", href: "https://www.buymeacoffee.com/datotovar", icon: FaMugHot },
        {
            label: "Amazon Wishlist <- Quieres regalarme algo?",
            href: "https://www.amazon.com.mx/hz/wishlist/ls/1OX4EPCIDZLZB?ref_=wl_share",
            icon: FaAmazon,
        },
    ],
};

function Links() {
    const currentYear = editionYear;
    const BusinessIcon = linksPageMock.business.icon;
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
        const email = linksPageMock.business.email;

        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(email);
            } else {
                const textArea = document.createElement("textarea");
                textArea.value = email;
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

            <div className="relative z-10 mx-auto w-full max-w-5xl py-8 md:py-12">
                
                    <div className="mb-8 md:mb-10">
                        <nav>
                            <ul className="flex flex-wrap gap-4 justify-center text-xs md:text-sm font-bold uppercase tracking-[0.16em] text-[var(--primary)]">
                                <li>
                                    <Link to="/" className="transition-colors hover:text-white">Home</Link>
                                </li>
                                <li>
                                    <Link to="/biography" className="transition-colors hover:text-white">Acerca de mí</Link>
                                </li>
                                <li>
                                    <Link to="/dossier" className="transition-colors hover:text-white">Dossier</Link>
                                </li>
                            </ul>
                        </nav>
                    </div>

                    <div className="mb-8 text-center md:mb-10">
                        <div className="relative inline-block">
                            <img
                                src={linksPageMock.profile.image}
                                alt={linksPageMock.profile.name}
                                className="mx-auto mb-4 h-28 w-28 rounded-full border-2 border-[var(--primary)] object-cover md:h-36 md:w-36"
                            />
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black tracking-tight uppercase text-[var(--primary)]">
                            {linksPageMock.profile.name}
                        </h1>
                        <p className="mt-2 text-xs md:text-sm font-bold tracking-[0.22em] uppercase text-[var(--white)]/70">
                            {linksPageMock.profile.subtitle}
                        </p>
                    </div>

                    <section className="space-y-3 mt-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--primary)] ml-1">
                            {linksPageMock.business.title}
                        </h3>

                        <button
                            type="button"
                            onClick={copyEmailToClipboard}
                            className="group relative w-full flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[color:rgba(220,196,140,0.35)] bg-[var(--background)] p-4 md:p-5 text-white text-left transition-all hover:-translate-y-0.5 hover:translate-x-0.5"
                            aria-label="Copiar correo"
                        >
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
                            <div className="relative z-10 min-w-0 flex items-center gap-3 md:gap-4">
                                <div className="rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-black uppercase text-[var(--background)]">
                                    <BusinessIcon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0 flex flex-col">
                                    <span className="text-sm md:text-lg font-black uppercase leading-none">{linksPageMock.business.cta}</span>
                                    <span className="mt-1 break-all text-[10px] md:text-xs text-zinc-400 font-bold tracking-tight lowercase">
                                        {linksPageMock.business.email}
                                    </span>
                                </div>
                            </div>
                            <span className="relative z-10 shrink-0 text-xs md:text-sm text-zinc-400 transition-colors group-hover:text-[var(--primary)]">
                                <FaPaperPlane className="h-4 w-4" />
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
                    </section>

                    <section className="space-y-6 mt-10">
                        <div className="space-y-3">
                            <div className="flex flex-wrap gap-3 md:gap-4 justify-center">
                                {linksPageMock.social.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-xl border border-[color:rgba(220,196,140,0.35)] bg-[color:rgba(255,255,255,0.04)] px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wide text-[var(--primary)] transition-all hover:bg-[var(--primary)] hover:text-[var(--background)]"
                                    >
                                        <item.icon className="mr-2 inline h-4 w-4" />
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--primary)] ml-1">Main Platforms</h3>
                            {linksPageMock.mainPlatforms.map((item) => {
                                if (item.internal) {
                                    return (
                                        <Link
                                            key={item.label}
                                            to={item.href}
                                            className="group flex items-center justify-between rounded-2xl border border-[color:rgba(220,196,140,0.3)] bg-[var(--background)] p-4 text-white transition-transform hover:scale-[1.01]"
                                        >
                                            <span className="flex items-center gap-3 text-base font-bold uppercase tracking-tight">
                                                <item.icon className="h-5 w-5 text-[var(--primary)]" />
                                                {item.label}
                                            </span>
                                           
                                        </Link>
                                    );
                                }

                                return (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="group flex items-center justify-between rounded-2xl border border-[color:rgba(220,196,140,0.3)] bg-[var(--background)] p-4 text-white transition-transform hover:scale-[1.01]"
                                    >
                                        <span className="flex items-center gap-3 text-base font-bold uppercase tracking-tight">
                                            <item.icon className="h-5 w-5 text-[var(--primary)]" />
                                            {item.label}
                                        </span>
                                       
                                    </a>
                                );
                            })}
                        </div>

                        <div className="space-y-3">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[var(--primary)] ml-1">Quieres apoyarme?</h3>
                            {linksPageMock.support.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex items-center justify-between rounded-2xl border border-[color:rgba(220,196,140,0.35)] bg-[color:rgba(220,196,140,0.08)] p-4 text-[var(--white)] transition-transform hover:scale-[1.01]"
                                >
                                    <span className="flex items-center gap-3 text-sm md:text-base font-bold tracking-tight">
                                        <item.icon className="h-5 w-5 text-[var(--primary)]" />
                                        {item.label}
                                    </span>
                                    
                                </a>
                            ))}
                        </div>
                    </section>

                    <div className="mt-12 border-t border-[color:rgba(220,196,140,0.2)] pt-6 text-center">
                        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400">@datotovar • <span>{currentYear}</span></p>
                    </div>
            </div>

        </CleanLayout>
    );
}

export default Links;
