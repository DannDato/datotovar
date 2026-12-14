import Button from "../elements/Button";
import Logo from "../assets/dato-logo.webp";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function NavBar({ scrollContainerId }) {
    const { pathname } = useLocation();
    const [hasScroll, setHasScroll] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { label: "Home", href: "/" },
        { label: "Proyectos", href: "/projects" },
        { label: "Links", href: "/links" },
        { label: "Dossier", href: "/dossier" },
        // { label: "Biografia", href: "/biography" },
    ];

    useEffect(() => {
        const scrollTarget = scrollContainerId
            ? document.getElementById(scrollContainerId)
            : window;

        const handleScroll = () => {
            const top = scrollTarget === window
                ? window.scrollY
                : scrollTarget?.scrollTop ?? 0;
            setHasScroll(top > 100);
        };

        handleScroll();
        scrollTarget?.addEventListener("scroll", handleScroll);

        return () => {
            scrollTarget?.removeEventListener("scroll", handleScroll);
        };
    }, [scrollContainerId]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isMenuOpen]);

    const linkClassName = "group relative text-[var(--primary)] text-sm font-thin tracking-widest uppercase no-underline flex flex-col items-start gap-0.5 transition-colors duration-200 hover:text-white px-3";

    return (
        <nav aria-label="Navegación principal" className={`fixed top-0 left-0 z-50 w-full text-[var(--primary)] transition-all duration-300 ${hasScroll || isMenuOpen ? "bg-[var(--background)]/95 backdrop-blur-sm" : ""}`}>
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-8 lg:px-12">
                <Link to="/" className="text-xl font-bold text-[var(--primary)]" onClick={() => setIsMenuOpen(false)}>
                    <img
                        src={Logo}
                        alt="Dato Tovar — inicio"
                        className="h-10 w-10 md:w-auto object-contain"
                        data-aos="fade-right" data-aos-delay="40" data-aos-duration="700"
                    />
                </Link>

                <div className="hidden md:block">
                    <ul className="flex space-x-6">
                        {
                        navItems.map((item, index) => (
                            <li key={item.label} className="list-none" data-aos="fade-up" data-aos-delay={`${index * 90}`} data-aos-duration="700">
                                <Link to={item.href} className={linkClassName} aria-current={pathname === item.href ? "page" : undefined}>
                                    <span className="relative z-10">{item.label}</span>
                                    <span className="block h-[1px] w-0 bg-[var(--primary)] group-hover:w-full transition-all duration-300 ease-out" />
                                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 h-1 w-1 rounded-full bg-[var(--primary)] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="hidden md:block" data-aos="fade-left" data-aos-delay="260" data-aos-duration="700">
                    <Button href="/contact" variant="outline" size="md" onClick={() => setIsMenuOpen(false)}>
                        Contacto
                    </Button>
                </div>

                <button
                    type="button"
                    aria-label="Abrir menu"
                    aria-expanded={isMenuOpen}
                    className="flex h-10 w-10 items-center justify-center md:hidden"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                >
                    <span className="relative block h-4 w-6">
                        <span className={`absolute left-0 top-0 h-[2px] w-6 bg-[var(--primary)] transition-all duration-300 ${isMenuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
                        <span className={`absolute left-0 top-[7px] h-[2px] w-6 bg-[var(--primary)] transition-opacity duration-300 ${isMenuOpen ? "opacity-0" : "opacity-100"}`} />
                        <span className={`absolute left-0 top-[14px] h-[2px] w-6 bg-[var(--primary)] transition-all duration-300 ${isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
                    </span>
                </button>
            </div>

            <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? "max-h-[70vh]" : "max-h-0"}`}>
                <div className="border-t border-[color:rgba(220,196,140,0.2)] bg-[var(--background)] px-4 py-5">
                    <ul className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <li key={`${item.label}-mobile`} className="list-none">
                                <Link
                                    to={item.href}
                                    aria-current={pathname === item.href ? "page" : undefined}
                                    className="text-[var(--primary)] text-sm font-thin tracking-widest uppercase no-underline"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-6">
                        <Button href="/contact" variant="outline" size="md" onClick={() => setIsMenuOpen(false)}>
                            Contacto
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
export default NavBar;