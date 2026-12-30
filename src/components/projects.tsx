import { FaGithub } from "react-icons/fa6";
import Image from "next/image";

type Project = {
  title: string;
  status: string;
  image: string;
  href: string;
  alt: string;
  /** The link downloads a file instead of opening a website. */
  download?: boolean;
};

const projects: Project[] = [
  {
    title: "Benzekri",
    status: "Deployed",
    image: "/projects/benzekri.png",
    href: "https://rushing-platinum-ce6ibte.tmp.now",
    alt: "Benzekri maths lessons website homepage",
  },
  {
    title: "MAD - Miami After Dark",
    status: "Deployed",
    image: "/projects/mad-miami-drive.jpg",
    href: "https://github.com/Carlos940703/mad-miami/releases/latest/download/MAD.dmg",
    alt: "MAD - Miami After Dark game: driving a black sports car through Miami at night",
    download: true,
  },
  {
    title: "Tuki AI",
    status: "Deployed",
    image: "/projects/tuki.png",
    href: "https://tuki-ai.vercel.app",
    alt: "Tuki AI study app website homepage",
  },
  {
    title: "Rize",
    status: "Deployed",
    image: "/projects/rize.png",
    href: "https://rize-ios.vercel.app/",
    alt: "Rize alarm app website homepage",
  },
  {
    title: "LGPSM",
    status: "Deployed",
    image: "/projects/lgpsm.png",
    href: "https://lgpsm-fashion.vercel.app",
    alt: "LGPSM fashion website homepage",
  },
];

const linkProps = (project: Project) =>
  project.download
    ? { title: "Download for Mac (1.2 GB)" }
    : { target: "_blank", rel: "noopener noreferrer" };

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="section-shell border-b border-border py-12">
        <p className="section-kicker shiny-signal">My work</p>
        <h2 className="section-heading mb-8">Projects</h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="group">
              <a
                href={project.href}
                {...linkProps(project)}
                aria-label={project.download ? `Download ${project.title} for Mac` : `Open ${project.title} website`}
                className="block"
              >
                <div className="mb-4 overflow-hidden rounded-2xl bg-[#222] p-5 shadow-lg transition-shadow duration-300 group-hover:shadow-xl sm:p-6 md:p-7">
                  <div className="relative aspect-[1512/859] w-full transform-gpu overflow-hidden rounded-lg transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) calc(100vw - 4rem), 28.5rem"
                      className="object-contain"
                    />
                  </div>
                </div>
              </a>
              <div className="flex items-center px-3">
                <a
                  href={project.href}
                  {...linkProps(project)}
                  className="min-w-0 flex-1"
                >
                  <div>
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                    <span className="py-1 text-sm text-muted-foreground">{project.status}</span>
                  </div>
                </a>
                <a
                  href={project.href}
                  {...linkProps(project)}
                  aria-label={project.download ? `Download ${project.title} for Mac` : `View ${project.title} website`}
                  className="ml-auto flex size-14 shrink-0 items-center justify-center rounded-xl border border-border bg-[#1414149c] p-3 text-muted-foreground transition duration-300 ease-in-out hover:bg-muted hover:text-foreground"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden="true">
                    {project.download ? (
                      <path d="M13 12.1716 16.2426 8.9289 17.6569 10.3431 12 16 6.3431 10.3431 7.7574 8.9289 11 12.1716V3H13V12.1716ZM4 18H20V20H4V18Z" />
                    ) : (
                      <path d="M16.0037 9.41421 7.39712 18.0208 5.98291 16.6066 14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z" />
                    )}
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <a
          href="https://github.com/Thriompa?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="More projects on GitHub"
          className="mt-9 flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card p-3 text-muted-foreground transition-all duration-300 hover:scale-[1.01] hover:bg-muted hover:text-foreground"
        >
          <span className="text-base md:text-lg">More projects on</span>
          <FaGithub className="size-6" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
