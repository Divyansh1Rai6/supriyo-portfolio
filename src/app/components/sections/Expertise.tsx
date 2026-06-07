import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { expertise } from '../../../lib/supriyo-data';

export default function Expertise() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Expertise & Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1a237e] to-[#ff8f00] mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Specialized knowledge and proven capabilities across rubber manufacturing domains
          </p>
        </motion.div>

        {/* Expertise Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertise.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-l-4 border-l-[#ff8f00] hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-bold mb-4 text-[#1a237e] dark:text-[#ff8f00]">
                    {category.category}
                  </h3>
                  <ul className="space-y-3">
                    {category.skills.map((skill, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#ff8f00] flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{skill}</span>
                      </motion.li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
