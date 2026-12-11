export type LocalizedText = {
  ar: string;
  en: string;
};

export type SeoContent = {
  title: LocalizedText;
  description: LocalizedText;
  keywords: { ar: string[]; en: string[] };
  focusPhrase: LocalizedText;
  aiSummary: LocalizedText;
  socialTitle?: LocalizedText;
  socialDescription?: LocalizedText;
  socialImage?: string;
  socialImageAlt?: LocalizedText;
  canonicalPath?: string;
  noIndex?: boolean;
  schemaType?: string;
  changeFrequency?: string;
  priority?: number;
};
