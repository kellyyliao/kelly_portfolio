import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/kellylxl/",
  },
  {
    name: "Email",
    icon: Mail,
    href: "mailto:kellyliao128@gmail.com",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thanks for visiting! Feel free to reach out, I'm always open for 
         new opportunities and connections!
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {socialLinks.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2"
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-12 w-12"
                    >
                      <link.icon className="h-6 w-6" />
                    </Button>
                    <span className="font-medium">{link.name}</span>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        {/* Legal / Copyright line */}
          <p className="text-center text-sm text-muted-foreground mt-12">
            © 2025 Kelly Liao. All rights reserved.
          </p>
      </div>
        </section>
        );
        }
