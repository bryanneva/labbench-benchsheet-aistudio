/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Beaker, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  ClipboardCheck, 
  Clock, 
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline'; 
  className?: string;
  [key: string]: any;
}) => {
  const baseStyles = "min-w-[48px] min-h-[48px] px-6 py-3 font-semibold transition-all active:scale-95 flex items-center justify-center gap-2 rounded-none";
  const variants = {
    primary: "bg-primary text-white hover:bg-blue-700",
    secondary: "bg-text-main text-white hover:bg-zinc-800",
    outline: "border-2 border-primary text-primary hover:bg-primary/5"
  };

  return (
    <motion.button 
      whileTap={{ scale: 0.96 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`py-16 md:py-24 px-6 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/20">
      {/* Navigation */}
      <nav className="h-20 border-b border-black/5 bg-surface sticky top-0 z-50 px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary flex items-center justify-center">
            <Beaker className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">BenchJoy</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#workflow" className="hover:text-primary transition-colors">Workflow</a>
          <a href="#compliance" className="hover:text-primary transition-colors">Compliance</a>
          <Button variant="primary" className="h-12 px-8">Request Demo</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="flex flex-col items-center text-center lg:text-left lg:flex-row lg:items-center gap-12 pt-12 md:pt-20">
        <div className="flex-1 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight max-w-[44ch]">
              Stop Fighting Paperwork. <br />
              <span className="text-primary">Start Doing Science.</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl md:text-2xl text-text-main/70 max-w-2xl leading-relaxed"
          >
            The first digital benchsheet designed for the cleanroom. Capture accurate data in 2 clicks, automate GLP compliance, and eliminate inventory waste.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="primary" className="text-lg">
              Request Demo <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" className="text-lg">
              View Compliance Specs
            </Button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex-1 relative w-full aspect-square md:aspect-video lg:aspect-square bg-white border border-black/5 shadow-2xl overflow-hidden"
        >
          {/* Mock Interface Preview */}
          <div className="absolute inset-0 p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b pb-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-status-green animate-pulse" />
                <span className="font-mono text-sm tabular-nums">BATCH #4402-B</span>
              </div>
              <ShieldCheck className="text-primary w-6 h-6" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border bg-bg-gray/50 space-y-2">
                <span className="text-xs uppercase font-bold opacity-50">Temp Control</span>
                <div className="text-3xl font-bold tabular-nums">22.4°C</div>
              </div>
              <div className="p-4 border bg-bg-gray/50 space-y-2">
                <span className="text-xs uppercase font-bold opacity-50">pH Level</span>
                <div className="text-3xl font-bold tabular-nums">7.42</div>
              </div>
            </div>
            <div className="flex-1 border-2 border-dashed border-primary/20 flex items-center justify-center bg-primary/5">
              <div className="text-center space-y-2">
                <Zap className="w-8 h-8 text-primary mx-auto" />
                <p className="font-bold">Scan Reagent Barcode</p>
                <p className="text-xs opacity-60">Glove-optimized focus area</p>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Workflow Grid */}
      <div id="workflow" className="bg-surface border-y border-black/5">
        <Section>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-6">
              <div className="w-14 h-14 bg-primary/10 flex items-center justify-center">
                <Zap className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold">Active Capture</h3>
              <p className="text-lg text-text-main/70 leading-relaxed">
                Replace pens with barcodes for 100% accurate, real-time data. Designed for rapid interaction even with double nitrile gloves.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-14 h-14 bg-status-red/10 flex items-center justify-center">
                <AlertCircle className="text-status-red w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold">Auto-Validation</h3>
              <p className="text-lg text-text-main/70 leading-relaxed">
                Automated "hard stops" prevent the use of expired reagents or uncalibrated equipment. Catch errors before they become deviations.
              </p>
            </div>
            <div className="space-y-6">
              <div className="w-14 h-14 bg-status-green/10 flex items-center justify-center">
                <ClipboardCheck className="text-status-green w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold">Instant Compliance</h3>
              <p className="text-lg text-text-main/70 leading-relaxed">
                Generate audit-ready, ALCOA+ compliant logs in one click. No more end-of-shift transcription marathons.
              </p>
            </div>
          </div>
        </Section>
      </div>

      {/* Proof Points Section */}
      <Section id="compliance" className="text-center space-y-16">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Reclaim Your Science.</h2>
          <p className="text-xl text-text-main/70">
            Lab scientists spend <span className="text-primary font-bold tabular-nums">25%</span> of their time on manual record-keeping. BenchJoy reduces this burden to near zero, allowing your team to focus on what matters.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Time Saved", value: "85%", icon: Clock },
            { label: "Error Reduction", value: "99.9%", icon: ShieldCheck },
            { label: "Audit Prep", value: "0 min", icon: ClipboardCheck },
            { label: "ROI Realized", value: "4 mo", icon: BarChart3 },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 border border-black/5 bg-surface space-y-4"
            >
              <stat.icon className="w-6 h-6 text-primary mx-auto" />
              <div className="text-4xl font-bold tabular-nums">{stat.value}</div>
              <div className="text-sm font-bold uppercase tracking-widest opacity-50">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA Footer */}
      <div className="bg-primary text-white">
        <Section className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-4xl font-bold">Ready to digitize your lab?</h2>
            <p className="text-xl opacity-80">Join 50+ leading biotech labs using BenchJoy.</p>
          </div>
          <Button variant="secondary" className="text-lg px-12 h-16">
            Request Demo
          </Button>
        </Section>
      </div>

      {/* Trust Footer */}
      <footer className="bg-text-main text-white/50 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 text-white">
            <Beaker className="w-6 h-6" />
            <span className="text-xl font-bold">BenchJoy</span>
          </div>
          
          <div className="flex items-center gap-4 bg-white/5 px-6 py-3 border border-white/10">
            <CheckCircle2 className="text-status-green w-5 h-5" />
            <span className="text-sm font-bold tracking-wider uppercase">FDA 21 CFR Part 11 Compliant</span>
          </div>

          <div className="text-sm">
            © 2026 BenchJoy Technologies. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
