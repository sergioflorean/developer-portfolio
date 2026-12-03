type Project = {
  name: string;
  description: string;
  contribution: string;
  technologies: readonly string[];
  status?: "In development";
  liveUrl?: string;
  repositoryUrl: string;
};

export const projects: readonly Project[] = [
  {
    name: "GearVault",
    description:
      "A web app for guitarists to catalog guitars, amps, and pedals, mark gear as available for sale or trade, and explore estimated prices using Reverb data.",
    contribution:
      "I built the React frontend and the Express REST API, implemented JWT authentication and owner-scoped CRUD for collections stored in MongoDB, and integrated the Reverb API on the gear detail page. I deployed the frontend and API separately on Vercel.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Material UI",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "REST API",
      "Reverb API",
      "Vercel",
    ],
    liveUrl: "https://gearvault-olive.vercel.app",
    repositoryUrl: "https://github.com/sergioflorean/project-gearvault",
  },
  {
    name: "ANDARE: Pasta Rush",
    description:
      "A vertical arcade shooter where players face waves of food-themed enemies and bosses.",
    contribution:
      "I embedded Phaser in a React app and organized the gameplay into scenes and dedicated modules for input, shooting, enemy waves, and scoring. I also implemented player lives, respawning, and temporary invulnerability after respawn.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Phaser 4",
      "Node.js",
      "Express",
      "Vercel",
    ],
    liveUrl: "https://andare-pasta-rush.vercel.app",
    repositoryUrl:
      "https://github.com/sergioflorean/andare-arcade/tree/develop/client",
  },
  {
    name: "Quiz Flags",
    status: "In development",
    description:
      "A mobile-first flag quiz designed for families to practice identifying flags and learn about countries.",
    contribution:
      "I built the React welcome flow and an Express API that generates multiple-choice rounds, checks answers and calculates scores on the server. I also added player profiles by alias, a country details endpoint, and a script to import flag data into MongoDB.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "React Router",
      "Material UI",
      "Emotion",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "REST API",
      "Vercel",
    ],
    liveUrl: "https://quiz-flags-rho.vercel.app/",
    repositoryUrl: "https://github.com/sergioflorean/quiz-flags",
  },
];
