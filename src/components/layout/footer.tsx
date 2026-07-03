export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl font-semibold mb-4">E.A. Associates</h3>
            <p className="text-primary-foreground/70 max-w-sm leading-relaxed">
              Precision tax strategies for individuals and businesses, and comprehensive US taxation education for the next generation of professionals.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg font-medium mb-4 text-primary-foreground/90">Services</h4>
            <ul className="space-y-3 text-primary-foreground/70 text-sm">
              <li>Individual Returns</li>
              <li>Corporate Tax Planning</li>
              <li>IRS Representation</li>
              <li>Advisory Services</li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-medium mb-4 text-primary-foreground/90">Education</h4>
            <ul className="space-y-3 text-primary-foreground/70 text-sm">
              <li>EA Exam Prep</li>
              <li>Tax Code Seminars</li>
              <li>Ethics in Taxation</li>
              <li>Corporate Workshops</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between text-sm text-primary-foreground/50">
          <p>© {new Date().getFullYear()} E.A. Associates. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
