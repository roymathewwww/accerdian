/**
 * Mock Data — Accredian Enterprise Clone
 * AI-assisted: Data structures and sample content generated with AI.
 * Manually refined: Content tone, descriptions, and role titles.
 */

export interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  feedback: string;
  avatar: string;
}

export interface Step {
  id: number;
  step: string;
  title: string;
  description: string;
  icon: string;
}

export const features: Feature[] = [
  {
    id: 1,
    icon: "analytics",
    title: "Clear Analytics",
    description:
      "Track learner progress, identify skill gaps, and measure outcomes across your organization with our reporting tools.",
  },
  {
    id: 2,
    icon: "target",
    title: "Targeted Learning",
    description:
      "Create training programs that match your specific organizational needs with role-based curricula.",
  },
  {
    id: 3,
    icon: "award",
    title: "Valid Certifications",
    description:
      "Provide your workforce with recognized certifications from leading universities.",
  },
  {
    id: 4,
    icon: "users",
    title: "Direct Support",
    description:
      "Work with a dedicated point of contact to manage onboarding and track engagement.",
  },
  {
    id: 5,
    icon: "server",
    title: "Reliable Platform",
    description:
      "Deploy training to teams of any size with our cloud-based infrastructure.",
  },
  {
    id: 6,
    icon: "shield",
    title: "Secure Environment",
    description:
      "SOC 2 compliant platform with SSO, access controls, and data encryption.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "VP of Learning & Development",
    company: "TechCorp India",
    feedback:
      "Accredian changed how we handle skill development. Our data science team improved significantly within the first few months.",
    avatar: "PS",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Chief People Officer",
    company: "InnovateX",
    feedback:
      "The custom learning paths and support made training our engineers straightforward. The tracking dashboard is very useful for reporting.",
    avatar: "RK",
  },
  {
    id: 3,
    name: "Ananya Mehta",
    role: "Director of Engineering",
    company: "CloudScale Solutions",
    feedback:
      "We tested multiple platforms before selecting Accredian. The quality of the material and instructor knowledge have been solid.",
    avatar: "AM",
  },
];

export const steps: Step[] = [
  {
    id: 1,
    step: "01",
    title: "Schedule",
    description:
      "Connect with our team to discuss your organization's goals.",
    icon: "calendar",
  },
  {
    id: 2,
    step: "02",
    title: "Plan",
    description:
      "Receive a specific training roadmap aligned to your business metrics.",
    icon: "clipboard",
  },
  {
    id: 3,
    step: "03",
    title: "Deploy",
    description:
      "Start your programs with SSO integration and basic onboarding.",
    icon: "launch",
  },
  {
    id: 4,
    step: "04",
    title: "Measure",
    description:
      "Track progress with built-in analytics and monitor learning outcomes.",
    icon: "chart",
  },
];

export const stats = [
  { value: "500+", label: "Enterprise Clients" },
  { value: "100K+", label: "Professionals Trained" },
  { value: "95%", label: "Completion Rate" },
  { value: "4.8/5", label: "Average Rating" },
];

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#cta" },
];

export const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#" },
    { label: "Case Studies", href: "#" },
    { label: "Integrations", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Webinars", href: "#" },
    { label: "API Reference", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "GDPR", href: "#" },
  ],
};
