import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { aboutContent, stats } from '../../../lib/supriyo-data';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1a237e] to-[#ff8f00] mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            IIT Kharagpur alumnus with extensive experience in rubber manufacturing consulting
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center border-[#ff8f00]/20 hover:border-[#ff8f00] transition-colors">
                <CardContent className="pt-6">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#1a237e] to-[#ff8f00] bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="font-semibold mb-1">{stat.label}</div>
                  <div className="text-xs text-muted-foreground">{stat.description}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bio and Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1581092805322-f627b9b5d8fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwcm9mZXNzaW9uYWwlMjBlbmdpbmVlciUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzgwNzU5NjU2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Supriyo Ghosh - Rubber Technologist"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold mb-4">Professional Background</h3>
            {aboutContent.bio.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>

        {/* Education & Experience */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-[#1a237e]/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-[#1a237e] dark:text-[#ff8f00]" />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </div>
            <div className="space-y-6">
              {aboutContent.education.map((edu, index) => (
                <Card key={index} className="border-l-4 border-l-[#ff8f00]">
                  <CardContent className="pt-6">
                    <h4 className="font-bold mb-1">{edu.degree}</h4>
                    <p className="text-sm text-[#ff8f00] mb-2">{edu.institution}</p>
                    <p className="text-xs text-muted-foreground mb-3">{edu.year}</p>
                    <ul className="space-y-1">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-[#ff8f00] mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-[#ff8f00]/10 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#ff8f00]" />
              </div>
              <h3 className="text-2xl font-bold">Experience</h3>
            </div>
            <div className="space-y-6">
              {aboutContent.experience.map((exp, index) => (
                <Card key={index} className="border-l-4 border-l-[#1a237e] dark:border-l-[#ff8f00]">
                  <CardContent className="pt-6">
                    <h4 className="font-bold mb-1">{exp.role}</h4>
                    <p className="text-sm text-[#1a237e] dark:text-[#ff8f00] mb-2">{exp.company}</p>
                    <p className="text-xs text-muted-foreground mb-3">{exp.period}</p>
                    <p className="text-sm text-muted-foreground mb-3">{exp.description}</p>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <TrendingUp className="w-4 h-4 text-[#ff8f00] mt-0.5 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-lg bg-[#ff8f00]/10 flex items-center justify-center">
              <Award className="w-6 h-6 text-[#ff8f00]" />
            </div>
            <h3 className="text-2xl font-bold">Certifications & Training</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aboutContent.certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full border-[#ff8f00]/20 hover:border-[#ff8f00] transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-[#ff8f00] flex-shrink-0 mt-0.5" />
                      <p className="text-sm">{cert}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
