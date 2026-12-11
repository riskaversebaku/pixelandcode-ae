import { defineConfig, type TinaField } from "tinacms";

const textarea = "textarea";

const localeStringFields = ({
  component,
  list = false,
  required,
}: {
  component?: "text" | "textarea";
  list?: boolean;
  required: boolean;
}): TinaField[] => [
  {
    type: "string",
    name: "ar",
    label: "Arabic",
    list,
    required,
    ui: component ? { component } : undefined,
  },
  {
    type: "string",
    name: "en",
    label: "English",
    list,
    required,
    ui: component ? { component } : undefined,
  },
];

const localizedText = (
  name: string,
  label: string,
  component?: "text" | "textarea",
  required = true,
): TinaField => ({
  type: "object",
  name,
  label,
  required,
  fields: localeStringFields({ component, required }),
});

const localizedList = (
  name: string,
  label: string,
  required = true,
): TinaField => ({
  type: "object",
  name,
  label,
  required,
  fields: localeStringFields({ list: true, required }),
});

const localizedBody = (
  name: string,
  label: string,
  required: boolean,
): TinaField => ({
  type: "rich-text",
  name,
  label,
  required,
  overrides: {
    headingLevels: ["h2", "h3", "h4"],
  },
});

const plainText = (
  name: string,
  label: string,
  component?: "text" | "textarea",
  required = true,
): TinaField => ({
  type: "string",
  name,
  label,
  required,
  ui: component ? { component } : undefined,
});

const seoFields = (): TinaField => ({
  type: "object",
  name: "seo",
  label: "SEO and AI discovery",
  required: true,
  fields: [
    localizedText("title", "SEO title"),
    localizedText("description", "SEO description", textarea),
    localizedList("keywords", "Keywords"),
    localizedText("focusPhrase", "Primary search phrase"),
    localizedText("aiSummary", "AI retrieval summary", textarea),
    localizedText("socialTitle", "Social title", undefined, false),
    localizedText(
      "socialDescription",
      "Social description",
      textarea,
      false,
    ),
    {
      type: "image",
      name: "socialImage",
      label: "Social sharing image",
      required: false,
      accept: "image",
    },
    localizedText("socialImageAlt", "Social image alt text", textarea, false),
    {
      type: "string",
      name: "canonicalPath",
      label: "Canonical path",
      required: false,
      description: "Use the Arabic path; locale prefixes are added automatically.",
    },
    {
      type: "boolean",
      name: "noIndex",
      label: "Exclude from search indexing",
    },
    {
      type: "string",
      name: "schemaType",
      label: "Structured data type",
      required: false,
      options: [
        { label: "Web page", value: "WebPage" },
        { label: "About page", value: "AboutPage" },
        { label: "Contact page", value: "ContactPage" },
        { label: "Collection page", value: "CollectionPage" },
        { label: "Service page", value: "Service" },
        { label: "Article", value: "Article" },
        { label: "Creative work", value: "CreativeWork" },
        { label: "Software application", value: "SoftwareApplication" },
      ],
    },
    {
      type: "string",
      name: "changeFrequency",
      label: "Sitemap change frequency",
      required: false,
      options: [
        { label: "Always", value: "always" },
        { label: "Hourly", value: "hourly" },
        { label: "Daily", value: "daily" },
        { label: "Weekly", value: "weekly" },
        { label: "Monthly", value: "monthly" },
        { label: "Yearly", value: "yearly" },
        { label: "Never", value: "never" },
      ],
    },
    {
      type: "number",
      name: "priority",
      label: "Sitemap priority (0–1)",
      required: false,
    },
  ],
});

