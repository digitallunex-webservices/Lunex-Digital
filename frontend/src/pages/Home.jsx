import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Code2,
  Zap,
  Star,
  CheckCircle2,
} from "lucide-react";

import PageWrapper from "../components/PageWrapper";
import AnimatedBackground from "../components/AnimatedBackground";
import { AnimatedText, TypingText } from "../components/AnimatedText";
import Reveal, { StaggerContainer, StaggerItem } from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import ReviewCard from "../components/ReviewCard";
import CountUp from "../components/CountUp";
import Loader from "../components/Loader";
import API from "../api/axios";
import {
  services,
  features,
  processSteps,
  stats,
  techStack,
} from "../data/siteData";

export default function Home() {
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  useEffect(() => {
    API.get("/reviews")
      .then((res) => setReviews(res.data.data.slice(0, 3)))
      .catch(() => setReviews([]))
      .finally(() => setLoadingReviews(false));
  }, []);

  return (
    <PageWrapper>
      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
        <AnimatedBackground dense />

        <div className="container-x relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge mb-6">
                <Sparkles size={14} /> Full-Stack Web Development Agency
              </span>
            </motion.div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-white mb-6">
              <AnimatedText
                text="We Build Digital"
                highlight={[]}
              />
              <br />
              <AnimatedText
                text="Experiences That Scale"
                highlight={["Experiences", "Scale"]}
                delay={0.3}
              />
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-lg sm:text-xl text-slate-400 mb-3 h-8"
            >
              <span className="text-slate-300">We craft </span>
              <TypingText
                phrases={[
                  "MERN Stack Apps.",
                  "Next.js Websites.",
                  "Vue & Angular Apps.",
                  ".NET Solutions.",
                  "WordPress Sites.",
                ]}
                className="gradient-text font-semibold"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="max-w-2xl mx-auto text-slate-400 leading-relaxed mb-9"
            >
              Lunex Digital is a team of passionate engineers and designers
              building premium, high-performance websites & web applications
              that help your business stand out and grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/book-now" className="btn-primary group w-full sm:w-auto">
                Start Your Project
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link to="/projects" className="btn-ghost w-full sm:w-auto">
                View Our Work
              </Link>
            </motion.div>

            {/* trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-500"
            >
              {["No-risk consultation", "On-time delivery", "100% custom code"].map(
                (t) => (
                  <span key={t} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-accent-400" />
                    {t}
                  </span>
                )
              )}
            </motion.div>
          </div>
        </div>

        {/* scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-primary-400" />
          </div>
        </motion.div>
      </section>

      {/* ============ TECH MARQUEE ============ */}
      <section className="py-10 border-y border-white/10 bg-dark-300/50 overflow-hidden">
        <div className="container-x mb-6">
          <p className="text-center text-slate-500 text-sm uppercase tracking-widest">
            Technologies We Master
          </p>
        </div>
        <div className="relative">
          <div className="marquee-track gap-12">
            {[...techStack, ...techStack].map((tech, i) => (
              <div
                key={i}
                className="flex items-center gap-3 whitespace-nowrap px-6 py-2"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: tech.color }}
                />
                <span className="font-display text-xl font-semibold text-slate-300">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
          {/* fade edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-dark to-transparent" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-dark to-transparent" />
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="section">
        <div className="container-x">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} direction="up" delay={i * 0.1}>
                <div className="glass p-8 text-center glass-hover">
                  <div className="font-display text-4xl md:text-5xl font-bold gradient-text">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-slate-400 text-sm mt-2">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES PREVIEW ============ */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            badge="What We Do"
            title="Services That Power Your Growth"
            subtitle="From idea to launch, we offer end-to-end web development services using the latest technologies."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="btn-ghost group">
              Explore All Services
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="section bg-dark-300/40 relative overflow-hidden">
        <div className="blob w-[30rem] h-[30rem] bg-primary-600/10 top-0 right-0" />
        <div className="container-x relative">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="badge mb-4">Why Lunex</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">
                Your Partner in{" "}
                <span className="gradient-text">Digital Success</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8">
                We don't just write code — we build relationships and products
                that drive real business value. Here's what sets us apart.
              </p>
              <StaggerContainer className="space-y-5">
                {features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <StaggerItem key={f.title}>
                      <div className="flex gap-4 group">
                        <div className="w-12 h-12 shrink-0 grid place-items-center rounded-xl bg-gradient-to-br from-primary-600/20 to-accent-500/20 border border-white/10 group-hover:scale-110 transition">
                          <Icon className="w-6 h-6 text-primary-300" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white mb-1">
                            {f.title}
                          </h3>
                          <p className="text-slate-400 text-sm leading-relaxed">
                            {f.desc}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>

            {/* Visual card */}
            <Reveal direction="left">
              <div className="relative">
                <div className="glass p-8 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-600/30 rounded-full blur-3xl" />
                  <div className="flex items-center gap-3 mb-6">
                    <Code2 className="w-8 h-8 text-accent-400" />
                    <span className="font-display text-xl font-semibold text-white">
                      Clean. Scalable. Fast.
                    </span>
                  </div>
                  <div className="space-y-3 font-mono text-sm">
                    {[
                      { c: "text-fuchsia-400", t: "const lunex = {" },
                      { c: "text-accent-400 pl-4", t: 'quality: "premium",' },
                      { c: "text-accent-400 pl-4", t: 'delivery: "on-time",' },
                      { c: "text-accent-400 pl-4", t: "support: 24/7," },
                      { c: "text-fuchsia-400", t: "};" },
                    ].map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15 }}
                        className={line.c}
                      >
                        {line.t}
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="glass p-4 text-center">
                      <Zap className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">Lightning Fast</p>
                    </div>
                    <div className="glass p-4 text-center">
                      <Star className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                      <p className="text-xs text-slate-400">Premium Quality</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            badge="Our Process"
            title="How We Bring Ideas to Life"
            subtitle="A proven, transparent workflow that keeps you involved at every step."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <Reveal key={step.no} direction="up" delay={i * 0.12}>
                <div className="relative glass p-7 h-full glass-hover group">
                  <div className="font-display text-5xl font-bold text-white/5 group-hover:text-primary-500/20 transition absolute top-4 right-5">
                    {step.no}
                  </div>
                  <div className="w-12 h-12 grid place-items-center rounded-xl bg-gradient-to-br from-primary-600 to-accent-500 text-white font-bold mb-5">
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
      </section>

      {/* ============ TESTIMONIALS PREVIEW ============ */}
      <section className="section bg-dark-300/40">
        <div className="container-x">
          <SectionHeading
            badge="Testimonials"
            title="Loved by Clients Worldwide"
            subtitle="Don't just take our word for it — here's what our clients say."
          />
          {loadingReviews ? (
            <Loader label="Loading reviews..." />
          ) : reviews.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <ReviewCard key={review._id} review={review} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-500">
              No reviews yet. Be the first to leave one!
            </p>
          )}
          <div className="text-center mt-12">
            <Link to="/reviews" className="btn-ghost group">
              Read All Reviews
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="section">
        <div className="container-x">
          <Reveal direction="scale">
            <div className="relative rounded-3xl overflow-hidden border border-primary-500/20 bg-gradient-to-br from-primary-900/40 via-dark-100 to-accent-900/30 p-10 md:p-16 text-center">
              <div className="absolute top-0 left-1/4 w-80 h-80 bg-primary-600/30 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-500/20 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-5">
                  Ready to Build Something{" "}
                  <span className="gradient-text">Amazing?</span>
                </h2>
                <p className="text-slate-300 max-w-2xl mx-auto mb-9 leading-relaxed">
                  Let's turn your idea into a stunning, high-performing digital
                  product. Get a free consultation today.
                </p>
                <Link to="/book-now" className="btn-primary group">
                  Book Your Project Now
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
