import ips0 from "../../../assets/images/projects/ips/ips-0.webp";
import ips1 from "../../../assets/images/projects/ips/ips-1.webp";
import ips2 from "../../../assets/images/projects/ips/ips-2.webp";
import ips3 from "../../../assets/images/projects/ips/ips-3.webp";
import type { ProjectContent } from "../../types";

// Screenshots taken from production with the user name, customer, NIT,
// address, phone, sales rep, credit limit and agenda notes blurred out.
// Keep it that way if any capture is replaced.
export default {
  title: "IPS — Order Management",
  theme: "light",
  tags: ["dotnet", "vbnet", "sqlserver", "azure"],
  videoBorder: false,
  description:
    "International Parts Service's Order Management System is the internal web application behind the auto parts company's entire sales cycle: sales reps and telemarketing enter orders, credit approves them, billing sends them to World Office, and the warehouse picks and ships them, with returns and cash receipts handled after the sale.<br/><br/>It's a legacy system in production, so I work with precise changes that don't break what already works. In 2026 I did most of its evolution on ASP.NET WebForms (VB.NET) and SQL Server: I redesigned the order status workflow, integrated accounting with World Office and opened an invoice API for external systems.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: ips0,
        alt: "Sign-in page of International Parts Service's Order Management System",
        caption: "Order Management System",
      },
    },
    {
      type: "list",
      props: {
        title: "What I built",
        items: [
          "<b>A new order status workflow</b> (Approved, Picking, Processed, Invoiced, Shipped) with batch steps, bulk shipping from Excel and a dedicated permission per action. In production since November 2026.",
          "<b>World Office integration</b>: cash receipt export with assigned sales rep and catalog accounts, plus a carrier filter when exporting orders.",
          "<b>An invoice API</b> for external systems: header and line items, order number, pagination and API-key authentication.",
          "<b>Returns with evidence</b>: photos stored in Azure Storage and failure logging, plus real-time notifications with <b>SignalR</b>.",
          "<b>A sales agenda</b> with a follow-up report, price and stock review, and a new price scale.",
          "<b>A refreshed interface</b>: unified styles, a new home page, and recommended products and menu adapted to mobile.",
          "<b>Stability and security</b>: fixed a SQL connection leak that exhausted the pool and hardened per-profile permissions.",
        ],
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ips1,
        alt: "Home page with search and recommended products by category",
        caption: "Home and recommendations",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ips2,
        alt: "Order management filtered by status, showing an invoiced order's details",
        caption: "Order management",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: ips3,
        alt: "Sales agenda with an activity calendar, new activity form and the day's activities",
        caption: "Sales agenda",
      },
    },
  ],
} as const satisfies ProjectContent;
