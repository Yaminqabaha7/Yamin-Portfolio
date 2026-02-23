import { motion } from "framer-motion";
import { User } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <User className="w-5 h-5 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">
              About <span className="text-gradient">Me</span>
            </h2>
          </div>
          <div className="glass rounded-2xl p-8 md:p-10">
            <p className="text-muted-foreground text-lg leading-relaxed">
              My name is{" "}
              <span className="text-foreground font-medium">Yamin Qabaha</span>,
              a Computer Engineering student specializing in Front-End
              Development. I focus on building modern, high-performance web
              applications that combine clean architecture, responsive layouts,
              and refined visual design.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mt-4">
              I am committed to writing maintainable, well-structured code and
              continuously improving through hands-on projects and real-world
              development practice. My goal is to craft digital experiences that
              are efficient, scalable, and impactful.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
