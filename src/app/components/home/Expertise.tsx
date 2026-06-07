import { motion } from "motion/react";
import { expertise } from "../../../lib/supriyo-data";

export function Expertise() {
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Expertise</h2>
          <div className="w-20 h-1 bg-[#ff8f00] mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Specialized skills developed through 8+ years of hands-on experience in rubber manufacturing
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {expertise.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold">{skill.title}</h3>
                <span className="text-sm font-bold text-[#ff8f00]">{skill.level}%</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{skill.description}</p>
              <div className="w-full bg-muted rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  className="bg-gradient-to-r from-[#1a237e] to-[#ff8f00] h-2 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
