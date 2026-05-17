import Button from "../elements/Button";
import Logo from "../assets/dato-logo.webp";
import { useState, useEffect } from "react";

function NavBar({ scrollContainerId }) {
    const [hasScroll, setHasScroll] = useState(false);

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

    return (
        <nav className={`w-full h-16 fixed top-0 left-0 z-50 flex items-center justify-between px-4 text-[var(--primary)] px-20 transition-all duration-300 ${hasScroll ? "bg-[var(--background)]" : ""}`}>
            <div className="text-xl font-bold text-[var(--primary)]">
                <img
                    src={Logo}
                    alt="DatoTovar Logo"
                    className="h-10 w-auto object-contain"
                />
            </div>
            <div className="space-x-4">
                <ul className="flex space-x-6">
                    {[
                        { label: "Home", href: "/" },
                        { label: "Lo último", href: "/" },
                        { label: "Proyectos", href: "/" },
                    ].map((item) => (
                        <li key={item.label} className="list-none">
                            <a
                                href={item.href}
                                className="group relative text-[var(--primary)] text-sm font-thin tracking-widest uppercase no-underline flex flex-col items-start gap-0.5 transition-colors duration-200 hover:text-white px-3"
                            >
                                {/* Label */}
                                <span className="relative z-10">{item.label}</span>

                                {/* underline */}
                                <span className="block h-[1px] w-0 bg-[var(--primary)] group-hover:w-full transition-all duration-300 ease-out" />

                                {/* dot */}
                                <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 " />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="space-x-4">
                <Button variant="outline" size="md">
                    Contacto
                </Button>
            </div>
            
        </nav>
    )
}
export default NavBar;