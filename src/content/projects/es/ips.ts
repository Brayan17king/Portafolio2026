import ips0 from "../../../assets/images/projects/ips/ips-0.webp";
import ips1 from "../../../assets/images/projects/ips/ips-1.webp";
import ips2 from "../../../assets/images/projects/ips/ips-2.webp";
import ips3 from "../../../assets/images/projects/ips/ips-3.webp";
import type { ProjectContent } from "../../types";

// Screenshots taken from production with the user name, customer, NIT,
// address, phone, sales rep, credit limit and agenda notes blurred out.
// Keep it that way if any capture is replaced.
export default {
  title: "IPS — Gestión de Pedidos",
  theme: "light",
  tags: ["dotnet", "vbnet", "sqlserver", "azure"],
  videoBorder: false,
  description:
    "El Sistema de Gestión de Pedidos de International Parts Service, empresa de autopartes, es la aplicación web interna que mueve todo su ciclo comercial: el vendedor o telemercadeo registra el pedido, cartera lo autoriza, facturación lo lleva a World Office y bodega lo alista y despacha, con la postventa de devoluciones y recibos de caja.<br/><br/>Es un sistema legacy en producción, así que trabajo con cambios precisos que no rompan lo que ya funciona. En 2026 hice la mayor parte de su evolución sobre ASP.NET WebForms (VB.NET) y SQL Server: rediseñé el flujo de estados del pedido, integré la contabilidad con World Office y abrí una API de facturas para sistemas externos.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: ips0,
        alt: "Inicio de sesión del Sistema de Gestión de Pedidos de International Parts Service",
        caption: "Sistema de Gestión de Pedidos",
      },
    },
    {
      type: "list",
      props: {
        title: "Lo que construí",
        items: [
          "<b>Nuevo flujo de estados del pedido</b> (Aprobado, Alistamiento, Procesado, Facturado, Despachado) con pasos en lote, despacho masivo desde Excel y un permiso propio por acción. En producción desde noviembre de 2026.",
          "<b>Integración con World Office</b>: exportación de recibos de caja con vendedor asignado y cuentas por catálogo, y filtro por transportadora al exportar pedidos.",
          "<b>API de facturas</b> para sistemas externos: cabecera y detalle, número de pedido, paginación y autenticación por API key.",
          "<b>Devoluciones con evidencias</b> fotográficas guardadas en Azure Storage y registro de fallas, y notificaciones en tiempo real con <b>SignalR</b>.",
          "<b>Agenda comercial</b> con informe de seguimiento, revisión de precios y stock, y una nueva escala de precios.",
          "<b>Interfaz renovada</b>: estilos unificados, nueva página de inicio y productos recomendados y menú adaptados a móvil.",
          "<b>Estabilidad y seguridad</b>: corregí una fuga de conexiones SQL que agotaba el pool y endurecí los permisos por perfil.",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ips1,
        alt: "Página de inicio con buscador y productos recomendados por categoría",
        caption: "Inicio y recomendados",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ips2,
        alt: "Gestión de pedidos filtrada por estado, con el detalle de un pedido facturado",
        caption: "Gestión de pedidos",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ips3,
        alt: "Agenda comercial con calendario de actividades, registro de actividad y actividades del día",
        caption: "Agenda comercial",
      },
    },
  ],
} as const satisfies ProjectContent;
