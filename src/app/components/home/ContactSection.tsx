import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { personalInfo } from "../../../lib/supriyo-data";
import { useState } from "react";
import { toast } from "sonner";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    toast.success("Thank you! Your message has been sent. I'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-[#ff8f00] mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to start your rubber manufacturing project? Let's discuss how I can help.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                  <Mail className="h-6 w-6 text-[#1a237e] dark:text-[#ff8f00]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-muted-foreground hover:text-[#ff8f00] transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                  <Phone className="h-6 w-6 text-[#1a237e] dark:text-[#ff8f00]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>
                  <p className="text-muted-foreground">{personalInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 p-3 rounded-lg mr-4">
                  <MapPin className="h-6 w-6 text-[#1a237e] dark:text-[#ff8f00]" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Location</h4>
                  <p className="text-muted-foreground">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1a237e] to-[#283593] dark:from-[#ff8f00]/10 dark:to-[#ff8f00]/5 rounded-lg p-6 border border-[#1a237e]/20 dark:border-[#ff8f00]/20">
              <h4 className="text-white dark:text-foreground font-semibold mb-2">
                Why Choose Me?
              </h4>
              <ul className="space-y-2 text-sm text-gray-200 dark:text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-[#ff8f00] mr-2">✓</span>
                  IIT Kharagpur pedigree with proven track record
                </li>
                <li className="flex items-start">
                  <span className="text-[#ff8f00] mr-2">✓</span>
                  25+ successful factory setup projects
                </li>
                <li className="flex items-start">
                  <span className="text-[#ff8f00] mr-2">✓</span>
                  End-to-end project management expertise
                </li>
                <li className="flex items-start">
                  <span className="text-[#ff8f00] mr-2">✓</span>
                  100% client satisfaction rate
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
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
                <Label htmlFor="message">Project Details *</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project requirements..."
                  required
                  rows={5}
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

              <p className="text-sm text-muted-foreground text-center">
                Or{" "}
                <Link to="/contact" className="text-[#ff8f00] hover:underline">
                  visit the full contact page
                </Link>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
