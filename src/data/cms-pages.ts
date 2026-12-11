import about from "../../content/pages/about.json";
import aiEngineering from "../../content/pages/ai-engineering.json";
import articles from "../../content/pages/articles.json";
import contact from "../../content/pages/contact.json";
import enterpriseEngineering from "../../content/pages/enterprise-engineering.json";
import home from "../../content/pages/home.json";
import portfolio from "../../content/pages/portfolio.json";
import services from "../../content/pages/services.json";
import softwareDevelopment from "../../content/pages/software-development.json";

export const cmsPages = {
  home,
  about,
  contact,
  aiEngineering,
  softwareDevelopment,
  enterpriseEngineering,
  services,
  portfolio,
  articles,
} as const;

export type CapabilityPageContent = typeof cmsPages.aiEngineering;
