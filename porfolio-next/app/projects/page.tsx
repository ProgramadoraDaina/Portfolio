// app/projects/page.tsx

type ProjectLink = {
  label: string;
  href: string;
};

type Project = {
  emoji: string;
  title: string;
  context: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
};

const projects: Project[] = [
  {
    emoji: "💞",
    title: "Date2gether",
    context:
      "Proyecto final · Integrar Tec 2.0 (Fundación Integrar) · Graduada con honores",
    description:
      "Aplicación web de videollamadas para amigos y parejas a distancia. En una misma sala combina video, chat, música sincronizada de YouTube, encuestas, ruleta, subtítulos en vivo y resúmenes de la llamada generados con IA. La desarrollamos en un equipo de 3 durante un año de formación becada, usando agentes de IA (Claude Code y Codex) con desarrollo guiado por especificaciones (SDD) y TDD.",
    highlights: [
      "Desplegamos la aplicación en AWS dentro del plan gratuito: una instancia EC2 provisionada con CloudFormation, Docker Compose y Caddy como proxy HTTPS.",
      "Armé la base del proyecto: API de salas en NestJS, esquema con Drizzle y chat en tiempo real con Socket.io.",
      "Implementé la autenticación completa con JWT, refresh tokens y roles globales.",
      "Desarrollé música sincronizada, pantalla compartida, salas permanentes, encuestas, ruleta y controles de administración.",
      "Integré resúmenes de llamadas con Gemini y migré el deploy de AWS EC2 a São Paulo.",
      "Configuré los tests E2E con Playwright y el pipeline de CI en GitHub Actions.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "Socket.io",
      "LiveKit",
      "AWS EC2",
      "CloudFormation",
      "Docker",
      "Gemini",
      "Playwright",
      "GitHub Actions",
    ],
    links: [
      {
        label: "Repositorio",
        href: "https://github.com/ProgramadoraDaina/Date2gether-Final-Project",
      },
      { label: "Demo", href: "https://app.date2gether.duckdns.org/" },
      { label: "Video", href: "https://youtu.be/iTS0yNydjjE" },
    ],
  },
];

export default function ProjectsPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <h2 className="text-5xl font-bold text-pink-500 mb-12 text-center">
        Proyectos 🚀
      </h2>

      <div className="space-y-12">
        {projects.map((project) => (
          <article
            key={project.title}
            className="rounded-3xl border border-pink-100 bg-white p-8 shadow-sm"
          >
            <span className="text-4xl">{project.emoji}</span>

            <h3 className="text-3xl font-semibold mt-4">{project.title}</h3>
            <p className="text-sm font-medium text-pink-500 mt-1 mb-4">
              {project.context}
            </p>

            <p className="text-lg leading-8 text-gray-700">
              {project.description}
            </p>

            <h4 className="text-lg font-semibold mt-6 mb-2">Mi aporte</h4>
            <ul className="list-disc pl-6 space-y-1 text-gray-700">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <ul className="flex flex-wrap gap-2 mt-6">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-pink-50 px-3 py-1 text-sm text-pink-600"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 mt-8">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-pink-500 px-5 py-2 text-white font-medium hover:bg-pink-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
