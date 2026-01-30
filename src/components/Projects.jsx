import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder, Download } from "lucide-react";
import { projects } from "@/data/portfolio";

function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <span className="text-primary font-mono">03.</span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              Some Things I've Built
            </h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          <div className="space-y-24">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative grid md:grid-cols-12 gap-4 items-center ${
                  index % 2 === 1 ? "md:text-right" : ""
                }`}
              >
                {/* Project Image */}
                <div
                  className={`md:col-span-7 relative group ${
                    index % 2 === 1 ? "md:col-start-6" : ""
                  }`}
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <div
                      className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 
                                    flex items-center justify-center border border-border/50
                                    group-hover:border-primary/30 transition-all duration-300"
                    >
                      <Folder className="w-16 h-16 text-primary/50" />
                    </div>
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-all duration-300" />
                  </div>
                </div>

                {/* Project Content */}
                <div
                  className={`md:col-span-6 md:absolute ${
                    index % 2 === 1
                      ? "md:left-0 md:text-left"
                      : "md:right-0 md:text-right"
                  }`}
                >
                  <p className="text-primary font-mono text-sm mb-2">
                    Featured Project
                  </p>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    {project.title}
                  </h3>

                  <div className="card-glass rounded-lg p-6 mb-4 relative z-10">
                    <p className="text-muted-foreground">{project.description}</p>
                    <ul className="mt-4 space-y-2">
                      {project.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary mt-1">▹</span>
                          <span
                            className={
                              index % 2 === 1 ? "text-left" : "text-left md:text-right"
                            }
                          >
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <ul
                    className={`flex flex-wrap gap-3 text-sm font-mono text-muted-foreground mb-4 ${
                      index % 2 === 1 ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    {project.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div
                    className={`flex gap-4 ${
                      index % 2 === 1 ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-primary transition-colors duration-300"
                        aria-label="GitHub"
                      >
                        <Github size={22} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-primary transition-colors duration-300"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={22} />
                      </a>
                    )}
                    {project.apk && (
                      <a
                        href={project.apk}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-primary transition-colors duration-300"
                        aria-label="Download APK"
                      >
                        <Download size={22} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
