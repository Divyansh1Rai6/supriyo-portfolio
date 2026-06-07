import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Linkedin, FileDown } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";
import { personalInfo, whatsappConfig } from "../../lib/supriyo-data";
import { useState } from "react";
import { toast } from "sonner";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your inquiry! I'll get back to you within 24 hours.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      projectType: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(whatsappConfig.message);
    const url = `https://wa.me/${whatsappConfig.phoneNumber}?text=${message}`;
    window.open(url, "_blank");
  };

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
              Let's Build Your Rubber Manufacturing Success
            </h1>
            <p className="text-xl text-gray-200">
              Schedule a free consultation to discuss your project requirements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground mb-8">
                    I'm here to help you navigate your rubber manufacturing journey. Reach out through any of these channels.
                  </p>
                </div>

                {/* Contact Methods */}
                <Card className="border-border">
                  <CardContent className="p-6 space-y-6">
                    <div className="flex items-start">
                      <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                        <Mail className="h-5 w-5 text-[#1a237e] dark:text-[#ff8f00]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">Email</h4>
                        <a
                          href={`mailto:${personalInfo.email}`}
                          className="text-sm text-muted-foreground hover:text-[#ff8f00] transition-colors break-all"
                        >
                          {personalInfo.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                        <Phone className="h-5 w-5 text-[#1a237e] dark:text-[#ff8f00]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">Phone</h4>
                        <p className="text-sm text-muted-foreground">{personalInfo.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                        <MapPin className="h-5 w-5 text-[#1a237e] dark:text-[#ff8f00]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">Location</h4>
                        <p className="text-sm text-muted-foreground">{personalInfo.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                        <Clock className="h-5 w-5 text-[#1a237e] dark:text-[#ff8f00]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">Response Time</h4>
                        <p className="text-sm text-muted-foreground">Within 24 hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <Button
                    onClick={handleWhatsApp}
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white"
                    size="lg"
                  >
                    <MessageSquare className="mr-2 h-5 w-5" />
                    Chat on WhatsApp
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    <a href={personalInfo.resumeUrl} download>
                      <FileDown className="mr-2 h-5 w-5" />
                      Download Resume
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="mr-2 h-5 w-5" />
                      Connect on LinkedIn
                    </a>
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card className="border-2 border-border">
                  <CardHeader>
                    <CardTitle className="text-2xl">Send a Message</CardTitle>
                    <CardDescription>
                      Fill out the form below and I'll get back to you as soon as possible
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            required
                            className="mt-2"
                          />
                        </div>

                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your.email@example.com"
                            required
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91-XXXXXXXXXX"
                            className="mt-2"
                          />
                        </div>

                        <div>
                          <Label htmlFor="company">Company Name</Label>
                          <Input
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your company"
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="projectType">Project Type *</Label>
                        <Input
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          placeholder="e.g., DPR Preparation, Factory Setup, Process Optimization"
                          required
                          className="mt-2"
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Project Details *</Label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Please describe your project requirements, timeline, and any specific challenges you're facing..."
                          required
                          rows={6}
                          className="mt-2"
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-[#1a237e] hover:bg-[#283593] dark:bg-[#ff8f00] dark:hover:bg-[#f57c00]"
                        size="lg"
                      >
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        By submitting this form, you agree to be contacted regarding your inquiry.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Quick answers to common questions about my consulting services
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                question: "What is your typical project timeline?",
                answer: "Project timelines vary based on scope. DPR preparation typically takes 2-4 weeks, while complete factory setup consulting can range from 6-12 months depending on complexity.",
              },
              {
                question: "Do you work with startups or only established companies?",
                answer: "I work with both! Whether you're a first-time entrepreneur or an established manufacturer looking to expand, I provide tailored support for your specific needs.",
              },
              {
                question: "What is your consultation fee structure?",
                answer: "My fees are project-based and depend on scope, complexity, and duration. Contact me for a free initial consultation and customized quote.",
              },
              {
                question: "Can you help with government approvals and financing?",
                answer: "Yes! I provide comprehensive DPR documentation that supports bank financing applications and help navigate regulatory compliance requirements.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-border h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
