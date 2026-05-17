
function Mesh(){
    return(
        <>
            {/* __________________________________________ TODO ESTO ES FONDO ___________________________________________ */}
            {/* mesh animado */}
            <div
                style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(220,196,140,0.06) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(220,196,140,0.06) 1px, transparent 1px)
                `,
                backgroundSize: "48px 48px",
                animation: "gridMove 12s linear infinite",
                zIndex: 0,
                }}
            />

            {/* viñeta */}
            <div
                style={{
                position: "absolute",
                inset: 0,
                background: `
                    radial-gradient(ellipse at center, transparent 40%, var(--background) 100%)
                `,
                zIndex: 1,
                pointerEvents: "none",
                }}
            />
            
            {/* Keyframes */}
            <style>{`
                @keyframes gridMove {
                0%   { background-position: 0 0; }
                100% { background-position: 48px 48px; }
                }
                @keyframes glowPulse {
                0%, 100% { opacity: 1; transform: scale(1); }
                50%       { opacity: 0.5; transform: scale(1.15); }
                }
            `}</style>
            {/* __________________________________________ TODO ESTO ES FONDO ___________________________________________ */}
        </>
    )
}

export default Mesh;