const projectFields: TinaField[] = [
  {
    type: "string",
    name: "slug",
    label: "Slug",
    required: true,
    uid: true,
    description: "Stable URL identifier. Changing this changes the project URL.",
  },
  {
    type: "string",
    name: "kind",
    label: "Project type",
    required: true,
    options: [
      { label: "Case study", value: "case-study" },
      { label: "Open source", value: "open-source" },
    ],
  },
  {
    type: "boolean",
    name: "featured",
    label: "Featured",
    required: true,
  },
  {
    type: "boolean",
    name: "showDemo",
    label: "Show interactive preview",
  },
  {
    type: "string",
    name: "demoKey",
    label: "Interactive preview",
    required: true,
    options: [
      { label: "Booking", value: "booking" },
      { label: "Bracelet configurator", value: "bracelet" },
      { label: "Vehicle comparison", value: "vehicle-compare" },
      { label: "Finance period", value: "finance-period" },
      {
        label: "Enterprise finance dashboard",
        value: "enterprise-finance-dashboard",
      },
      { label: "Insurance coverage", value: "insurance-cover" },
      { label: "Component system", value: "component-system" },
      { label: "Agent trace", value: "agent-trace" },
      { label: "Property approval", value: "property-approval" },
      { label: "Property portfolio", value: "property-portfolio" },
      { label: "Reliability lab", value: "reliability-lab" },
      { label: "Users widget", value: "users-widget" },
      { label: "CRUD fixture", value: "crud" },
      { label: "DVD rental", value: "dvd-rental" },
    ],
  },
  localizedText("demoTask", "Preview task", textarea, false),
  {
    type: "string",
    name: "year",
    label: "Year",
    required: true,
  },
  localizedText("category", "Category"),
  {
    type: "string",
    name: "client",
    label: "Client or organisation",
    required: true,
  },
  {
    type: "string",
    name: "brandMark",
    label: "Selected-work mark",
    required: false,
  },
  {
    type: "string",
    name: "brandLabel",
    label: "Selected-work brand label",
    required: false,
  },
  localizedText("attribution", "Attribution", textarea, false),
  localizedText("title", "Title"),
  localizedText("summary", "Summary", textarea),
  localizedText("description", "Description", textarea),
  seoFields(),
  localizedText("aiIntegration", "AI integration status", textarea, false),
  {
    type: "object",
    name: "caseStudy",
    label: "Case study",
    required: false,
    fields: [
      localizedText("context", "Context", textarea),
      localizedText("challenge", "Challenge", textarea),
      localizedText("solution", "Solution", textarea),
    ],
  },
  {
    type: "object",
    name: "architecture",
    label: "Architecture",
    list: true,
    ui: {
      itemProps: (item) => ({
        label:
          item?.name?.en ??
          item?.name?.ar ??
          "Architecture item",
      }),
    },
    fields: [
      localizedText("name", "Layer name"),
      localizedText("description", "Layer description", textarea),
    ],
  },
  localizedList("highlights", "Highlights"),
  {
    type: "string",
    name: "stack",
    label: "Technology stack",
    list: true,
    required: true,
  },
  {
    type: "image",
    name: "image",
    label: "Project image",
    required: false,
    accept: "image",
  },
  localizedText("imageAlt", "Image alt text", textarea),
  {
    type: "string",
    name: "imageKind",
    label: "Image classification",
    required: false,
    options: [
      { label: "Production", value: "production" },
      { label: "Reference", value: "reference" },
      { label: "Concept", value: "concept" },
      { label: "Contribution", value: "contribution" },
      { label: "Preview", value: "preview" },
    ],
  },
  {
    type: "string",
    name: "externalUrl",
    label: "External or live URL",
    required: false,
  },
  localizedText("externalLabel", "External link label", undefined, false),
  {
    type: "string",
    name: "repositoryUrl",
    label: "Repository URL",
    required: false,
  },
  {
    type: "string",
    name: "visual",
    label: "Visual style",
    required: true,
    options: [
      { label: "Pandora", value: "pandora" },
      { label: "Questerland", value: "questerland" },
      { label: "Automotive", value: "automotive" },
      { label: "Finance", value: "finance" },
      { label: "Insurance", value: "insurance" },
      { label: "Platform", value: "platform" },
      { label: "AI", value: "ai" },
      { label: "Lab", value: "lab" },
      { label: "Widget", value: "widget" },
      { label: "CRUD", value: "crud" },
      { label: "DVD", value: "dvd" },
      { label: "Property operations", value: "property-ops" },
      { label: "Estate intelligence", value: "estate-intelligence" },
    ],
  },
];

