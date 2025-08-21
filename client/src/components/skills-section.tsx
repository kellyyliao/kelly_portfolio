import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const skills = [
  { name: "Project Management"},
  { name: "Leadership"},
  { name: "Communication"},
  { name: "Creativity"},
  { name: "Problem Solving"},
  { name: "Graphic Design"},
];
export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Skills & Expertise</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              className="px-4 py-2 rounded-full bg-white text-gray-800 shadow-sm border border-gray-200 
                 text-base font-medium transition-all"
                >
                            {skill.name}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>
                );
              }