
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const imageModules = import.meta.glob("../assets/photos/**/*.{png,jpg,jpeg,webp,avif,gif}", {
    eager: true,
});

const photos = Object.entries(imageModules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => ({
        path,
        src: mod.default,
        alt: ({
            "photo1.webp": "Dato Tovar cantando rap en un escenario al aire libre",
            "photo2.webp": "Dato Tovar utilizando equipo de DJ",
            "photo3.webp": "Dato Tovar con micrófono durante una presentación de rap",
            "photo4.webp": "Dato Tovar interpretando rap en vivo en un festival",
        })[path.split("/").pop()] || "Fotografía de la galería oficial de Dato Tovar",
    }));

function Photos() {
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setSelectedPhoto(null);
            }
        };

        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, []);

    useEffect(() => {
        if (!selectedPhoto) {
            return undefined;
        }

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = originalOverflow;
        };
    }, [selectedPhoto]);

    if (!photos.length) {
        return (
            <div className="w-full py-16 text-center text-[var(--white)]/70">
                Aun no hay fotos en src/assets/photos
            </div>
        );
    }

    return (
        <>
            <section className="w-full">
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-0 [column-fill:_balance]">
                {photos.map((photo) => (
                    <figure
                        key={photo.path}
                        className="group relative mb-4 break-inside-avoid overflow-hidden cursor-zoom-in"
                        onClick={() => setSelectedPhoto(photo)}
                    >
                        <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-black/50 transition-opacity duration-500 group-hover:opacity-0" />
                    </figure>
                ))}
            </div>
            </section>

            {selectedPhoto && createPortal(
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black p-4"
                    onClick={() => setSelectedPhoto(null)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                            setSelectedPhoto(null);
                        }
                    }}
                >
                    <button
                        type="button"
                        aria-label="Cerrar modal"
                        className="absolute right-4 top-4 rounded border border-[var(--primary)] px-3 py-1 text-sm text-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--background)] transition-colors"
                        onClick={() => setSelectedPhoto(null)}
                    >
                        Cerrar
                    </button>

                    <img
                        src={selectedPhoto.src}
                        alt={selectedPhoto.alt}
                        className="max-h-[92vh] w-auto max-w-[96vw] object-contain"
                        onClick={(event) => event.stopPropagation()}
                    />
                </div>,
                document.body,
            )}
        </>
    );
}

export default Photos;