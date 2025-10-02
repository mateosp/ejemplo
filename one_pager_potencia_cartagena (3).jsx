import { Card, CardContent } from "./components/ui/card";
import {
  BarChart2,
  MapPin,
  Users,
  Megaphone,
  CalendarDays,
  CheckCircle2,
  Database,
  GitBranch,
  Bell,
  LayoutTemplate,
  ClipboardList,
  Wrench,
  HardHat,
  Landmark,
  FileBarChart2,
  Camera,
  BookOpen,
} from "lucide-react";

/**
 * ✨ ONE-PAGER POTENCIA (Editable por DATA + THEME)
 * -------------------------------------------------
 * 👉 Para editar textos, bullets y colores, SOLO cambia los objetos THEME y DATA.
 * 👉 El layout no se toca. Así evitamos romper el diseño.
 */

// ===== THEME (Colores Potencia y assets) =====
const THEME = {
  azul: "#262C60", // primario serio
  verde: "#009F98", // acento institucional
  grafito: "#0F1115", // negro suave para textos fuertes
  grisFondo: "#F4F6FA", // fondo neutro de tarjetas
};

// ===== DATA (TODO el contenido editable) =====
const DATA = {
  titulo: "Sistema Integral de Gerencia de Obras – Cartagena",
  subtitulo:
    "Plataforma tecnológica y humana para proyectos de infraestructura del Distrito. Organiza la información por obra y frentes de obra, estandariza flujos con contratistas e interventores y le permite al Alcalde seguir, decidir y comunicar con oportunidad.",

  // 1) ¿Qué hace la herramienta (en obra)?
  features: [
    { icon: Database, title: "Integra información de obras", body: "Planeación, ejecución, presupuesto y permisos en un solo tablero." },
    { icon: BarChart2, title: "Seguimiento en tiempo real", body: "Avance físico vs. planeado y ejecución financiera por frente de obra." },
    { icon: GitBranch, title: "Resolución de problemas", body: "Cuellos de botella con responsable, fecha límite y escalamiento a comité." },
    { icon: Users, title: "Facilita los comités de obra", body: "Agenda estándar, acuerdos, minutas y trazabilidad semanal." },
    { icon: Megaphone, title: "Identifica hitos y alertas", body: "Próximos hitos, riesgos y visitas sugeridas del Alcalde." },
  ],

  // 2) Alcance – Componentes (2 meses)
  componentes: {
    A: {
      titulo: "Componente A – Tableros y Datos de Obra",
      bullets: [
        "Tablero de ejecución de obra por frente/ítem: físico vs. planeado y financiero.",
        "Línea de tiempo de proyectos con hitos (inicio, cierres, entregas).",
        "Tablero de cofinanciaciones (radicaciones, convenios, CONPES, estado).",
        "Geo de obras y frentes con evidencia fotográfica.",
        "Plantillas BI (Power BI / Data Studio) y fichas estándar de proyecto.",
      ],
    },
    B: {
      titulo: "Componente B – Rutinas de Obra y Formación",
      bullets: [
        "Capacitación práctica a equipo distrital, contratistas e interventores.",
        "Diseño de comités de obra (agenda, acuerdos, lista de chequeo).",
        "Secretaría técnica inicial para puesta en marcha y adopción.",
      ],
    },
    C: {
      titulo: "Componente C – Comunicación de Hitos en Obra",
      bullets: [
        "Agenda de hitos por obra y frente (cortes, cierres, inauguraciones).",
        "Alertas automáticas para equipo de comunicaciones.",
        "Guías de mensaje alineadas con ‘lo prometido es deuda’.",
      ],
    },
  },

  // 3) Este sistema permitirá (beneficios)
  permitira: [
    { icon: Wrench, color: "azul", title: "Control de frentes de obra", body: "Tramos, ítems y actividades críticas con semáforos." },
    { icon: BarChart2, color: "verde", title: "Ejecución físico‑financiera sincronizada", body: "Curvas S, facturación vs. presupuesto y proyecciones." },
    { icon: GitBranch, color: "rojo", title: "Solución oportuna de problemas", body: "Alertas con responsable y fecha límite; escalamiento a comité." },
    { icon: Megaphone, color: "dorado", title: "Hitos de gestión y comunicación", body: "Cortes, entregas e inauguraciones con fecha y mensaje." },
  ],

  // 4) Cronograma (2 meses)
  cronograma: {
    mes1: "Taller con gabinete · Diagnóstico de flujos · Diseño de estructura de datos y fichas de obra.",
    mes2: "Tableros operativos (BI) por obra y frente · Geo y línea de tiempo · Capacitación inicial · Puesta en marcha de comités.",
  },

  // 5) Productos clave en 60 días (textos estilo tarjetas de referencia)
  productos: [
    { icon: ClipboardList, color: "azul", title: "Diagnóstico y Flujos Actuales", body: "Mapeo de reportes, organigramas, responsabilidades y formatos existentes." },
    { icon: GitBranch, color: "dorado", title: "Propuesta de Nuevo Flujo", body: "Diagrama optimizado para implementar A, B y C; incluye nuevos roles y responsabilidades." },
    { icon: BarChart2, color: "dorado", title: "Tablero de Seguimiento de Obras", body: "Dashboard físico–financiero para obras emblemáticas: ejecución, contratación y estudios adjudicados." },
    { icon: MapPin, color: "azul", title: "Geo-referenciación de Obras", body: "Mapa interactivo de intervenciones conectado a cada tablero de avance." },
    { icon: LayoutTemplate, color: "azul", title: "Diseño de Plantillas de Tableros", body: "Archivos técnicos (.pbix u otros) para ejecución, cronograma general y cofinanciaciones." },
    { icon: BookOpen, color: "verde", title: "Capacitación y Transferencia", body: "Sesiones con cronograma, contenidos, manuales de usuario y materiales didácticos." },
    { icon: Users, color: "verde", title: "Rutinas de Comités", body: "Guías de funcionamiento: agendas modelo, minutas y listas de chequeo." },
    { icon: Bell, color: "dorado", title: "Herramienta de Alertas Comunicacionales", body: "Notifica fechas de conclusión previstas, plazos críticos y demoras para ajustar la agenda pública." },
    { icon: CheckCircle2, color: "azul", title: "Informe de Cierre", body: "Resultados, lecciones aprendidas y recomendaciones para la sostenibilidad del sistema." },
  ],
};

