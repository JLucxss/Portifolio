"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  Github,
  Linkedin,
  ArrowUpRight,
  Mail,
  Terminal,
  Database,
  Server,
  Code2,
  Layers,
  Zap,
} from "lucide-react";
import { useRef } from "react";

// Animation Variants

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.07 } },
};

// Section Wrapper with scroll-triggered reveal

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      ref={ref}
      variants={stagger}
      initial={prefersReduced ? "visible" : "hidden"}
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  );
}

// Label (eyebrow text)

function Label({ children }: { children: React.ReactNode }) {
  return (
    <motion.p
      variants={fadeUp}
      className="text-[11px] font-semibold tracking-[0.15em] text-zinc-500 uppercase mb-6"
    >
      {children}
    </motion.p>
  );
}

//Skills Data 

const skills = [
  { label: "TypeScript", icon: <Code2 size={13} /> },
  { label: "Node.js", icon: <Terminal size={13} /> },
  { label: "NestJS", icon: <Server size={13} /> },
  { label: "PostgreSQL", icon: <Database size={13} /> },
  { label: "JWT", icon: <Zap size={13} /> },
  { label: "REST APIs", icon: <Layers size={13} /> },
  { label: "Docker", icon: <Layers size={13} /> },
  { label: "Prisma ORM", icon: <Database size={13} /> },
  { label: "React", icon: <Code2 size={13} /> },
  { label: "TypeORM", icon: <Code2 size={13} /> },
  { label: "Git", icon: <Terminal size={13} /> },
  { label: "Clean Architecture", icon: <Layers size={13} /> },
];

//  Projects Data

const projects = [
  {
    name: "FynHub",
    description:
      "Um sistema de controle financeiro pessoal que permite registrar, organizar e visualizar seus gastos de forma simples e eficiente. A aplicação permite cadastrar transações com valor, data, categoria e descrição, além de gerar resumos semanais e mensais para análise financeira. (EM ANDAMENTO)",
    tags: ["NestJS", "TypeScript", "TypeORM", "PostgreSQL"],
    accent: "col-span-2 row-span-1",
    size: "small",
    href: "https://github.com/JLucxss/fynhub/tree/main",
  },
  {
    name: "Consulta CEP",
    description:
      "API para consulta de CEP com integração a ViaCEP, desenvolvida com NestJS.",
    tags: ["TypeScript", "API", "NestJS"],
    accent: "col-span-1 row-span-1",
    size: "small",
    href: "https://github.com/JLucxss/consulta-cep-nestjs",
  },
  {
    name: "Pomodoro app",
    description:
      "App pra gerenciar tempo em ciclos de 25 minutos de foco seguidos por uma pausa de 5 minutos.",
    tags: ["React", "TypeScript", "JavaScript"],
    accent: "col-span-2 row-span-1",
    size: "small",
    href: "https://github.com/JLucxss/pomodoro-app",
  },
  {
    name: "Rest API",
    description: "REST API com NestJS.",
    tags: ["Node.js", "NestJS", "JWT", "PostgreSQL", "Jest"],
    accent: "col-span-1 row-span-1",
    size: "small",
    href: "https://github.com/JLucxss/REST_API",
  },
  {
    name: "Url Shortener",
    description:
      "Um sistema basico de encurtador de url.",
    tags: ["React", "Node.js",],
    accent: "col-span-1 row-span-1",
    size: "large",
    href: "https://github.com/JLucxss/Url-Shortener",
  },
  {
    name: "TypeScript S.O.L.I.D",
    description:
      "Cinco princípios fundamentais da Programação Orientada a Objetos",
    tags: ["TypeScript", "Node.js",],
    accent: "col-span-1 row-span-1",
    size: "large",
    href: "https://github.com/JLucxss/typescriptsolid",
  },
];

