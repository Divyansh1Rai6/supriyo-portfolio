import { motion } from 'motion/react';
import { MapPin, Calendar, TrendingUp, Users, Building, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { projects } from '../../../lib/supriyo-data';

export default function Projects() {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Project Portfolio</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#1a237e] to-[#ff8f00] mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Successful rubber manufacturing projects across India
          </p>
        </motion.div>

        {/* Projects Tabs */}
        <Tabs defaultValue="All" className="w-full">
          <TabsList className="w-full justify-start mb-8 flex-wrap h-auto gap-2 bg-transparent">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="data-[state=active]:bg-[#ff8f00] data-[state=active]:text-white"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-0">
              <div className="grid lg:grid-cols-2 gap-6">
                {projects
                  .filter((project) => category === 'All' || project.category === category)
                  .map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full border-[#ff8f00]/20 hover:border-[#ff8f00] transition-all hover:shadow-lg">
                        <CardHeader>
                          <div className="flex items-start justify-between mb-3">
                            <Badge className="bg-[#1a237e] text-white hover:bg-[#1a237e]/90">
                              {project.category}
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="w-3 h-3" />
                              {project.year}
                            </div>
                          </div>
                          <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                          <CardDescription className="text-sm font-medium text-[#ff8f00]">
                            {project.client}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-sm text-muted-foreground">{project.description}</p>

                          {/* Scope */}
                          <div>
                            <h4 className="font-semibold text-sm mb-2">Project Scope:</h4>
                            <ul className="space-y-1">
                              {project.scope.map((item, i) => (
                                <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                                  <span className="w-1 h-1 rounded-full bg-[#ff8f00] mt-1.5 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Results */}
                          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                            {Object.entries(project.results).map(([key, value], i) => (
                              <div key={i} className="text-center p-2 bg-muted/30 rounded-lg">
                                <div className="text-sm font-bold text-[#ff8f00]">{value}</div>
                                <div className="text-xs text-muted-foreground capitalize">
                                  {key.replace(/([A-Z])/g, ' $1').trim()}
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
