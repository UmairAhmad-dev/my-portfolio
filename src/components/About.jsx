import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { about } from "@/data/portfolio";
import profileImage from "@/assets/profile.png";

function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-10">
            <span className="text-primary font-mono">01.</span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              About Me
            </h2>
            <div className="flex-1 h-px bg-border max-w-xs" />
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Hello! I'm Umair, a passionate frontend developer with a keen eye
                for creating beautiful, user-friendly web applications. My
                journey in web development started with a curiosity about how
                websites work, and it has evolved into a full-fledged passion for
                crafting digital experiences.
              </p>

              <p className="text-muted-foreground leading-relaxed">{about}</p>

              <p className="text-muted-foreground leading-relaxed">
                Here are a few technologies I've been working with recently:
              </p>

              <ul className="grid grid-cols-2 gap-2 font-mono text-sm text-muted-foreground">
                {["React.js", "JavaScript (ES6+)", "HTML & CSS", "Git & GitHub"].map(
                  (tech) => (
                    <li key={tech} className="flex items-center gap-2">
                      <span className="text-primary">▹</span>
                      {tech}
                    </li>
                  )
                )}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative group"
            >
              <div className="relative w-full aspect-square max-w-[280px] mx-auto">
                <div className="w-full h-full rounded-lg overflow-hidden
                                border-2 border-primary/30 
                                group-hover:border-primary/50 transition-colors duration-300">
                  <img
                    src={profileImage}
                    alt="Umair Ahmad - Frontend Developer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="absolute -inset-0 rounded-lg border-2 border-primary/50 
                                translate-x-4 translate-y-4 -z-10 
                                group-hover:translate-x-2 group-hover:translate-y-2 
                                transition-transform duration-300" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
