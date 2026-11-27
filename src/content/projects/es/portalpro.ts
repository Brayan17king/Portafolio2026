import portalpro0 from "../../../assets/images/projects/portalpro/portalpro-0.webp";
import portalpro1 from "../../../assets/images/projects/portalpro/portalpro-1.webp";
import portalpro2 from "../../../assets/images/projects/portalpro/portalpro-2.webp";
import portalpro3 from "../../../assets/images/projects/portalpro/portalpro-3.webp";
import type { ProjectContent } from "../../types";

// Screenshots taken from production with the account name, KPI figures and
// route addresses blurred out. Keep it that way if any capture is replaced.
export default {
  title: "Portal PRO",
  theme: "dark",
  tags: ["dotnet", "csharp", "sqlserver", "firebase"],
  videoBorder: false,
  description:
    "Portal PRO es el sistema de gestión escolar de la red de Liceos del Ejército: una sola plataforma web para 11 liceos y cerca de 19.000 estudiantes, con perfiles para rectoría, secretaría, docentes, tesorería, transporte y acudientes. Cubre admisiones y matrículas en línea, notas y boletines, facturación y cartera, transporte escolar y comunicaciones.<br/><br/>En 2026 fui el desarrollador principal de su evolución: renové la interfaz y el inicio de sesión, y construí módulos completos de punta a punta sobre ASP.NET WebForms, Web API y SQL Server, integrando Google Maps, Firebase, SparkPost y el recaudo bancario.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: portalpro0,
        alt: "Inicio de sesión de Portal PRO con video de bienvenida e inicio con Google",
        caption: "Nuevo inicio de sesión",
      },
    },
    {
      type: "list",
      props: {
        title: "Lo que construí",
        items: [
          "<b>Nueva interfaz</b> del portal y login con video, reCAPTCHA v3 e inicio de sesión con Google.",
          "<b>Analítica por rol</b>: tableros para dirección, tesorería, coordinación, secretaría y transporte con indicadores de matrícula, cartera y cupos.",
          "<b>Transporte escolar</b>: rol propio, rutas y trayectos sobre Google Maps, hoja de recorrido imprimible y vista de la ruta para el acudiente.",
          "<b>Correo masivo</b> segmentado por destinatario, liceo y responsable de pago, con simulación de envío y protección contra reenvíos, rediseñado para no caer en spam.",
          "<b>Pagos del acudiente</b> por PSE y Bre-B, y procesamiento del archivo de recaudo bancario.",
          "<b>API para la app móvil</b> LE App (carné digital con QR, inasistencias y chat) y el chatbot <b>Emily</b>.",
          "Reportes de morosos, pines e indicadores de facturación, y facturación masiva con recargos y descuentos.",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: portalpro1,
        alt: "Tablero de Analítica con indicadores y gráficas de matrícula por liceo",
        caption: "Analítica por rol",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: portalpro2,
        alt: "Editor de trayectos de ruta escolar sobre Google Maps",
        caption: "Rutas escolares",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: portalpro3,
        alt: "Formulario de correo masivo con filtros de destinatarios y envío de prueba",
        caption: "Correo masivo",
      },
    },
  ],
} as const satisfies ProjectContent;
