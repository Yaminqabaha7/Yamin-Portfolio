import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

const skills = [
  { name: "HTML5 & CSS3", level: 95 },
  { name: "JavaScript (ES6+)", level: 90 },
  { name: "React JS", level: 85 },
  { name: "Responsive Design", level: 90 },
  { name: "Git & GitHub", level: 85 },
  { name: "Data Structures", level: 75 },
  { name: "API Integration", level: 70 },
  { name: "SQL & Databases", level: 70 },
];

const techBadges = ["HTML5", "CSS3", "JavaScript", "React", "Data Structures", "Git", "GitHub", "SQL Server", "Java", "C++", "Python", "REST APIs"];

const Skills = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Code2 className="w-5 h-5 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">Technical <span className="text-gradient">Skills</span></h2>
          </div>

          <div className="glass rounded-2xl p-8 md:p-10">
            <div className="grid gap-5 mb-10">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    <span className="text-sm text-muted-foreground font-mono">{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-primary"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {techBadges.map((badge, i) => (
                <motion.span
                  key={badge}
                  className="px-3 py-1.5 text-xs font-mono rounded-md bg-muted text-muted-foreground border border-border hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
