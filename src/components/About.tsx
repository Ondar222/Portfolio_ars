import React from 'react';
import { Code, Coffee, Lightbulb } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: Code,
      title: '3+ лет опыта',
      description: 'Разработки современных веб-приложений'
    },
    {
      icon: Coffee,
      title: '50+ проектов',
      description: 'Успешно завершенных проектов'
    },
    {
      icon: Lightbulb,
      title: 'Инновации',
      description: 'Всегда в курсе новых технологий'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              Обо мне
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Страстный разработчик, создающий качественные цифровые решения
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-2xl p-8 backdrop-blur-sm border border-gray-700">
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Я Frontend-разработчик с более чем 3-летним опытом создания современных веб-приложений. 
                  Специализируюсь на React, TypeScript и Node.js, всегда стремлюсь к созданию интуитивных 
                  и производительных пользовательских интерфейсов.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  Моя цель — превращать сложные идеи в простые и элегантные решения, которые не только 
                  функциональны, но и доставляют удовольствие от использования.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['React', 'TypeScript', 'Node.js', 'MongoDB'].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {highlights.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-start space-x-4 p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
                    <p className="text-gray-400">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;