const articleFields: TinaField[] = [
  {
    type: "string",
    name: "slug",
    label: "Slug",
    required: true,
    uid: true,
    description: "Stable URL identifier. Changing this changes the article URL.",
  },
  localizedText("title", "Title"),
  localizedText("excerpt", "Excerpt", textarea),
  localizedText("category", "Category"),
  seoFields(),
  {
    type: "string",
    name: "tone",
    label: "Card tone",
    required: true,
    options: [
      { label: "Lime", value: "lime" },
      { label: "Cyan", value: "cyan" },
      { label: "Orange", value: "orange" },
      { label: "Violet", value: "violet" },
      { label: "Pink", value: "pink" },
      { label: "Green", value: "green" },
    ],
  },
  {
    type: "string",
    name: "sourceUrl",
    label: "LinkedIn source URL",
    required: true,
  },
  {
    type: "datetime",
    name: "publishedAt",
    label: "Publication date",
    required: true,
  },
  {
    type: "number",
    name: "readingMinutes",
    label: "Reading time in minutes",
    required: true,
  },
  {
    type: "string",
    name: "coverUrl",
    label: "Original LinkedIn cover URL",
    required: false,
  },
  {
    type: "image",
    name: "localCover",
    label: "Local cover image",
    required: true,
    accept: "image",
  },
  localizedBody("bodyAr", "Arabic article body", false),
  localizedBody("bodyEn", "English article body", false),
  {
    type: "string",
    name: "arabicStatus",
    label: "Arabic translation status",
    required: true,
    options: [
      { label: "Ready", value: "ready" },
      { label: "Draft", value: "draft" },
      { label: "Pending", value: "pending" },
    ],
  },
  {
    type: "string",
    name: "englishStatus",
    label: "English source status",
    required: true,
    options: [
      { label: "Mirrored", value: "mirrored" },
      { label: "Draft", value: "draft" },
      { label: "Pending", value: "pending" },
    ],
  },
];

const serviceFields: TinaField[] = [
  {
    type: "string",
    name: "serviceId",
    label: "Service ID",
    required: true,
    uid: true,
    description: "Stable identifier from the existing services data.",
  },
  {
    type: "string",
    name: "number",
    label: "Display number",
    required: true,
  },
  {
    type: "string",
    name: "icon",
    label: "Icon",
    required: true,
    options: [
      { label: "AI", value: "ai" },
      { label: "Product", value: "product" },
      { label: "Automation", value: "automation" },
      { label: "Platform", value: "platform" },
      { label: "Quality", value: "quality" },
      { label: "Cloud", value: "cloud" },
    ],
  },
  {
    type: "string",
    name: "accent",
    label: "Accent",
    required: true,
    options: [
      { label: "Lime", value: "lime" },
      { label: "Cyan", value: "cyan" },
      { label: "Orange", value: "orange" },
      { label: "Violet", value: "violet" },
      { label: "Pink", value: "pink" },
      { label: "Green", value: "green" },
    ],
  },
  localizedText("eyebrow", "Eyebrow"),
  localizedText("title", "Title", textarea),
  localizedText("description", "Description", textarea),
  localizedList("deliverables", "Deliverables"),
  localizedText("outcome", "Capability outcome", textarea),
  localizedList("keywords", "Service keywords"),
];

