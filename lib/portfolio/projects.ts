/**
 * Portfolio projects shown on /[locale]/portfolio.
 *
 * `status` must stay honest:
 *  - 'live'    → a real, launched website on its own domain
 *  - 'concept' → a demo/concept site we designed and built to show our work
 *                (not a paid client engagement)
 *
 * Text (title, category, description) lives in messages/<locale>.json
 * under `portfolio.projects.<id>`.
 */
export type ProjectStatus = "live" | "concept";

export type PortfolioProject = {
  id: "samiFrasheri" | "lllFrench" | "novaCaffe" | "mobileriaPisha";
  status: ProjectStatus;
  url: string;
  /** Hostname shown in the browser-frame mockup */
  displayHost: string;
  poster: string;
  video: string;
  /** Accent used for the subtle glow behind the preview */
  accent: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "samiFrasheri",
    status: "live",
    url: "https://www.samifrasheri-pr.com/",
    displayHost: "samifrasheri-pr.com",
    poster: "/assets/portfolio/sami-frasheri.webp",
    video: "/assets/portfolio/sami-frasheri.mp4",
    accent: "#8b1e2d",
  },
  {
    id: "lllFrench",
    status: "concept",
    url: "https://l-ll-qendra-e-kurseve-te-gjuhes-fre.vercel.app/",
    displayHost: "l-ll-qendra-e-kurseve-te-gjuhes-fre.vercel.app",
    poster: "/assets/portfolio/lll-frengjisht.webp",
    video: "/assets/portfolio/lll-frengjisht.mp4",
    accent: "#1e3a6e",
  },
  {
    id: "novaCaffe",
    status: "concept",
    url: "https://coffe-nine-self.vercel.app/",
    displayHost: "coffe-nine-self.vercel.app",
    poster: "/assets/portfolio/nova-caffe.webp",
    video: "/assets/portfolio/nova-caffe.mp4",
    accent: "#8a4b2a",
  },
  {
    id: "mobileriaPisha",
    status: "concept",
    url: "https://mobileri.vercel.app/",
    displayHost: "mobileri.vercel.app",
    poster: "/assets/portfolio/mobileria-pisha.webp",
    video: "/assets/portfolio/mobileria-pisha.mp4",
    accent: "#a8874f",
  },
];
