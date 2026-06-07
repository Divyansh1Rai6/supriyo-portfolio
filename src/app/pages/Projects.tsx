import { motion } from "motion/react";
import { useState } from "react";
import { ArrowRight, Calendar, Building2 } from "lucide-react";
import { Link } from "react-router";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { projects } from "../../lib/supriyo-data";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const projectImages: Record<number, string> = {
  1: "https://images.unsplash.com/photo-1717386255773-1e3037c81788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  2: "https://images.unsplash.com/photo-1598023707207-276835c2b5fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  3: "https://images.unsplash.com/photo-1625465404484-448f58e5c5d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  4: "https://images.unsplash.com/photo-1701328778019-e95dedbf5346?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  5: "https://images.unsplash.com/photo-1727158810371-bf5b4bf06176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  6: "https://images.unsplash.com/photo-1664902275922-9cd136203ba1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
};

export function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Factory Setup", "Process Optimization", "DPR & Feasibility", "Quality", "Sustainable Manufacturing", "Specialized Manufacturing"];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter((project) => project.category === filter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1a237e] via-[#283593] to-[#1a237e] dark:from-[#0d1425] dark:via-[#1a237e] dark:to-[#0d1425]">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/svg%3E")`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Factory Setup Case Studies
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Proven success stories from DPR preparation to fully operational rubber manufacturing units
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-muted/30 sticky top-16 z-40 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(category)}
                className={filter === category ? "bg-[#1a237e] dark:bg-[#ff8f00]" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {filteredProjects.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No projects found in this category.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full flex flex-col hover:shadow-xl transition-shadow border-border hover:border-[#ff8f00]/50 overflow-hidden">
                      <div className="relative h-48 overflow-hidden">
                        <ImageWithFallback
                          src={projectImages[project.id]}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-[#ff8f00] text-white">
                            {project.category}
                          </Badge>
                        </div>
                      </div>

                      <CardHeader>
                        <CardTitle className="text-xl line-clamp-2">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4 text-xs">
                          <span className="flex items-center">
                            <Building2 className="h-3 w-3 mr-1" />
                            {project.client}
                          </span>
                          <span className="flex items-center">
                            <Calendar className="h-3 w-3 mr-1" />
                            {project.year}
                          </span>
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {project.description}
                        </p>
                        <h4 className="font-semibold text-sm mb-2">Key Results:</h4>
                        <ul className="space-y-1">
                          {project.results.slice(0, 3).map((result, i) => (
                            <li key={i} className="text-xs text-muted-foreground flex items-start">
                              <span className="text-[#ff8f00] mr-1.5">✓</span>
                              <span className="line-clamp-1">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>

                      <CardFooter>
                        <Button
                          asChild
                          variant="outline"
                          className="w-full hover:border-[#ff8f00] hover:text-[#ff8f00]"
                        >
                          <Link to="/contact">
                            Discuss Similar Project
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-[#1a237e] to-[#283593] dark:from-[#0d1425] dark:to-[#1a237e]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Impact by Numbers
            </h2>
            <p className="text-gray-200 max-w-2xl mx-auto">
              Real results delivered to clients across India
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "25+", label: "Projects Completed" },
              { value: "₹150+ Cr", label: "Project Value" },
              { value: "500+", label: "Jobs Created" },
              { value: "100%", label: "Success Rate" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-[#ff8f00] mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Become the Next Success Story?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss how I can help bring your rubber manufacturing vision to life
            </p>
            <Button
              asChild
              size="lg"
              className="bg-[#1a237e] hover:bg-[#283593] dark:bg-[#ff8f00] dark:hover:bg-[#f57c00]"
            >
              <Link to="/contact">
                Schedule Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
