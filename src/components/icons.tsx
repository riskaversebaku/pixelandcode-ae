type IconProps = {
  name:
    | "arrow"
    | "arrow-up"
    | "ai"
    | "product"
    | "automation"
    | "platform"
    | "quality"
    | "cloud"
    | "spark"
    | "code"
    | "check"
    | "quote";
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  const common = {
    className: className ?? "h-4 w-4 shrink-0",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    );
  }

  if (name === "arrow-up") {
    return (
      <svg {...common}>
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    );
  }

  if (name === "ai") {
    return (
      <svg {...common}>
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    );
  }

  if (name === "product") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18M8 4v5M8 14h5M8 17h3" />
      </svg>
    );
  }

  if (name === "automation") {
    return (
      <svg {...common}>
        <path d="M7 7h10v10H7zM4 7h3M17 7h3M7 4v3M17 4v3M7 17v3M17 17v3M4 17h3M17 17h3" />
        <path d="m10 12 1.5 1.5L15 10" />
      </svg>
    );
  }

  if (name === "platform") {
    return (
      <svg {...common}>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </svg>
    );
  }

  if (name === "quality") {
    return (
      <svg {...common}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    );
  }

  if (name === "cloud") {
    return (
      <svg {...common}>
        <path d="M7 18h10a4 4 0 0 0 .8-7.9A6 6 0 0 0 6.2 9 4.5 4.5 0 0 0 7 18Z" />
        <path d="m9 13 3 3 3-3M12 11v5" />
      </svg>
    );
  }

  if (name === "code") {
    return (
      <svg {...common}>
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
      </svg>
    );
  }

  if (name === "check") {
    return (
      <svg {...common}>
        <path d="m5 12 4 4L19 6" />
      </svg>
    );
  }

  if (name === "quote") {
    return (
      <svg {...common}>
        <path d="M9 11H5.5A1.5 1.5 0 0 1 4 9.5v-2A1.5 1.5 0 0 1 5.5 6H8a1 1 0 0 1 1 1v5.5A3.5 3.5 0 0 1 5.5 16M20 11h-3.5a1.5 1.5 0 0 1-1.5-1.5v-2A1.5 1.5 0 0 1 16.5 6H19a1 1 0 0 1 1 1v5.5a3.5 3.5 0 0 1-3.5 3.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    </svg>
  );
}
