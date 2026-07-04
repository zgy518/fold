export interface ToolLandingConfig {
  title: string;
  description: string;
  slug: string;
  hero: {
    badge: string;
    heading: string;
    subheading: string;
  };
  howItWorks: { title: string; description: string }[];
  features: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}