const interfaceLanguageFields = (
  name: "ar" | "en",
  label: string,
): TinaField => ({
  type: "object",
  name,
  label,
  required: true,
  fields: [
    {
      type: "object",
      name: "nav",
      label: "Navigation",
      fields: [
        plainText("home", "Home"),
        plainText("services", "Services"),
        plainText("portfolio", "Portfolio"),
        plainText("articles", "Articles"),
        plainText("about", "About"),
        plainText("contact", "Contact"),
      ],
    },
    {
      type: "object",
      name: "cta",
      label: "Actions",
      fields: [
        plainText("discuss", "Discuss project"),
        plainText("work", "Explore work"),
        plainText("read", "Read article"),
        plainText("allProjects", "All projects"),
        plainText("allArticles", "All articles"),
        plainText("visitProfile", "Visit LinkedIn"),
        plainText("viewRepository", "View repository"),
        plainText("contact", "Contact"),
      ],
    },
    {
      type: "object",
      name: "common",
      label: "Common labels",
      fields: [
        plainText("back", "Back"),
        plainText("selectedWork", "Selected work"),
        plainText("services", "Services"),
        plainText("articles", "Articles"),
        plainText("portfolio", "Portfolio"),
        plainText("openSource", "Open source"),
        plainText("featured", "Featured"),
        plainText("readTime", "Reading time"),
        plainText("published", "Published"),
        plainText("originalArticle", "Original article"),
        plainText("notFound", "Not found"),
        plainText("languageShort", "Language shortcut"),
        plainText("homeLabel", "Home aria label"),
        plainText("capabilitiesLabel", "Capabilities aria label"),
        plainText("backToTop", "Back to top"),
      ],
    },
    {
      type: "object",
      name: "menu",
      label: "Menu",
      fields: [
        plainText("open", "Open menu"),
        plainText("close", "Close menu"),
        plainText("navigation", "Navigation title"),
        plainText("siteNavigation", "Site navigation aria label"),
        plainText("contactPrompt", "Contact prompt", textarea),
      ],
    },
    {
      type: "object",
      name: "footer",
      label: "Footer",
      fields: [
        plainText("line", "Footer line", textarea),
        plainText("company", "Company heading"),
        plainText("social", "Social heading"),
        plainText("rights", "Rights"),
        plainText("built", "Built by"),
        plainText("location", "Location"),
        plainText("global", "Global collaboration"),
        plainText("emailLabel", "Email label"),
        plainText("language", "Alternate language label"),
      ],
    },
  ],
});

const pageBaseFields = (): TinaField[] => [
  {
    type: "string",
    name: "pageKey",
    label: "Page key",
    required: true,
    uid: true,
    description: "Stable page identifier. Do not change after migration.",
  },
  seoFields(),
];

const introFields = (withAccent = false): TinaField[] => [
  localizedText("eyebrow", "Eyebrow"),
  localizedText("title", "Title", textarea),
  ...(withAccent ? [localizedText("titleAccent", "Accent title")] : []),
  localizedText("copy", "Introduction", textarea),
];

