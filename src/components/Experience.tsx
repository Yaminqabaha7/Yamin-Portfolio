import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
const trainings = [
  {
    title: "Front-End Development Training (60 Hours)",
    org: "Udacity",
    detail:
      "Completed 60 hours of intensive, hands-on training in modern front-end development, focusing on responsive UI, JavaScript fundamentals, and real-world project implementation.",
  },
  {
    title: " Problem-Solving Training (60 Hours)",
    org: "Gaza Sky Geeks",
    detail:
      "Completed 60 hours of intensive training in algorithmic thinking, logical problem-solving, and foundational programming concepts.",
  },
  {
    title: "Web Development Summer Camp (40 Hours)",
    org: "Sprints x Microsoft",
    detail:
      "Completed 40 hours of practical training in modern web development, emphasizing building real projects and applying industry-relevant workflows.",
  },
  {
    title: "Media, Conflict, and Dialogue",
    org: "Bread and Salt Project – Taawon for Conflict Resolution",
    detail:
      "Delivered in partnership with DW Akademie and supported by the EU and BMZ. Focused on dialogue skills, conflict analysis, and effective communication.",
  },
];

const courses = [
  {
    title: "Front-End Web Development Diploma (React JS)",
    org: "SEF Academy – 120 Hours",
    detail:
      "Final grade: 99.61%. Covered HTML, CSS, JavaScript (ES6), React, responsive design, API integration, Git & GitHub, and clean code practices.",
    highlight: true,
  },
  {
    title: "Programming Bootcamp (80 Hours)",
    org: "Augalassia",
    detail:
      "Focused on programming fundamentals, Object-Oriented Programming (OOP), and Data Structures.",
  },
  {
    title: "Relevant University Coursework",
    org: "Computer Engineering Program",
    detail:
      "Data Structures, Database Systems, SQL, C++, Object-Oriented Programming (OOP), Java, and Python.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Training */}
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-5 h-5 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Training <span className="text-gradient">Programs</span>
            </h2>
          </div>
          <div className="space-y-4 mb-16">
            {trainings.map((item, i) => (
              <motion.div
                key={item.title}
                className="glass rounded-xl p-6 hover:border-primary/40 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-primary text-sm font-mono mb-2">
                  {item.org}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Courses */}
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-5 h-5 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Courses & <span className="text-gradient">Education</span>
            </h2>
          </div>
          <div className="space-y-4">
            {courses.map((item, i) => (
              <motion.div
                key={item.title}
                className={`glass rounded-xl p-6 transition-colors ${
                  item.highlight
                    ? "border-primary/40 shadow-glow"
                    : "hover:border-primary/40"
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-primary text-sm font-mono mb-2">
                      {item.org}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                  {item.highlight && (
                    <span className="shrink-0 px-3 py-1 text-xs font-mono rounded-full bg-gradient-primary text-primary-foreground">
                      99.61%
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
