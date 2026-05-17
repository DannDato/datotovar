import { useState, useEffect } from "react";

const navItems = [
  {
    id: "main",
    label: "Home",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="1" y="1" width="7.5" height="7.5" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="11.5" y="1" width="7.5" height="7.5" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="1" y="11.5" width="7.5" height="7.5" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="11.5" y="11.5" width="7.5" height="7.5" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
    href: "#main",
    anchor: true,
  },
  {
    id: "bio",
    label: "BIO",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="6.5" r="3.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M2 18c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    href: "#bio",
    anchor: true,
  },
  {
    id: "socials",
    label: "SOCIALS",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="15.5" cy="4.5" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="4.5" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="15.5" cy="15.5" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M7 11.2l6 2.8M13 6.2L7 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    href: "/socials",
    anchor: false,
  },
  {
    id: "shop",
    label: "SHOP",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M2 2h2l2.5 9.5h9L18 5H6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="8.5" cy="17" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="15.5" cy="17" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
    href: "/shop",
    anchor: false,
  },
];

export default function SideBar({ avatarSrc }) {
  const [hovered, setHovered] = useState(null);
  const [activeAnchor, setActiveAnchor] = useState("main");

  // Detecta qué sección está visible con IntersectionObserver
  useEffect(() => {
    const anchors = navItems
      .filter((i) => i.anchor)
      .map((i) => i.id);

    const observers = [];

    anchors.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveAnchor(id);
        },
        { threshold: 0.5 } // se activa cuando el 50% de la sección es visible
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const itemStyles = (item) => {
    const isActive = item.anchor
      ? activeAnchor === item.id
      : window.location.pathname === item.href;
    const isHov = hovered === item.id;

    return {
      color: isActive
        ? "var(--primary)"
        : isHov
        ? "rgba(220,196,140,0.7)"
        : "rgba(215,229,228,0.35)",
      isActive,
      isHov,
    };
  };

  return (
    <aside
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "100dvh",
        width: "72px",
        backgroundColor: "var(--background)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRight: "1px solid rgba(80,80,80,0.35)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        zIndex: 10,
      }}
    >
      <nav style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
      }}>
        {navItems.map((item) => {
          const { color, isActive, isHov } = itemStyles(item);
          const Tag = item.anchor ? "a" : "a"; // ambos son <a>, anchor usa href="#id", ruta usa href="/ruta"

          return (
            <Tag
              key={item.id}
              href={item.href}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                width: "100%",
                padding: "18px 0",
                textDecoration: "none",
                position: "relative",
                color,
                transition: "color 0.2s ease",
                cursor: "pointer",
              }}
            >
              {/* Active indicator */}
              <div style={{
                position: "absolute",
                left: 0,
                top: "50%",
                transform: "translateY(-50%)",
                width: "3px",
                height: isActive ? "32px" : "0px",
                backgroundColor: "var(--primary)",
                borderRadius: "0 2px 2px 0",
                transition: "height 0.25s cubic-bezier(0.4,0,0.2,1)",
                boxShadow: isActive ? "0 0 8px rgba(220,196,140,0.5)" : "none",
              }} />

              {isActive && (
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to right, rgba(220,196,140,0.07), transparent)",
                  pointerEvents: "none",
                }} />
              )}

              <span style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.2s ease",
                transform: isHov && !isActive ? "translateY(-1px)" : "none",
              }}>
                {item.icon}
              </span>

              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "9px",
                fontWeight: "700",
                letterSpacing: "0.12em",
                lineHeight: 1,
              }}>
                {item.label}
              </span>
            </Tag>
          );
        })}
      </nav>

      {/* Avatar */}
      <div style={{ padding: "16px 0 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt="Profile"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "1px solid rgba(220,196,140,0.4)",
              boxShadow: "0 0 10px rgba(220,196,140,0.12)",
            }}
          />
        ) : (
          <div style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            border: "1px solid rgba(220,196,140,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(220,196,140,0.5)",
            fontSize: "14px",
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: "600",
          }}>
            D
          </div>
        )}
      </div>
    </aside>
  );
}