const pageTemplates: Array<{
  name: string;
  label: string;
  fields: TinaField[];
}> = [
  {
    name: "home",
    label: "Homepage",
    fields: [
      ...pageBaseFields(),
      {
        type: "object",
        name: "hero",
        label: "Hero",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("title", "Title", textarea),
          localizedText("copy", "Copy", textarea),
          localizedText("primaryCta", "Primary CTA"),
          localizedText("secondaryCta", "Secondary CTA"),
        ],
      },
      {
        type: "object",
        name: "whatWeBuild",
        label: "What we build",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("title", "Title", textarea),
          localizedText("copy", "Copy", textarea),
        ],
      },
      {
        type: "object",
        name: "process",
        label: "Delivery process",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("title", "Title", textarea),
          {
            type: "object",
            name: "steps",
            label: "Steps",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title?.en ?? "Step" }),
            },
            fields: [
              localizedText("title", "Step title"),
              localizedText("copy", "Step copy", textarea),
            ],
          },
        ],
      },
      {
        type: "object",
        name: "founder",
        label: "Founder",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("badge", "Image badge"),
          localizedText("lead", "Leadership label"),
          localizedText("leadDetail", "Leadership detail"),
          plainText("name", "Founder name"),
          localizedText("role", "Role"),
          localizedText("bio", "Biography", textarea),
          localizedText("linkLabel", "LinkedIn link"),
          { type: "image", name: "image", label: "Founder image", accept: "image" },
          localizedText("imageAlt", "Image alt text", textarea),
        ],
      },
      {
        type: "object",
        name: "articlesSection",
        label: "Latest articles",
        fields: [
          localizedText("title", "Title"),
          localizedText("allLabel", "All articles link"),
        ],
      },
      {
        type: "object",
        name: "finalCta",
        label: "Final CTA",
        fields: [
          localizedText("title", "Title", textarea),
          localizedText("copy", "Copy", textarea),
          localizedText("buttonLabel", "Button label"),
        ],
      },
    ],
  },
  {
    name: "about",
    label: "About page",
    fields: [
      ...pageBaseFields(),
      { type: "object", name: "intro", label: "Introduction", fields: introFields() },
      {
        type: "object",
        name: "belief",
        label: "Belief",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("title", "Title", textarea),
          localizedText("copy", "Copy", textarea),
        ],
      },
      {
        type: "object",
        name: "principles",
        label: "Principles",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.title?.en ?? "Principle" }) },
        fields: [
          localizedText("title", "Title"),
          localizedText("copy", "Copy", textarea),
        ],
      },
      {
        type: "object",
        name: "founder",
        label: "Founder",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          plainText("name", "Name"),
          localizedText("role", "Role"),
          localizedText("bio", "Biography", textarea),
          localizedText("linkLabel", "LinkedIn label"),
          { type: "image", name: "image", label: "Founder image", accept: "image" },
          localizedText("imageAlt", "Image alt text", textarea),
        ],
      },
    ],
  },
  {
    name: "contact",
    label: "Contact page",
    fields: [
      ...pageBaseFields(),
      { type: "object", name: "intro", label: "Introduction", fields: introFields() },
      {
        type: "object",
        name: "direct",
        label: "Direct contact",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("linkedinLabel", "LinkedIn label"),
          {
            type: "object",
            name: "locations",
            label: "Locations",
            list: true,
            fields: [localizedText("text", "Text", textarea)],
          },
        ],
      },
      {
        type: "object",
        name: "form",
        label: "Contact form",
        fields: [
          {
            type: "object",
            name: "labels",
            label: "Field labels",
            fields: [
              localizedText("name", "Name"),
              localizedText("email", "Email"),
              localizedText("company", "Company"),
              localizedText("projectType", "Project type"),
              localizedText("selectArea", "Select area"),
              localizedText("planning", "Budget or timeline"),
              localizedText("description", "Project description"),
              localizedText("submit", "Submit button"),
              localizedText("createEmail", "Email-app fallback button"),
              localizedText("sending", "Sending button state"),
              localizedText("privacy", "Privacy note", textarea),
              localizedText("submitted", "Submission confirmation", textarea),
              localizedText("mailtoStatus", "Email-app draft confirmation", textarea),
              localizedText("error", "Submission error", textarea),
              localizedText("fallback", "Direct email fallback link"),
            ],
          },
          {
            type: "object",
            name: "projectOptions",
            label: "Project options",
            list: true,
            fields: [localizedText("label", "Label")],
          },
        ],
      },
    ],
  },
  {
    name: "capability",
    label: "Capability page",
    fields: [
      ...pageBaseFields(),
      { type: "object", name: "intro", label: "Introduction", fields: introFields() },
      {
        type: "object",
        name: "capabilitiesSection",
        label: "Capabilities section",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("title", "Title", textarea),
        ],
      },
      {
        type: "object",
        name: "capabilities",
        label: "Capabilities",
        list: true,
        ui: { itemProps: (item) => ({ label: item?.title?.en ?? "Capability" }) },
        fields: [
          localizedText("title", "Title"),
          localizedText("copy", "Copy", textarea),
        ],
      },
      {
        type: "object",
        name: "applicationsSection",
        label: "Applications section",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("title", "Title"),
        ],
      },
      localizedList("applications", "Applications"),
      localizedText("note", "Note", textarea),
    ],
  },
  {
    name: "services",
    label: "Services index",
    fields: [
      ...pageBaseFields(),
      { type: "object", name: "intro", label: "Introduction", fields: introFields(true) },
      localizedText("ctaLabel", "CTA label"),
      {
        type: "object",
        name: "expertise",
        label: "Specialist expertise",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("title", "Title", textarea),
          {
            type: "object",
            name: "disciplines",
            label: "Disciplines",
            list: true,
            fields: [
              plainText("href", "Href"),
              localizedText("label", "Label"),
            ],
          },
        ],
      },
    ],
  },
  {
    name: "portfolio",
    label: "Portfolio index",
    fields: [
      ...pageBaseFields(),
      {
        type: "object",
        name: "hero",
        label: "Hero",
        fields: [
          localizedText("eyebrow", "Eyebrow"),
          localizedText("title", "Title", textarea),
          localizedText("copy", "Copy", textarea),
          {
            type: "object",
            name: "stats",
            label: "Stats",
            list: true,
            fields: [
              localizedText("label", "Label"),
              plainText("value", "Value"),
              localizedText("detail", "Detail"),
            ],
          },
        ],
      },
    ],
  },
  {
    name: "articles",
    label: "Articles index",
    fields: [
      ...pageBaseFields(),
      { type: "object", name: "intro", label: "Introduction", fields: introFields(true) },
      localizedText("countLabel", "Article count label"),
      plainText("linkedinLabel", "LinkedIn label"),
    ],
  },
];

