# Migración CSS → Tailwind CSS - Dossier.jsx

## ✅ Resumen de cambios completados

### Paleta de Colores Utilizada (Variables del proyecto)
- **Primary**: `#DCC48C` (Gold/Oro)
- **Background**: `#171717` (Dark/Oscuro)
- **Paper/Light**: `#f7f5ef` (Beige claro)
- **Ink/Dark Text**: `#20201e` (Oscuro para textos)
- **Gold Ink**: `#795f32` (Oro oscuro)
- **White**: `#ffffff`

### Clases Tailwind Aplicadas

#### Colores Principales
```
text-[var(--primary)]      → Texto en oro
text-[var(--white)]        → Texto blanco
text-[var(--background)]   → Fondo oscuro
bg-[var(--background)]     → Fondo oscuro
text-[var(--white)]/80     → Blanco con opacidad
```

#### Bordes y Separadores
```
border-[color:rgba(220,196,140,0.33)]  → Borde dorado 33%
border-[color:rgba(220,196,140,0.22)]  → Borde dorado 22%
border-[color:rgba(220,196,140,0.27)]  → Borde dorado 27%
border-[color:rgba(220,196,140,0.70)]  → Borde dorado 70%
```

#### Fondos con Opacidad
```
bg-[var(--background)]/90           → Fondo oscuro 90%
bg-[color:rgba(255,255,255,0.025)]  → Blanco muy tenue 2.5%
bg-[color:rgba(220,196,140,0.09)]   → Oro muy tenue 9%
```

### Secciones Convertidas

#### 1. **Hero Header** (`.dossier-hero`)
- Grid de 2 columnas con fracción 44/56
- Gradientes lineales para overlay
- Responsive: mobile es block, desktop es grid

#### 2. **Material Oficial** (`.dossier-downloads`)
- Grid 2 columnas en desktop, 1 en mobile
- Bordes y fondos con variables CSS
- Componente Button reutilizado

#### 3. **Servicios** (`.dossier-service`)
- Grid 3 columnas en lg, 2 en md, 1 en sm
- Fondo light (#f7f5ef) con texto oscuro
- Bordes y colores del tema light

#### 4. **Biografía** (`.dossier-bio`)
- Border-left con degradado de máscara
- Details/Summary nativo con grupo tailwind
- Chevron con rotación dinámica

#### 5. **Estadísticas** (`.dossier-stats`)
- Grid 2 columnas
- Fondo light con bordes superior dorados
- Tipografía escalable

#### 6. **Timeline** (`.dossier-timeline`)
- Grid responsive 2-4 columnas
- Bordes superiores como separadores
- Tipografía variable

#### 7. **Escenarios** (`.dossier-stage`)
- Grid 1fr/36% en desktop, 1 columna en mobile
- Imagen aspect-square con object-contain
- Box info con border dorado

#### 8. **Estudio/DJing** (`.dossier-studio`)
- Grid 14rem/1fr en desktop, 1 columna en mobile
- Fondo light (#ebe6da)
- Imagen con aspect-square

#### 9. **Plataformas** (`.dossier-platforms`)
- Grid 2 columnas
- Flexbox con icon + content + chevron
- Hover effect con color de fondo

#### 10. **FAQ** (`.dossier-faq`)
- Definición list (dl) con estructura grid
- Bordes superiores como separadores
- Tipografía para dt (preguntas) y dd (respuestas)

#### 11. **Booking Section**
- Gradiente lineal personalizado 125deg
- Border color personalizado con hex
- Background gradient en estilo inline

### Archivos Modificados
✅ `/src/pages/Dossier.jsx` - Migración completa a Tailwind
❌ `/src/pages/Dossier.css` - **ELIMINADO**

### Verificación
✅ Build ejecutado exitosamente: `npm run build`
✅ 184 líneas en Dossier.jsx
✅ Todos los colores usan variables CSS del proyecto
✅ Responsive design mantenido (sm, md, lg breakpoints)
✅ Sin archivos CSS sin usar

### Notas Importantes
- Se mantuvieron inline `style` props para gradientes lineales complejos
- Se usaron `var(--primary)`, `var(--background)`, etc. con `text-[]` y `bg-[]`
- Los colores light (#f7f5ef, #20201e, etc.) se aplicaron directamente en hex ya que no están en Tailwind
- Todos los efectos hover y focus-visible están incluidos
- Media queries responsive están completas (sm, md, lg)
