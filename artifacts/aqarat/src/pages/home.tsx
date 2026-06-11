import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ChevronRight,
  Building,
  FileText,
  Gavel,
  Scale,
  Briefcase,
  GraduationCap,
  Users,
  Shield,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Investors", href: "#investors" },
  { label: "Developers", href: "#developers" },
  { label: "Professionals", href: "#professionals" },
  { label: "Media", href: "#news" },
];

const heroStats = [
  { icon: Building, value: "850+", label: "Registered Projects", delay: 0.6 },
  {
    icon: Users,
    value: "12,000+",
    label: "Licensed Professionals",
    delay: 0.75,
  },
  { icon: Shield, value: "100%", label: "Digital e-Services", delay: 0.9 },
];

export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const solid = scrolled || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, ease: EASE },
  };

  const stagger = {
    initial: {},
    whileInView: {
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const item = {
    initial: { opacity: 0, y: 20 },
    whileInView: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: EASE },
    },
  };

  return (
    <div className="min-h-screen w-full bg-background selection:bg-primary/20 selection:text-primary">
      {/* Navbar */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${solid ? "bg-background/95 backdrop-blur-md border-b border-border/40 shadow-sm" : "bg-transparent border-b border-white/10"}`}
      >
        <div
          className={`container mx-auto px-6 flex items-center justify-between transition-all duration-500 ${scrolled ? "h-16" : "h-20 lg:h-24"}`}
        >
          <Link href="/">
            <img
              src="/brand/aqarat-logo-transparent.png"
              alt="Aqarat Logo"
              className={`object-contain transition-all duration-500 ${solid ? "h-11 lg:h-12 brightness-100 invert-0" : "h-12 lg:h-14 brightness-0 invert"}`}
            />
          </Link>

          {/* Desktop menu */}
          <div
            className={`hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide transition-colors duration-500 ${solid ? "text-foreground/80" : "text-white/90"}`}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`transition-colors ${solid ? "hover:text-primary" : "hover:text-accent"}`}
              >
                {link.label}
              </a>
            ))}
            <span
              className={`w-px h-4 transition-colors duration-500 ${solid ? "bg-border" : "bg-white/30"}`}
            ></span>
            <button
              className={`font-sans font-semibold transition-colors flex items-center gap-2 ${solid ? "text-primary hover:text-primary/80" : "text-white hover:text-accent"}`}
            >
              <span className="font-arabic text-lg leading-none">العربية</span>
            </button>
            <Button
              className={`rounded-none px-6 transition-all duration-500 ${solid ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-none" : "bg-white/10 text-white border border-white/30 backdrop-blur-sm hover:bg-white/20"}`}
            >
              e-Services
            </Button>
          </div>

          {/* Mobile / tablet toggle */}
          <button
            className={`lg:hidden p-2 -mr-2 transition-colors ${solid ? "text-foreground" : "text-white"}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile / tablet dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              className="lg:hidden overflow-hidden bg-background border-t border-border/40"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <div className="container mx-auto px-6 py-6 flex flex-col">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 text-base font-medium text-foreground/80 hover:text-primary border-b border-border/40 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <button className="py-3 text-left text-base font-semibold text-primary hover:text-primary/80 border-b border-border/40 transition-colors flex items-center gap-2">
                  <span className="font-arabic text-lg leading-none">
                    العربية
                  </span>
                  <span className="text-sm font-sans">Arabic</span>
                </button>
                <Button className="mt-5 w-full rounded-none bg-primary text-primary-foreground hover:bg-primary/90 h-12">
                  e-Services
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center pt-28 lg:pt-10 overflow-hidden bg-secondary">
        {/* Full-screen background image */}
        <motion.img
          src="/assets/hero-modern.png"
          alt="Modern Lusail Skyline"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 4, ease: "easeOut" }}
        />
        {/* Scrims for depth and legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/85 via-secondary/45 to-secondary/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-secondary/20" />
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-secondary/70 to-transparent" />

        {/* Glass content card */}
        <div className="container relative z-10 px-6 py-24">
          <motion.div
            className="max-w-lg lg:ml-8 xl:ml-12 p-7 md:p-9 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 border border-white/25 bg-white/5 backdrop-blur-sm text-white text-xs font-semibold tracking-widest uppercase rounded-sm">
              <Shield className="w-4 h-4" />
              <span>Real Estate Regulatory Authority</span>
            </div>
            <div className="overflow-hidden mb-4">
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl font-serif leading-[1.08] tracking-tight"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.2 }}
              >
                Empowering <br />
                <span className="text-accent italic font-light">
                  Qatar's
                </span>{" "}
                Real Estate <br />
                Future.
              </motion.h1>
            </div>
            <motion.p
              className="text-base md:text-lg text-white/85 mb-6 max-w-md font-sans font-light leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              Fostering a transparent, sustainable, and competitive real estate
              sector. We regulate, protect, and guide the market toward global
              excellence.
            </motion.p>
            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm px-8 h-12 text-base shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5"
              >
                Explore Services
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-sm px-8 h-12 text-base border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white transition-all"
              >
                Read Regulations
              </Button>
            </motion.div>

            {/* Market Confidence stat — now within the same box */}
            <motion.div
              className="mt-6 pt-5 border-t border-white/15"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              <div className="text-xs font-light uppercase tracking-widest text-white/85 mb-1.5">
                Market Confidence
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                <span className="text-2xl md:text-3xl font-serif">QR 50B+</span>
                <span className="text-sm font-light text-white/85">
                  in regulated projects ensuring investor security.
                </span>
              </div>
              <div className="w-8 h-0.5 bg-accent mt-3" />
            </motion.div>
          </motion.div>

          {/* In-flow stat cards — below hero card (under lg) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 max-w-lg sm:max-w-2xl lg:hidden">
            {heroStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex items-center gap-4 sm:flex-col sm:items-start p-5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: stat.delay }}
              >
                <motion.div
                  className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/20 border border-accent/30 text-accent shrink-0"
                  animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: i * 0.6,
                        }
                  }
                >
                  <stat.icon className="w-5 h-5" />
                </motion.div>
                <div>
                  <div className="text-2xl font-serif leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-light uppercase tracking-widest text-white/85">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating stat cards — right side (lg and up) */}
        <div className="hidden lg:flex flex-col gap-4 absolute right-12 xl:right-16 2xl:right-28 top-[56%] -translate-y-1/2 z-10 w-60 xl:w-64">
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex items-center gap-4 p-5 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl text-white"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: stat.delay }}
            >
              <motion.div
                className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/20 border border-accent/30 text-accent shrink-0"
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.6,
                      }
                }
              >
                <stat.icon className="w-5 h-5" />
              </motion.div>
              <div>
                <div className="text-2xl font-serif leading-none mb-1">
                  {stat.value}
                </div>
                <div className="text-xs font-light uppercase tracking-widest text-white/85">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About/Mission */}
      <section
        id="about"
        className="py-24 md:py-32 bg-background relative overflow-hidden"
      >
        <div className="container px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              {...fadeIn}
              className="relative aspect-square md:aspect-[4/5] overflow-hidden"
            >
              <img
                src="/assets/about.png"
                alt="Modern Architecture"
                className="w-full h-full object-cover rounded-sm"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary -z-10" />
            </motion.div>

            <motion.div {...fadeIn} className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif text-secondary leading-tight">
                Trust, Transparency,
                <br />& Stewardship.
              </h2>
              <div className="w-12 h-1 bg-accent" />
              <p className="text-lg text-foreground/70 font-light leading-relaxed">
                As the official regulatory body, Aqarat establishes the
                foundations of a thriving real estate market. We safeguard
                investor rights, oversee development compliance, and elevate
                professional standards across the sector.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border/50">
                <div>
                  <h3 className="text-3xl font-serif text-primary mb-2">
                    150+
                  </h3>
                  <p className="text-sm text-foreground/60 uppercase tracking-widest font-semibold">
                    Licensed Developers
                  </p>
                </div>
                <div>
                  <h3 className="text-3xl font-serif text-primary mb-2">
                    QR 50B+
                  </h3>
                  <p className="text-sm text-foreground/60 uppercase tracking-widest font-semibold">
                    Regulated Projects
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Investor's Journey */}
      <section
        id="investors"
        className="py-24 md:py-32 bg-secondary text-secondary-foreground relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <img
            src="/assets/investor.png"
            className="w-full h-full object-cover mix-blend-overlay"
            alt=""
          />
        </div>

        <div className="container px-6 relative z-10">
          <motion.div {...fadeIn} className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">
              The Investor's Journey
            </h2>
            <p className="text-lg text-secondary-foreground/70 font-light max-w-2xl">
              From initial concept to property management, we provide a secure
              framework for local and international investors.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-4 gap-8"
          >
            {[
              {
                num: "01",
                title: "Study the Market",
                desc: "Access official market data, approved project lists, and regulatory guides.",
              },
              {
                num: "02",
                title: "Connect",
                desc: "Find registered brokers and licensed developers through our secure portal.",
              },
              {
                num: "03",
                title: "Acquire",
                desc: "Navigate the buying process with escrow account protection and legal certainty.",
              },
              {
                num: "04",
                title: "Manage",
                desc: "Engage licensed property managers and participate in Owners Associations.",
              },
            ].map((step, i) => (
              <motion.div key={i} variants={item} className="relative group">
                <div className="text-5xl font-serif text-primary/40 mb-4 transition-colors group-hover:text-accent">
                  {step.num}
                </div>
                <h3 className="text-xl font-medium mb-3 text-secondary-foreground">
                  {step.title}
                </h3>
                <p className="text-secondary-foreground/60 font-light text-sm leading-relaxed mb-6">
                  {step.desc}
                </p>
                <div className="w-full h-px bg-secondary-foreground/10 group-hover:bg-accent transition-colors duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services for Developers & Professionals */}
      <section id="developers" className="py-24 md:py-32 bg-background">
        <div className="container px-6">
          <motion.div
            {...fadeIn}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-6">
              Sector Services
            </h2>
            <p className="text-lg text-foreground/70 font-light">
              Comprehensive licensing and regulatory frameworks designed to
              maintain high standards and facilitate sector growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {[
              {
                icon: Building,
                eyebrow: "Developers",
                title: "For Developers",
                desc: "Secure your licenses, manage escrow accounts, and register off-plan sales with complete compliance.",
                items: [
                  "Developer Licensing",
                  "Off-Plan Sale Registration",
                  "Escrow Account Management",
                  "Advertising Licenses",
                ],
                cta: "Access Developer Portal",
              },
              {
                icon: Briefcase,
                eyebrow: "Professionals",
                title: "For Professionals",
                desc: "Accreditation and ongoing development for brokers, appraisers, and property managers.",
                items: [
                  "Broker Registration",
                  "Appraiser Licensing",
                  "Professional Development",
                  "Owners Associations",
                ],
                cta: "Access Professional Portal",
              },
            ].map((card) => (
              <motion.div
                key={card.title}
                {...fadeIn}
                className="group relative flex flex-col overflow-hidden bg-card border border-border rounded-xl p-8 md:p-10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/20"
              >
                {/* Top accent bar */}
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary via-primary to-accent transition-transform duration-500 group-hover:scale-x-100" />
                {/* Decorative corner glow */}
                <span className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/5 blur-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" />

                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/20 transition-transform duration-500 group-hover:scale-105">
                    <card.icon className="h-8 w-8" />
                  </div>
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-foreground/40">
                    {card.eyebrow}
                  </span>
                </div>

                <h3 className="mb-4 text-2xl md:text-3xl font-serif text-foreground">
                  {card.title}
                </h3>
                <p className="mb-8 font-light text-foreground/70 md:min-h-[3.5rem]">
                  {card.desc}
                </p>

                <ul className="mb-10 space-y-0 border-t border-border/60">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-b border-border/60 py-3.5 text-sm font-medium text-foreground/80 transition-colors group-hover:text-foreground"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Button className="mt-auto w-full justify-between rounded-lg bg-primary px-6 text-primary-foreground transition-all hover:bg-primary/90">
                  {card.cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Legislations Banner */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif mb-4">
                Regulatory Framework & Legislations
              </h2>
              <p className="text-primary-foreground/80 font-light text-lg">
                Explore the laws and resolutions governing Qatar's real estate
                sector. Stay informed on the latest legal requirements.
              </p>
            </div>
            <Button
              size="lg"
              className="bg-background text-primary hover:bg-background/90 rounded-none px-8 shadow-none whitespace-nowrap"
            >
              <Scale className="w-5 h-5 mr-2" />
              Browse Library
            </Button>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section id="news" className="py-24 md:py-32 bg-muted/30">
        <div className="container px-6">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-secondary mb-4">
                Latest Updates
              </h2>
              <p className="text-foreground/60">
                News, announcements, and media from Aqarat.
              </p>
            </div>
            <Button
              variant="ghost"
              className="hidden md:flex items-center hover:text-primary hover:bg-transparent"
            >
              View All News <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                date: "Oct 12, 2023",
                title:
                  "Aqarat announces new guidelines for off-plan property sales",
                img: "/assets/developer.png",
              },
              {
                date: "Oct 05, 2023",
                title:
                  "Real Estate Investment Forum set to host international delegates",
                img: "/assets/about.png",
              },
              {
                date: "Sep 28, 2023",
                title:
                  "Launch of the mandatory professional development program for brokers",
                img: "/assets/hero.png",
              },
            ].map((news, i) => (
              <motion.div key={i} {...fadeIn} className="group cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden mb-6 rounded-sm bg-muted">
                  <img
                    src={news.img}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="text-sm text-primary font-semibold tracking-wider uppercase mb-3">
                  {news.date}
                </div>
                <h3 className="text-xl font-serif text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {news.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground pt-20 pb-10 border-t border-secondary-foreground/10">
        <div className="container px-6">
          <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-16">
            <div className="md:col-span-1">
              <img
                src="/brand/aqarat-logo-transparent.png"
                alt="Aqarat Logo"
                className="h-16 object-contain mb-6 brightness-0 invert opacity-90"
              />
              <p className="text-secondary-foreground/60 text-sm font-light max-w-xs leading-relaxed">
                Real Estate Regulatory Authority.
                <br />
                Empowering Qatar's real estate future through transparent and
                sustainable regulation.
              </p>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 text-white">
                Quick Links
              </h4>
              <ul className="space-y-4 text-sm font-light text-secondary-foreground/70">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    About Aqarat
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Services Directory
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Legislations
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Media Center
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 text-white">Portals</h4>
              <ul className="space-y-4 text-sm font-light text-secondary-foreground/70">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Investor Portal
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Developer E-Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Broker Registry
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6 text-white">Contact</h4>
              <ul className="space-y-4 text-sm font-light text-secondary-foreground/70">
                <li>Doha, Qatar</li>
                <li>info@aqarat.gov.qa</li>
                <li>+974 4444 0000</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-secondary-foreground/40">
            <p>
              &copy; {new Date().getFullYear()} Real Estate Regulatory Authority
              (Aqarat). All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
