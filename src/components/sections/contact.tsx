import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out. We will get back to you shortly.",
      });
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-accent/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-border">
          
          <div className="bg-primary text-primary-foreground p-10 md:p-12 md:w-2/5 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-3xl mb-4">Let's Connect</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed mb-10">
                Whether you need expert tax preparation or are interested in taking a course, we are here to help. Send a message to schedule a consultation.
              </p>
              
              <div className="space-y-6">
                <div>
                  <p className="text-xs text-primary-foreground/50 uppercase tracking-widest font-bold mb-1">Office</p>
                  <p className="text-sm font-medium">100 Financial District Blvd<br/>Suite 400<br/>San Francisco, CA 94104</p>
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/50 uppercase tracking-widest font-bold mb-1">Contact</p>
                  <p className="text-sm font-medium">inquiries@ea-associates.com<br/>+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 md:p-12 md:w-3/5">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" required className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" required className="bg-background" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" required className="bg-background" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="interest">I am interested in...</Label>
                <select 
                  id="interest" 
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  required
                >
                  <option value="">Select an option</option>
                  <option value="tax-prep">Tax Preparation Services</option>
                  <option value="consulting">Business Advisory</option>
                  <option value="courses">Taxation Courses</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={4} required className="bg-background resize-none" />
              </div>

              <Button type="submit" className="w-full h-12 text-base rounded-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
