import agentReliabilityLab from "../../content/projects/agent-reliability-lab.json";
import aiAgentAutomationPlatform from "../../content/projects/ai-agent-automation-platform.json";
import colonnadeInsurance from "../../content/projects/colonnade-insurance.json";
import drivvnStellantis from "../../content/projects/drivvn-stellantis.json";
import dvdRentalSystem from "../../content/projects/dvd-rental-system.json";
import enterpriseReactPlatform from "../../content/projects/enterprise-react-platform.json";
import estateIntelligence from "../../content/projects/estate-intelligence.json";
import novartisFinancialPlatform from "../../content/projects/novartis-financial-platform.json";
import pandoraStylingStudio from "../../content/projects/pandora-styling-studio.json";
import propertyops from "../../content/projects/propertyops.json";
import questerlandReservationPlatform from "../../content/projects/questerland-reservation-platform.json";
import testCrud from "../../content/projects/test-crud.json";
import usersWidget from "../../content/projects/users-widget.json";
import type { Project } from "@/data/site-content";

const rawProjects = [
  agentReliabilityLab,
  aiAgentAutomationPlatform,
  colonnadeInsurance,
  drivvnStellantis,
  dvdRentalSystem,
  enterpriseReactPlatform,
  estateIntelligence,
  novartisFinancialPlatform,
  pandoraStylingStudio,
  propertyops,
  questerlandReservationPlatform,
  testCrud,
  usersWidget,
];

export const cmsProjects = rawProjects as unknown as Project[];

export function getCmsProject(slug: string) {
  return cmsProjects.find((project) => project.slug === slug);
}
