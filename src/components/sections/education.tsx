import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-secondary mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Education & Courses
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Master the craft of US Taxation.
            </h3>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8">
              Tax law isn't just about memorizing rules; it's about understanding the logic behind the code. I offer structured, intensive courses designed for aspiring Enrolled Agents, accounting students, and professionals looking to deepen their expertise.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <h4 className="text-xl font-serif font-semibold mb-2">EA Exam Prep Masterclass</h4>
                <p className="text-sm text-primary-foreground/70 mb-4">A comprehensive breakdown of all three parts of the Special Enrollment Examination. Deep dives into individual and business taxation logic.</p>
                <div className="flex items-center gap-2 text-secondary text-sm font-semibold uppercase tracking-wide cursor-pointer hover:opacity-80 transition-opacity">
                  View Syllabus <ArrowRight className="w-4 h-4" />
                </div>
              </div>
              <div className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <h4 className="text-xl font-serif font-semibold mb-2">Corporate Tax Foundations</h4>
                <p className="text-sm text-primary-foreground/70 mb-4">A practical, real-world approach to understanding S-Corps, C-Corps, and Partnerships. Perfect for junior accountants.</p>
                <div className="flex items-center gap-2 text-secondary text-sm font-semibold uppercase tracking-wide cursor-pointer hover:opacity-80 transition-opacity">
                  View Syllabus <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90 rounded-full px-8">
              Browse All Courses
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] rounded-2xl overflow-hidden"
          >
            <img 
              src="/images/education.jpg" 
              alt="Tax education and studying" 
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=1200";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