const settingsFields: TinaField[] = [
  localizedText("siteName", "Site name"),
  localizedText("legalName", "Legal name"),
  {
    type: "string",
    name: "siteUrl",
    label: "Production URL",
    required: true,
  },
  {
    type: "string",
    name: "email",
    label: "Business email",
    required: true,
  },
  {
    type: "string",
    name: "linkedinUrl",
    label: "LinkedIn profile",
    required: true,
  },
  {
    type: "string",
    name: "githubUrl",
    label: "GitHub profile",
    required: true,
  },
  {
    type: "string",
    name: "defaultLocale",
    label: "Default locale",
    required: true,
    options: [
      { label: "Arabic", value: "ar" },
      { label: "English", value: "en" },
    ],
  },
  {
    type: "object",
    name: "defaultSeo",
    label: "Default SEO",
    fields: [
      localizedText("title", "SEO title", undefined, true),
      localizedText("description", "SEO description", textarea, true),
      localizedList("keywords", "Default keywords"),
      localizedText("aiSummary", "Default AI retrieval summary", textarea),
      localizedText("socialDescription", "Social description", textarea, true),
      {
        type: "image",
        name: "socialImage",
        label: "Social sharing image",
        required: true,
        accept: "image",
      },
    ],
  },
  {
    type: "object",
    name: "searchProfile",
    label: "Entity and AI profile",
    fields: [
      localizedText("description", "Organization description", textarea),
      localizedText("founderJobTitle", "Founder job title"),
      localizedList("primaryTopics", "Primary topics"),
      localizedList("keywords", "Global keywords"),
      {
        type: "string",
        name: "brandAliases",
        label: "Brand aliases",
        list: true,
      },
      {
        type: "string",
        name: "serviceAreas",
        label: "Service areas",
        list: true,
      },
      {
        type: "string",
        name: "sameAs",
        label: "Authoritative profile URLs",
        list: true,
      },
      {
        type: "string",
        name: "aiCrawlers",
        label: "Allowed AI crawler user agents",
        list: true,
      },
      plainText("founderName", "Founder name"),
      {
        type: "image",
        name: "logo",
        label: "Organization logo",
        accept: "image",
      },
    ],
  },
  {
    type: "object",
    name: "interfaceCopy",
    label: "Website interface",
    fields: [
      interfaceLanguageFields("ar", "Arabic"),
      interfaceLanguageFields("en", "English"),
    ],
  },
  {
    type: "object",
    name: "ctaBand",
    label: "Shared CTA band",
    fields: [
      localizedText("eyebrow", "Eyebrow"),
      localizedText("titleStart", "Title first line"),
      localizedText("titleConnector", "Title connector"),
      localizedText("titleAccent", "Accent title"),
      localizedText("copy", "Copy", textarea),
      localizedText("buttonLabel", "Button label"),
    ],
  },
  {
    type: "object",
    name: "selectedWork",
    label: "Selected work section",
    fields: [
      localizedText("eyebrow", "Eyebrow"),
      localizedText("title", "Title", textarea),
      localizedText("copy", "Copy", textarea),
      localizedText("liveSystem", "Live system link"),
      localizedText("technology", "Technology heading"),
      localizedText("aiIntegration", "AI heading"),
      localizedText("noAi", "No AI text", textarea),
    ],
  },
  {
    type: "object",
    name: "projectDetail",
    label: "Project detail labels",
    fields: [
      localizedText("back", "Back to projects"),
      localizedText("attribution", "Attribution"),
      localizedText("client", "Client or product"),
      localizedText("contribution", "Contribution"),
      localizedText("tryHere", "Try here"),
      localizedText("productScope", "Product scope"),
      localizedText("aiIntegration", "AI integration"),
      localizedText("publicDestination", "Public destination"),
      localizedText("viewRepository", "View repository"),
      localizedText("noPublicLinkDemo", "No public link with demo", textarea),
      localizedText("noPublicLink", "No public link", textarea),
      localizedText("caseStudy", "Case study"),
      localizedText("context", "Context"),
      localizedText("challenge", "Challenge"),
      localizedText("solution", "Solution"),
      localizedText("architecture", "System architecture"),
      localizedText("architectureTitle", "Architecture title", textarea),
      localizedText("interactivePreview", "Interactive preview"),
      localizedText("tryCoreTask", "Try core task"),
      localizedText("noVerifiedLinkDemo", "No verified link with demo", textarea),
      localizedText("contributionScope", "Contribution scope"),
      localizedText("technology", "Technology"),
      localizedText("whatBuilt", "What was built", textarea),
    ],
  },
  {
    type: "object",
    name: "articleDetail",
    label: "Article detail labels",
    fields: [
      localizedText("back", "Back to articles"),
      localizedText("mirrorNote", "LinkedIn mirror note", textarea),
      localizedText("languageNote", "Arabic language note", textarea),
      localizedText("follow", "Follow on LinkedIn"),
    ],
  },
  {
    type: "object",
    name: "listingLabels",
    label: "Project listing labels",
    fields: [
      localizedText("tryDemo", "Try demo"),
      localizedText("allWork", "All work filter"),
      localizedText("caseStudies", "Case studies filter"),
      localizedText("visitLiveSite", "Visit live site"),
      localizedText("featuredBooking", "Featured booking"),
      localizedText("featuredBookingCopy", "Featured booking copy", textarea),
      localizedText("tryBooking", "Try booking"),
      localizedText("projectDetails", "Project details"),
      localizedText("closePreview", "Close preview"),
      localizedText("filterWork", "Filter work aria label"),
      localizedText("projects", "Projects count label"),
      localizedText("viewFullImage", "View full image aria label"),
      localizedText("viewFullSize", "View full size link"),
      localizedText("previewError", "Preview error"),
      localizedText("previewErrorCopy", "Preview error copy", textarea),
      localizedText("retryPreview", "Retry preview"),
      localizedText("moduleError", "Module error"),
      localizedText("moduleErrorCopy", "Module error copy", textarea),
      localizedText("loadingPreview", "Loading preview aria label"),
    ],
  },
  {
    type: "object",
    name: "mediaLabels",
    label: "Project image labels",
    fields: [
      localizedText("production", "Production interface"),
      localizedText("reference", "Public interface reference"),
      localizedText("concept", "Product concept"),
      localizedText("contribution", "Project contribution"),
      localizedText("preview", "Interactive local preview"),
    ],
  },
  {
    type: "object",
    name: "analytics",
    label: "Analytics",
    fields: [
      {
        type: "string",
        name: "gaMeasurementId",
        label: "GA4 measurement ID",
        required: false,
      },
      {
        type: "string",
        name: "gtmContainerId",
        label: "Google Tag Manager container ID",
        required: false,
      },
    ],
  },
];

export default defineConfig({
  branch: "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },
  repoProvider: {
    defaultBranchName: "main",
    historyUrl: ({ branch, relativePath }) => ({
      url: `https://github.com/riskaversebaku/pixelandcode-ae/commits/${branch}/${relativePath}`,
    }),
  },
  schema: {
    collections: [
      {
        name: "project",
        label: "Projects",
        path: "content/projects",
        format: "json",
        fields: projectFields,
        ui: {
          router: ({ document }) =>
            `/portfolio/${document._sys.filename}/`,
        },
      },
      {
        name: "article",
        label: "LinkedIn articles",
        path: "content/articles",
        format: "json",
        fields: articleFields,
        ui: {
          router: ({ document }) => `/articles/${document._sys.filename}/`,
        },
      },
      {
        name: "page",
        label: "Website pages",
        path: "content/pages",
        format: "json",
        templates: pageTemplates,
      },
      {
        name: "service",
        label: "Services",
        path: "content/services",
        format: "json",
        fields: serviceFields,
      },
      {
        name: "siteSettings",
        label: "Site settings",
        path: "content/site-settings",
        format: "json",
        fields: settingsFields,
        ui: {
          allowedActions: {
            delete: false,
          },
          global: true,
        },
      },
    ],
  },
});
