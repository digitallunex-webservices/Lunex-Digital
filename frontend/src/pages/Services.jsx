import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText } from "../components/AnimatedText";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { services, techStack, processSteps } from "../data/siteData";

export default function Services() {
  return (
    <PageWrapper>
      {/* HERO */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <AnimatedBackground />
        <div className="container-x relative z-10 text-center">
          <Reveal direction="up">
            <span className="badge mb-5">Our Services</span>
          </Reveal>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
            <AnimatedText text="Full-Stack Solutions" />
            <br />
            <AnimatedText
              text="For Every Need"
              highlight={["Every"]}
              delay={0.3}
            />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="max-w-2xl mx-auto text-slate-400 leading-relaxed"
          >
            We offer a complete range of web development services, using the
            right technology for your unique requirements.
          </motion.p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="section pt-0">
        <div className="container-x">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="section bg-dark-300/40">
        <div className="container-x">
          <SectionHeading
            badge="Tech Stack"
            title="Technologies We Work With"
            subtitle="We're proficient across the modern web ecosystem — choosing the perfect tools for your project."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {techStack.map((tech, i) => (
              <Reveal key={tech.name} direction="up" delay={(i % 4) * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass p-6 glass-hover group text-center h-full"
                >
                  <div
                    className="w-14 h-14 mx-auto mb-4 rounded-2xl grid place-items-center font-display text-xl font-bold border border-white/10 group-hover:scale-110 transition"
                    style={{
                      backgroundColor: `${tech.color}15`,
                      color: tech.color,
                    }}
                  >
                    {tech.name.charAt(0)}
                  </div>
                  <h3 className="font-display font-semibold text-white mb-1">
                    {tech.name}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {tech.desc}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            badge="How We Work"
            title="Our Development Process"
            subtitle="A clear, structured approach from concept to launch."
          />
          <div className="relative">
            {/* connecting line on desktop */}
            <div className="hidden lg:block absolute top-[3.25rem] left-0 right-0 h-px bg-gradient-to-r from-primary-500/0 via-primary-500/40 to-accent-400/0" />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, i) => (
                <Reveal key={step.no} direction="up" delay={i * 0.12}>
                  <div className="text-center">
                    <div className="relative mx-auto w-16 h-16 mb-6 grid place-items-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white font-display text-xl font-bold z-10">
                      {step.no}
                    </div>
                    <h3 className="font-display font-semibold text-white text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="section bg-dark-300/40">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <Reveal direction="right">
              <div>
                <span className="badge mb-4">Always Included</span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                  Every Project Comes With{" "}
                  <span className="gradient-text">More</span>
                </h2>
                <p className="text-slate-400 leading-relaxed mb-8">
                  We go the extra mile so you get a complete, polished product —
                  not just code.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Responsive Design",
                    "SEO Optimization",
                    "Fast Performance",
                    "Clean, Documented Code",
                    "Cross-browser Support",
                    "Security Best Practices",
                    "Ongoing Support",
                    "Source Code Ownership",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-slate-300 text-sm"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-accent-400 shrink-0"
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="left">
              <div className="relative rounded-3xl overflow-hidden border border-primary-500/20 bg-gradient-to-br from-primary-900/40 via-dark-100 to-accent-900/30 p-10 text-center">
                <div className="absolute top-0 right-0 w-60 h-60 bg-primary-600/30 rounded-full blur-3xl" />
                <div className="relative">
                  <h3 className="font-display text-2xl font-bold text-white mb-4">
                    Have a Project in Mind?
                  </h3>
                  <p className="text-slate-300 mb-8 leading-relaxed">
                    Let's discuss your requirements and build something
                    exceptional together.
                  </p>
                  <Link to="/book-now" className="btn-primary group">
                    Get Started
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
