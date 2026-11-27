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
    "Portal PRO is the school management system for the Liceos del Ejército network in Colombia: a single web platform serving 11 schools and nearly 19,000 students, with profiles for principals, registrars, teachers, treasury, transportation and parents. It covers online admissions and enrollment, grades and report cards, billing and receivables, school transportation and communications.<br/><br/>In 2026 I was the lead developer behind its evolution: I redesigned the interface and sign-in, and built complete modules end to end on ASP.NET WebForms, Web API and SQL Server, integrating Google Maps, Firebase, SparkPost and bank payment collection.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: portalpro0,
        alt: "Portal PRO sign-in page with a welcome video and Google sign-in",
        caption: "New sign-in",
      },
    },
    {
      type: "list",
      props: {
        title: "What I built",
        items: [
          "<b>A new interface</b> for the portal and a sign-in page with video, reCAPTCHA v3 and Google sign-in.",
          "<b>Role-based analytics</b>: dashboards for leadership, treasury, coordination, registrars and transportation, with enrollment, receivables and capacity indicators.",
          "<b>School transportation</b>: a dedicated role, routes and trails on Google Maps, a printable route sheet and a route view for parents.",
          "<b>Bulk email</b> segmented by recipient, school and payer, with send simulation and resend protection, redesigned to stay out of spam.",
          "<b>Parent payments</b> through PSE and Bre-B, plus processing of the bank collection file.",
          "<b>The API behind the LE App</b> mobile app (QR student ID, absences and chat) and the <b>Emily</b> chatbot.",
          "Reports for overdue accounts, enrollment PINs and billing indicators, and bulk invoicing with surcharges and discounts.",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: portalpro1,
        alt: "Analytics dashboard with indicators and enrollment charts per school",
        caption: "Role-based analytics",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: portalpro2,
        alt: "School route trail editor on Google Maps",
        caption: "School routes",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: portalpro3,
        alt: "Bulk email form with recipient filters and test send",
        caption: "Bulk email",
      },
    },
  ],
} as const satisfies ProjectContent;
