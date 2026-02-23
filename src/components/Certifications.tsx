import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  { title: "Front-End Web Development Diploma", org: "SEF Academy", note: "99.61%" },
  { title: "Certificate of Completion – Programming Bootcamp", org: "Augalassia", note: "" },
  { title: "Certificate – Web Development Program", org: "Sprints x Microsoft", note: "" },
  { title: "Certificate of Participation – Media, Conflict & Dialogue", org: "Taawon / EU", note: "" },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section-padding">
      <div className="container max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-5 h-5 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold"><span className="text-gradient">Certifications</span></h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {certs.map((cert, i) => (
              <motion.div
                key={cert.title}
                className="glass rounded-xl p-6 hover:border-primary/40 transition-colors group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Award className="w-8 h-8 text-primary/60 group-hover:text-primary transition-colors mb-3" />
                <h3 className="text-sm font-semibold text-foreground mb-1">{cert.title}</h3>
                <p className="text-primary text-xs font-mono">{cert.org}</p>
                {cert.note && (
                  <span className="inline-block mt-2 px-2 py-0.5 text-xs font-mono rounded bg-primary/10 text-primary">
                    {cert.note}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
