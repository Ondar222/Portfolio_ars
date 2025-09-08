import React from "react";
import {
  ExternalLink,
  Github,
  Smartphone,
  Globe,
  ShoppingCart,
} from "lucide-react";

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Клиника Алдан",
      description:
        "Современная медицинская клиника с высококвалифицированными специалистами.",
      image:
        "https://avatars.mds.yandex.net/get-altay/1970665/2a00000172c22dcdc5e0f5acc1fb4ce70705/L_height",
      tech: ["React", "TypeScript", "Node.js", "MongoDB"],
      icon: ShoppingCart,
      github: "https://github.com",
      live: "https://someshit.yurta.site/",
    },
    {
      title: "Yurta App: Партнеры",
      description: "Это сервис бронирования загородного отдыха под ключ",
      image:
        "https://yurta.site/wp-content/uploads/2024/04/%D0%A1%D0%BD%D0%B8%D0%BC%D0%BE%D0%BA-%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B0-2024-04-16-%D0%B2-20.56.58-300x300.png",
      tech: ["React", "Node", "Redux"],
      icon: Smartphone,
      github: "https://github.com",
      live: "https://partners.yurta.site/",
    },
    {
      title: "Вейпшоп",
      description:
        "Одноразки, которые не стыдно показать в сторис. Жидкости, от которых завидуют даже облака. И да, только у нас есть лучшие снюсы в Республике.",
      image: "http://only-vibe-kz.ru/assets/Logo-CQpEtTbe-1757347883331.jpg",
      tech: ["React", "CSS", "Strapi"],
      icon: Globe,
      github: "https://github.com",
      live: "http://only-vibe-kz.ru/",
    },
  ];

  const handleProjectClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Проекты
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Некоторые из моих последних работ
            </p>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                onClick={() => handleProjectClick(project.live)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 flex space-x-3">
                      <a
                        href={project.github}
                        onClick={(e) => e.stopPropagation()}
                        className="w-10 h-10 bg-gray-900/80 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                        aria-label="GitHub"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={20} className="text-white" />
                      </a>
                      <a
                        href={project.live}
                        onClick={(e) => e.stopPropagation()}
                        className="w-10 h-10 bg-gray-900/80 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                        aria-label="Live Demo"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={20} className="text-white" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <project.icon size={24} className="text-blue-400 mr-2" />
                    <h3 className="text-xl font-bold text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