// Project Card

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const isLarge = project.size === "large";

  return (
    <motion.a
      href={project.href}
      variants={fadeUp}
      whileHover={{ scale: 1.015, transition: { duration: 0.2 } }}
      className={`
        group relative flex flex-col justify-between
        bg-zinc-900/60 border border-zinc-800/50 rounded-2xl
        p-6 overflow-hidden cursor-pointer
        hover:border-zinc-700/70 transition-colors duration-300
        ${isLarge ? "min-h-[180px]" : "min-h-[160px]"}
        ${project.accent}
      `}
    >
      {/* Subtle gradient orb on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-zinc-700/10 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-zinc-100 font-semibold text-base tracking-tight">
            {project.name}
          </h3>
          <ArrowUpRight
            size={16}
            className="text-zinc-600 group-hover:text-zinc-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200 shrink-0 mt-0.5"
          />
        </div>
        <p className="text-zinc-400 text-sm leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2 mt-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-medium text-zinc-500 bg-zinc-800/60 border border-zinc-700/40 px-2.5 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

// Page 

export default function Portfolio() {
  return (
    <main className="bg-[#0a0a0a] min-h-screen text-zinc-100 antialiased">
      {/* Noise texture overlay — subtle, premium feel */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-20 sm:py-28 space-y-28">

        {/*HEADER */}
        <Section>
          <motion.div variants={fadeUp} custom={0}>
            <div className="flex items-center gap-3 mb-6">
              {/* Presence dot */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs text-zinc-500 tracking-wide">
                Disponível para oportunidades
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-5xl sm:text-6xl font-bold tracking-[-0.03em] text-zinc-100 mb-3"
          >
            João Lucas Ferreira Da Silva
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-xl sm:text-2xl font-light text-zinc-400 tracking-[-0.01em] mb-6"
          >
            Desenvolvedor de Software
          </motion.p>

          {/* Social links */}
          <motion.div
            variants={fadeUp}
            custom={3}
            className="flex items-center gap-4 mb-10"
          >
            <a
              href="https://github.com/JLucxss"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-200 transition-colors duration-200 text-sm"
            >
              <Github size={15} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <span className="text-zinc-800">·</span>
            <a
              href="https://linkedin.com/in/joão-lucas-44b7742b0"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-200 transition-colors duration-200 text-sm"
            >
              <Linkedin size={15} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
            <span className="text-zinc-800">·</span>
            <a
              href="mailto:jlucas.silvace@gmail.com"
              aria-label="Email"
              className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-200 transition-colors duration-200 text-sm"
            >
              <Mail size={15} />
              <span className="hidden sm:inline">jlucas.silvace@gmail.com</span>
            </a>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={fadeUp}
            custom={4}
            className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl tracking-[-0.005em]"
          >
            Estou em constante evolução como desenvolvedor e busco transformar conhecimento em soluções reais.
             Tenho foco em desenvolvimento backend, APIs REST, bancos de dados e arquitetura de software.
              Meu objetivo é criar sistemas bem estruturados, fáceis de manter e preparados para crescer.
          </motion.p>
        </Section>

        {/* Divider */}
        <div className="border-t border-zinc-900" />

        {/*SKILLS */}
        <Section>
          <Label>Skills</Label>

          <motion.div
            variants={stagger}
            className="flex flex-wrap gap-2.5"
          >
            {skills.map((skill, i) => (
              <motion.span
                key={skill.label}
                variants={fadeUp}
                custom={i}
                className="flex items-center gap-1.5 text-sm text-zinc-400 bg-white/5 border border-zinc-800/60 hover:border-zinc-700/80 hover:text-zinc-300 transition-all duration-200 px-3.5 py-2 rounded-full cursor-default"
              >
                <span className="text-zinc-600">{skill.icon}</span>
                {skill.label}
              </motion.span>
            ))}
          </motion.div>
        </Section>

        {/* Divider */}
        <div className="border-t border-zinc-900" />

        {/* PROJECTS  */}
        <Section>
          <Label>Projetos Selecionados</Label>

          {/* Bento Grid */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"
          >
            {/* Large card 1 — spans 2 cols on md */}
            <motion.a
              href={projects[0].href}
              variants={fadeUp}
              whileHover={{ scale: 1.015, transition: { duration: 0.2 } }}
              className="group relative flex flex-col justify-between bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-6 overflow-hidden cursor-pointer hover:border-zinc-700/70 transition-colors duration-300 min-h-[180px] md:col-span-2"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-zinc-700/10 rounded-full blur-2xl" />
              </div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-zinc-100 font-semibold text-base tracking-tight">
                    {projects[0].name}
                  </h3>
                  <ArrowUpRight
                    size={16}
                    className="text-zinc-600 group-hover:text-zinc-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200 shrink-0 mt-0.5"
                  />
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {projects[0].description}
                </p>
              </div>
              <div className="relative z-10 flex flex-wrap gap-2 mt-5">
                {projects[0].tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium text-zinc-500 bg-zinc-800/60 border border-zinc-700/40 px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>

            {/* Small card — col 3 */}
            <ProjectCard project={projects[1]} />

            {/* Small cards */}
            <ProjectCard project={projects[2]} />
            <ProjectCard project={projects[3]} />

            {/* Large card 2 — spans 2 cols on md */}
            <motion.a
              href={projects[4].href}
              variants={fadeUp}
              whileHover={{ scale: 1.015, transition: { duration: 0.2 } }}
              className="group relative flex flex-col justify-between bg-zinc-900/60 border border-zinc-800/50 rounded-2xl p-6 overflow-hidden cursor-pointer hover:border-zinc-700/70 transition-colors duration-300 min-h-[180px] md:col-span-2"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-zinc-700/10 rounded-full blur-2xl" />
              </div>
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-zinc-100 font-semibold text-base tracking-tight">
                    {projects[4].name}
                  </h3>
                  <ArrowUpRight
                    size={16}
                    className="text-zinc-600 group-hover:text-zinc-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200 shrink-0 mt-0.5"
                  />
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {projects[4].description}
                </p>
              </div>
              <div className="relative z-10 flex flex-wrap gap-2 mt-5">
                {projects[4].tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium text-zinc-500 bg-zinc-800/60 border border-zinc-700/40 px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>

            <ProjectCard project={projects[5]} />
            
          </motion.div>
        </Section>

        {/* Divider */}
        <div className="border-t border-zinc-900" />

        {/* CONTACT  */}
        <Section>
          <Label>Contato</Label>

          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-100 mb-3"
          >
            Vamos conversar?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            custom={1}
            className="text-zinc-500 text-sm mb-10 leading-relaxed max-w-sm"
          >
            Tem um projeto em mente ou quer trocar uma ideia sobre tecnologia?
            Me manda uma mensagem.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={2}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <a
              href="https://linkedin.com/in/joão-lucas-44b7742b0"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-3xl border border-zinc-800/60 bg-zinc-900/60 px-6 py-5 transition hover:border-zinc-700/80 hover:bg-zinc-800/60"
            >
              <Linkedin size={20} className="text-emerald-400" />
              <div>
                <p className="text-sm font-semibold text-zinc-100">LinkedIn</p>
                <p className="text-sm text-zinc-500">Conecte-se comigo</p>
              </div>
            </a>
            <a
              href="mailto:jlucas.silvace@gmail.com"
              className="group flex items-center gap-3 rounded-3xl border border-zinc-800/60 bg-zinc-900/60 px-6 py-5 transition hover:border-zinc-700/80 hover:bg-zinc-800/60"
            >
              <Mail size={20} className="text-emerald-400" />
              <div>
                <p className="text-sm font-semibold text-zinc-100">Email</p>
                <p className="text-sm text-zinc-500">jlucas.silvace@gmail.com</p>
              </div>
            </a>
          </motion.div>
        </Section>

        {/*  FOOTER */}
        <footer className="border-t border-zinc-900 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-zinc-700">
            © Desenvolvido por João Lucas · {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-zinc-700 hover:text-zinc-400 transition-colors duration-200"
            >
              <Github size={14} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-700 hover:text-zinc-400 transition-colors duration-200"
            >
              <Linkedin size={14} />
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}