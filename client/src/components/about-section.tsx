import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
// Import your photo from the assets folder once you add it
// import yourPhoto from "@/assets/your-photo.jpg";

export default function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              {/* Once you add your photo to the assets folder, 
                  uncomment the import above and replace the src below with {yourPhoto} */}
              <img
                src="/src/assets/kelly-profile.png"
                alt="Kelly Liao"
                className="w-full h-[400px] object-contain object-center"
              />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-semibold tracking-tight gradient-text">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            I'm an third year business student concentrating in Management
            Information System (MIS) and Operations Management, with interests in software engineering and technology management.
          </p>

          <div className="my-6">
            <h3 className="text-2xl font-medium mb-3">
              Kelly in Five Characteristics:
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-medium">
                {" "}
                Analytical
              </span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-medium">
               Innovative
              </span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-medium">
                Problem Solver
              </span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-medium">
                Detail oriented
              </span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-medium">
                Creative
              </span>
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full font-medium">
                Strategic
              </span>
            </div>
          </div>

          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            </p>
        </motion.div>
      </div>
    </section>
  );
}
