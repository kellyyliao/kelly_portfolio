
import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLinkIcon as ExternalLink, Github } from "lucide-react";
import figmaImage from "@/assets/figma.png";
import marketingImage from "@/assets/marketing-consultancy.png";

type Project = {
  title: string;
  description: string;
  image: string;
};

const projects: Project[] = [
  {
    title: "Fashion Design Capstone",
    description:
      "Capstone project focused on fashion design, created a sustainable tote bag from scratch. Full description for more details.",
    image: "/src/assets/fashion.png"
  },
  {
    title: "Graphic Design Sponsorship",
    description:
      "Designed corporate relations sponsorship packages utilizing Figma, a graphic design software. Full description for more details.", 
    image: figmaImage,
  },
  {
    title: "Marketing Consultancy Project",
    description:
      "Marketing consultancy program where a project team partners with local business to assist with digital marketing. Full description for more details.", 
    image: marketingImage,
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are some projects I've worked on across different areas of interest. Each project showcases my unique skills and experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full flex flex-col">
                <CardContent className="p-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 flex-grow">
                      {project.description}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex gap-2"
                        onClick={() => setSelectedProject(project)}
                      >
                        <ExternalLink className="h-4 w-4" />
                        Full Description
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full-Screen Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-lg w-full text-center relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-gray-800"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-4">{selectedProject.title}</h2>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-48 object-cover mb-4"
            />
            <p className="text-gray-700">
              {/* Edit your detailed description text here */}
              {selectedProject.title === "Graphic Design Sponsorship" 
                ? "Designed sponsorship packages for corporate relations portfolio using Figma. Created themes, designed pages, and added written content. This project combines design skills with attention to detail and creativity."
                :selectedProject.title === "Marketing Consultancy Project" 
                ? "As the project manager of a four member team in a marketing consultancy program, I led our partnership with a local business, working on content creation and editing to enhance their digital marketing and online presence. This project allowed me to apply my leadership skills and communication skills."
                 : selectedProject.title === "Fashion Design Capstone" 
                ? "For my fashion design capstone, I focused on sustainability by creating an eco-friendly material tote bag. The process started from pattern drafting, to material selection, to cut and sew to adding the finishing touches. The project took over 20 hours of detailed craftsmanship and dedication. This project allowed me to combine my interests in fashion and sustainability."
                :""
              }
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
