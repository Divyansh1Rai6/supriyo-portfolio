import { motion } from "motion/react";
import { GraduationCap, Briefcase } from "lucide-react";
import { about } from "../../../lib/supriyo-data";

export function About() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-[#ff8f00] mx-auto" />
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-muted-foreground mb-12 leading-relaxed"
          >
            {about.intro}
          </motion.p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <div className="flex items-center mb-4">
                <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                  <GraduationCap className="h-6 w-6 text-[#1a237e] dark:text-[#ff8f00]" />
                </div>
                <h3 className="text-xl font-semibold">Education</h3>
              </div>
              <div className="space-y-4">
                {about.education.map((edu, index) => (
                  <div key={index} className="border-l-2 border-[#ff8f00] pl-4">
                    <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground">{edu.institution}</p>
                    <p className="text-xs text-muted-foreground mt-1">{edu.year}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <div className="flex items-center mb-4">
                <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                  <Briefcase className="h-6 w-6 text-[#1a237e] dark:text-[#ff8f00]" />
                </div>
                <h3 className="text-xl font-semibold">Experience</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">{about.experience}</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-[#1a237e] dark:text-[#ff8f00]">25+</div>
                  <div className="text-xs text-muted-foreground">Projects</div>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-[#1a237e] dark:text-[#ff8f00]">8+</div>
                  <div className="text-xs text-muted-foreground">Years</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
