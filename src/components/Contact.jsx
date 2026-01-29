import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-mono text-sm mb-4">
            05. What's Next?
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Get In Touch
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-12">
            I'm currently looking for new opportunities to grow as a frontend
            developer. Whether you have a project in mind, want to collaborate,
            or just want to say hi, my inbox is always open!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Mail className="text-primary" size={20} />
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-primary transition-colors duration-300"
              >
                {personalInfo.email}
              </a>
            </div>

            <div className="flex items-center gap-3 text-muted-foreground">
              <Phone className="text-primary" size={20} />
              <span>{personalInfo.phone}</span>
            </div>

            <div className="flex items-center gap-3 text-muted-foreground">
              <MapPin className="text-primary" size={20} />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          <motion.a
            href={`mailto:${personalInfo.email}`}
            className="btn-primary inline-flex"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Say Hello
            <Send size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
