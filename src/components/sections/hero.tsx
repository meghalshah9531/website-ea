import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              Licensed Enrolled Agent
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-primary leading-[1.1] mb-6">
              Precision you <br className="hidden md:block"/> can trust. <br className="hidden md:block"/>
              <span className="text-secondary italic">Knowledge</span> you can build on.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Expert tax preparation and strategic advisory services. Dedicated to solving complex tax scenarios and teaching the craft of US taxation.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button size="lg" className="rounded-full px-8 text-base h-12 w-full sm:w-auto" onClick={() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}>
                Book a Consultation
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 text-base h-12 w-full sm:w-auto bg-transparent border-primary/20 hover:bg-primary/5 text-primary" onClick={() => {
                document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
              }}>
                Explore Courses
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[500px] lg:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="/images/hero.jpg" 
              alt="Elegant professional office setting" 
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                // Fallback if image not generated yet
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200";
              }}
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
