import aiSystems from "../../content/services/ai-systems.json";
import automation from "../../content/services/automation.json";
import consulting from "../../content/services/consulting.json";
import digitalProducts from "../../content/services/digital-products.json";
import enterpriseFrontend from "../../content/services/enterprise-frontend.json";
import webPlatforms from "../../content/services/web-platforms.json";
import type { Service } from "@/data/site-content";

const rawServices = [
  aiSystems,
  digitalProducts,
  automation,
  enterpriseFrontend,
  webPlatforms,
  consulting,
];

export const cmsServices = rawServices.map((service) => ({
  ...service,
  id: service.serviceId,
})) as unknown as Service[];
