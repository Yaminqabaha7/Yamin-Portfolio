import { motion } from "framer-motion";
import { FolderOpen, ExternalLink, ShoppingCart, Layout } from "lucide-react";

const projects = [
  {
    title: "Shopping Cart — Modern E-Commerce Web App",
    description:
      "Interactive front-end e-commerce app with authentication, cart, wishlist, and search.",
    tags: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    icon: ShoppingCart,
    link: "https://github.com/Yaminqabaha7/Shopping-Cart-Modern-E-Commerce",
  },
  {
    title: "Techno Store — Technology E-Commerce Website",
    description:
      "Modern, responsive static e-commerce website showcasing tech products with clean sections, smooth animations, and structured layout.",
    tags: ["HTML", "CSS", "Responsive", "Animations", "UI Design"],
    icon: Layout,
    link: "https://github.com/Yaminqabaha7/Techno-Store-Website",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <FolderOpen className="w-5 h-5 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </div>

          <div className="space-y-6">
            {projects.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block glass rounded-2xl p-8 hover:border-primary/40 transition-all group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-muted group-hover:bg-primary/10 transition-colors">
                    <project.icon className="w-6 h-6 text-primary" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs font-mono rounded-md bg-muted text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
