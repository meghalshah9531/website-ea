import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Individual Tax Preparation",
    description: "Comprehensive tax return preparation for individuals, optimizing deductions while ensuring strict compliance with current US tax laws.",
    features: ["W-2 and 1099 processing", "Investment & real estate tax", "Multi-state returns"]
  },
  {
    title: "Small Business Taxation",
    description: "Strategic tax planning and filing for LLCs, S-Corps, and partnerships. We help structure your business for maximum tax efficiency.",
    features: ["Schedule C & Corporate Returns", "Quarterly estimated taxes", "Entity structuring advisory"]
  },
  {
    title: "IRS Representation",
    description: "As an Enrolled Agent, I have unlimited practice rights before the IRS to represent you in audits, collections, and appeals.",
    features: ["Audit defense", "Penalty abatement", "Installment agreements"]
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest uppercase text-secondary mb-4"
          >
            Advisory & Preparation
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-primary mb-6"
          >
            Clarity in complex financial landscapes.
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            From annual filings to long-term strategic planning, receive the dedicated attention and expertise your finances deserve.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white p-8 md:p-10 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
            >
              <h4 className="font-serif text-2xl text-primary font-semibold mb-4">{service.title}</h4>
              <p className="text-muted-foreground mb-8 line-clamp-3 md:line-clamp-none">{service.description}</p>
              
              <ul className="space-y-3">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3 text-sm text-foreground/80">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