// ===== Helpers =====
const colorMap = {
  azul: THEME.azul,
  verde: THEME.verde,
  grafito: THEME.grafito,
  rojo: "#B0102D",
  dorado: "#C58F00",
};

function SectionTitle({ children, color = THEME.azul, center = false }) {
  return (
    <h2
      className={`text-xl font-semibold mb-6 ${center ? "text-center" : ""}`}
      style={{ color }}
    >
      {children}
    </h2>
  );
}

function ItemCard({
  icon: Icon,
  title,
  body,
  tone = "white",
  titleColor = THEME.azul,
  center = false,
}) {
  return (
    <Card className={`rounded-2xl shadow-md border ${tone === "soft" ? "bg-gray-50" : "bg-white"} border-gray-200`}>
      <CardContent className={`p-5 ${center ? "text-center" : ""}`}>
        {Icon && <Icon className={`w-6 h-6 ${center ? "mx-auto mb-2" : "mr-2 mb-2"}`} style={{ color: titleColor }} />}
        <div className="text-base font-semibold" style={{ color: titleColor }}>
          {title}
        </div>
        <div className="text-sm text-gray-700 mt-1">{body}</div>
      </CardContent>
    </Card>
  );
}

export default function OnePagerPotenciaCartagena() {
  return (
    <div className="p-10 min-h-screen" style={{ backgroundColor: "#ffffff" }}>
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold" style={{ color: THEME.azul }}>
          {DATA.titulo}
        </h1>
        <p className="mt-3 text-base max-w-4xl mx-auto" style={{ color: THEME.grafito }}>
          {DATA.subtitulo}
        </p>
      </header>

      {/* 1) Qué hace la herramienta (en obra) */}
      <section className="mb-12">
        <SectionTitle color={THEME.verde} center>
          Una herramienta para facilitar el seguimiento de proyectos de infraestructura en ciudades en crecimiento
        </SectionTitle>
        <div className="grid md:grid-cols-5 gap-4">
          {DATA.features.map((f, idx) => (
            <ItemCard key={idx} icon={f.icon} title={f.title} body={f.body} titleColor={THEME.azul} />
          ))}
        </div>
      </section>

      {/* 2) Alcance – Componentes (estilo serio) */}
      <section className="mb-12">
        <SectionTitle color={THEME.azul} center>Alcance de la Propuesta (2 meses)</SectionTitle>
        <p className="text-sm text-gray-700 max-w-3xl mx-auto -mt-4 mb-6 text-center">
          En <strong>2 meses</strong> trabajamos en <strong>tres componentes</strong> (A: Tableros y Datos, B: Rutinas y Formación, C: Comunicación de Hitos) para dejar el sistema funcionando.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Componente A */}
          <Card className="rounded-2xl shadow-lg border border-gray-200" style={{ backgroundColor: THEME.grisFondo }}>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <FileBarChart2 className="w-6 h-6" style={{ color: THEME.azul }} />
                <h3 className="text-lg font-semibold" style={{ color: THEME.azul }}>{DATA.componentes.A.titulo}</h3>
              </div>
              <ul className="text-sm text-gray-800 space-y-1 list-disc pl-5">
                {DATA.componentes.A.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          {/* Componente B */}
          <Card className="rounded-2xl shadow-lg border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <HardHat className="w-6 h-6" style={{ color: THEME.verde }} />
                <h3 className="text-lg font-semibold" style={{ color: THEME.verde }}>{DATA.componentes.B.titulo}</h3>
              </div>
              <ul className="text-sm text-gray-800 space-y-1 list-disc pl-5">
                {DATA.componentes.B.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          {/* Componente C */}
          <Card className="rounded-2xl shadow-lg border border-gray-200" style={{ backgroundColor: THEME.grisFondo }}>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <Megaphone className="w-6 h-6" style={{ color: colorMap.dorado }} />
                <h3 className="text-lg font-semibold" style={{ color: THEME.grafito }}>{DATA.componentes.C.titulo}</h3>
              </div>
              <ul className="text-sm text-gray-800 space-y-1 list-disc pl-5">
                {DATA.componentes.C.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3) Este sistema permitirá (más visual) */}
      <section className="mb-12">
        <SectionTitle color={THEME.verde} center>Este sistema tecnológico y humano permitirá</SectionTitle>
        <div className="grid md:grid-cols-4 gap-6">
          {DATA.permitira.map((p, i) => (
            <Card key={i} className="rounded-2xl shadow-md text-center">
              <CardContent className="p-6">
                {p.icon && (
                  <p.icon className="w-10 h-10 mx-auto mb-3" style={{ color: colorMap[p.color] }} />
                )}
                <div className="text-sm font-semibold" style={{ color: colorMap[p.color] }}>{p.title}</div>
                <div className="text-xs text-gray-600">{p.body}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 4) Cronograma – 2 meses */}
      <section className="mb-12">
        <SectionTitle color={THEME.azul} center>
          Cronograma – 2 meses
        </SectionTitle>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <Card className="rounded-2xl shadow-lg border border-gray-100">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <CalendarDays className="w-5 h-5" style={{ color: THEME.azul }} />
                <h3 className="font-semibold" style={{ color: THEME.azul }}>Mes 1</h3>
              </div>
              <p className="text-sm text-gray-700">{DATA.cronograma.mes1}</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow-lg border border-gray-100">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5" style={{ color: THEME.verde }} />
                <h3 className="font-semibold" style={{ color: THEME.verde }}>Mes 2</h3>
              </div>
              <p className="text-sm text-gray-700">{DATA.cronograma.mes2}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 5) Productos clave en 60 días */}
      <section className="mb-8">
        <SectionTitle color={THEME.azul} center>
          ¿Qué le dejamos a la Alcaldía en 60 días?
        </SectionTitle>
        <div className="grid md:grid-cols-3 gap-6">
          {DATA.productos.map((p, i) => (
            <ItemCard
              key={i}
              icon={p.icon}
              title={p.title}
              body={p.body}
              titleColor={colorMap[p.color]}
              tone={i % 2 === 0 ? "soft" : "white"}
            />
          ))}
        </div>
      </section>

      {/* Footer sin logo */}
      <div className="mt-10" />
    </div>
  );
}
