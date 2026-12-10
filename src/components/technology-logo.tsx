import {
  siDocker,
  siExpress,
  siFramer,
  siLaravel,
  siNodedotjs,
  siOdoo,
  siPostgresql,
  siReact,
  siTailwindcss,
  siTanstack,
  siThreedotjs,
  siTypescript,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";

const technologyIcons: Record<string, SimpleIcon> = {
  "React 18": siReact,
  React: siReact,
  TypeScript: siTypescript,
  Express: siExpress,
  "Node.js": siNodedotjs,
  "Odoo 18": siOdoo,
  Odoo: siOdoo,
  PostgreSQL: siPostgresql,
  WordPress: siWordpress,
  Laravel: siLaravel,
  "TanStack Query": siTanstack,
  "Three.js": siThreedotjs,
  "Tailwind CSS": siTailwindcss,
  "Framer Motion": siFramer,
  Docker: siDocker,
};

export function TechnologyLogo({ technology, className = "size-4" }: { technology: string; className?: string }) {
  const icon = technologyIcons[technology];

  if (!icon) {
    return (
      <span aria-hidden="true" className={`grid place-items-center font-mono text-[8px] font-semibold ${className}`}>
        {"</>"}
      </span>
    );
  }

  const color = icon.hex === "000000" ? "#f5f5f5" : `#${icon.hex}`;

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ color }}
    >
      <path d={icon.path} />
    </svg>
  );
}
