import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center gap-3 justify-center mb-4">
            <Send className="w-5 h-5 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Get In <span className="text-gradient">Touch</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
            I'm always open to new opportunities and collaborations. Feel free
            to reach out!
          </p>

          <div className="flex items-center justify-center gap-6">
            <a
              href="mailto:yaminrehan15@gmail.com"
              className="flex items-center gap-3 px-6 py-4 glass rounded-xl hover:border-primary/50 transition-colors group"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-foreground group-hover:text-primary transition-colors">
                Email
              </span>
            </a>
            <a
              href="https://github.com/Yaminqabaha7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-4 glass rounded-xl hover:border-primary/50 transition-colors group"
            >
              <Github className="w-5 h-5 text-primary" />
              <span className="text-foreground group-hover:text-primary transition-colors">
                GitHub
              </span>
            </a>
            <a
              href="https://www.linkedin.com/in/yaminqabaha7/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-4 glass rounded-xl hover:border-primary/50 transition-colors group"
            >
              <Linkedin className="w-5 h-5 text-primary" />
              <span className="text-foreground group-hover:text-primary transition-colors">
                LinkedIn
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
