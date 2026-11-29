import { ExternalLink, Github } from "lucide-react";
import { Reveal } from "./components/Reveal";

export default function ProjectsPage() {
  const projects = [
    {
      title: "D_Arena",
      description:
        "Web3 gaming platform where players stake assets to compete in real-time games. Built with React, Node.js, Express, and Socket.IO; integrated blockchain features for asset interaction.",
      initials: "DA",
      gradient: "from-blue-600 to-purple-600",
      link: "https://d-arena.onrender.com",
      git_link: 'https://github.com/FizOkor/D_Arena',
      tech: ["React", "Node.js", "Express", "Socket.IO", "Web3", "MongoDB"],
    },
    {
      title: "Pakt",
      description:
        "IP Licensing platform built on the Story Blockchain",
      initials: "PK",
      gradient: "from-red-600 to-purple-600",
      link: "https://pakt-livid.vercel.app",
      git_link: 'https://github.com/FizOkor/pakt',
      tech: ["Next.js", "Tailwind CSS", "Story SDK", "Axios"],
    },
    {
      title: "NFT-Gen",
      description:
        "Personal NFT creator from image.",
      initials: "NG",
      gradient: "from-teal-600 to-purple-600",
      link: "https://github.com/FizOkor/NFT-dApp",
      git_link: 'https://github.com/FizOkor/NFT-dApp',
      tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    },
    {
      title: "EchoGear Landing Page",
      description:
        "E-commerce landing page for high-quality headphones, optimized for performance and responsiveness. Features modern design and smooth user experience.",
      initials: "EG",
      gradient: "from-orange-600 to-red-600",
      link: "https://fizokor.github.io/Echo-Gear",
      git_link: 'https://github.com/FizOkor/Echo-Gear',
      tech: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#151517]">
      <div className="max-w-5xl mx-auto px-8 md:px-16 lg:px-24">
        <main className="max-w-4xl mx-auto py-16">
          <h1 className="text-4xl font-bold mb-16">Projects</h1>

          <div className="space-y-6">
            {projects.map((project, index) => (
              <Reveal>
                <div
                  key={index}
                  className="border border-white/10 rounded-lg p-6 hover:border-white/20 group hover:-translate-y-2 duration-300 ease-in"
                >
                  <div className="flex gap-6">
                
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <h2 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h2>
                        <div className="flex gap-4">
                          <a
                            href={project.git_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/60 hover:text-white transition-colors"
                          >
                            <Github className="h-5 w-5" />
                          </a>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/60 hover:text-white transition-colors"
                          >
                            <ExternalLink className="h-5 w-5" />
                          </a>
                        </div>
                      </div>
                      <p className="text-white/60 text-md leading-relaxed mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 text-xs font-medium bg-white/5 text-white/70 rounded-md border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
