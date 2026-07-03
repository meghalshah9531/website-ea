import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="aspect-[4/5] rounded-xl overflow-hidden shadow-xl"
            >
              <img 
                src="/images/about.jpg" 
                alt="Enrolled Agent professional portrait" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </motion.div>
            <div className="absolute -bottom-8 -right-8 bg-secondary text-secondary-foreground p-8 rounded-xl shadow-lg max-w-[240px] hidden md:block">
              <p className="font-serif text-3xl font-bold mb-2">15+</p>
              <p className="text-sm font-medium opacity-90">Years navigating the complexities of US Tax Law.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <h2 className="text-sm font-bold tracking-widest uppercase text-secondary mb-4">About The Practice</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight">
                Federally licensed. <br /> Personally invested.
              </h3>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  As an Enrolled Agent (EA), I am a federally licensed tax practitioner empowered by the U.S. Department of the Treasury to represent taxpayers before the IRS.
                </p>
                <p>
                  My practice is built on a dual foundation: meticulously preparing taxes for individuals and businesses, and translating that complex code into accessible education for aspiring tax professionals. I don't just fill out forms—I engineer strategies that protect your wealth and ensure absolute compliance.
                </p>
                <p>
                  Whether you are a small business owner looking for a reliable partner every filing season, or a student ready to master the intricacies of US taxation, you will find a calm, organized, and deeply knowledgeable approach here.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 pt-10 border-t border-border">
                <div>
                  <h4 className="font-serif text-xl text-primary font-semibold mb-2">Tax Practitioner</h4>
                  <p className="text-sm text-muted-foreground">Strategic preparation and IRS representation.</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl text-primary font-semibold mb-2">Educator</h4>
                  <p className="text-sm text-muted-foreground">Curriculum design and interactive instruction.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
