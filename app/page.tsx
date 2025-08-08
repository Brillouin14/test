"use client"
import React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Globe,
  BookOpen,
  Award,
  GraduationCap,
  FileDown,
  Calendar,
  Mic2,
  FlaskConical,
  Link as LinkIcon,
  Phone
} from "lucide-react"

const profile = {
  name: "Victor Weber",
  title: "Étudiant M1 — Sciences et Génie des Matériaux",
  affiliation: "Faculté de Physique et Ingénierie, Université de Strasbourg",
  location: "Strasbourg, France",
  email: "victor.weber@etu.unistra.fr",
  phone: "+33 6 27 76 09 42",
  website: "",
  scholar: "",
  orcid: "",
  github: "",
  twitter: "",
  linkedin: "",
  interests: [
    "Physique du solide",
    "Matériaux fonctionnels",
    "Oxydes & semi‑conducteurs",
    "Propriétés optiques/magnétiques",
    "Électronique & optoélectronique",
    "Stockage d'énergie",
  ],
  metrics: {
    stages: "3",
    niveau: "Bac+4",
    outils: "Python · C++",
  }
}

// Affichage optionnel de la carte "Chiffres d'aperçu"
const SHOW_METRICS = false

const education = [
  {
    period: "2024 – actuel",
    degree: "Master 1 — Sciences et Génie des Matériaux",
    school: "Université de Strasbourg",
    details: [
      "Physique des semi‑conducteurs",
      "Science et ingénierie des matériaux",
      "Nanosciences",
      "Physique de l'état solide",
      "Mécanique quantique",
      "Physique statistique",
      "Travaux pratiques : caractérisation et chimie des matériaux",
    ],
  },
  {
    period: "2021 – 2024",
    degree: "Licence — Physique fondamentale",
    school: "Université de Strasbourg",
    details: [
      "Physique du solide",
      "Électromagnétisme",
      "Thermodynamique",
      "Physique statistique",
      "Physique quantique",
      "Chimie quantique",
      "Électronique",
      "Mécanique",
    ],
  },
]

const experiences = [
  {
    period: "Avr. 2025 – Mai 2025",
    role: "Stagiaire — Oxydes en couches minces (NSMO)",
    place: "DCMI, IPCMS — Strasbourg",
    mentor: "Dir. : Laurent Schlur",
    bullets: [
      "Préparation substrats & croissance épitaxiale par ablation laser pulsé (PLD)",
      "Suivi in situ par diffraction RHEED",
      "Caractérisations : DRX (couches minces), AFM ; propriétés magnétiques (SQUID) & électriques (PPMS)",
    ],
  },
  {
    period: "Juin 2024 – Juil. 2024",
    role: "Stagiaire — Équipe Modélisation",
    place: "Département Surfaces & Interfaces, IPCMS — Strasbourg",
    mentor: "Dir. : Drs C. Goyhenex, H. Bulou",
    bullets: [
      "Diffusion atomique dans nano‑alliages Pd‑Ir (dynamique moléculaire)",
      "Dev. d'un programme de MD en C++ ; simulations LAMMPS",
      "Scripts Python : coefficients de diffusion & énergies d'activation",
    ],
  },
  {
    period: "Mars 2024 – Mai 2024",
    role: "Stagiaire — Théorie & Simulation des Polymères",
    place: "Institut Charles Sadron — Strasbourg",
    mentor: "Dir. : Pr. Jörg Baschnagel",
    bullets: [
      "Débye‑Hückel (champ moyen) pour solutions d'électrolytes",
      "Application de la théorie DLVO à la stabilisation des colloïdes",
    ],
  },
]

const skills = [
  {
    title: "Programmation & modélisation",
    items: ["Python", "C++", "bases ML", "dynamique moléculaire", "notions DFT", "Méthodes Monte Carlo"],
  },
  {
    title: "Élaboration de matériaux",
    items: ["PLD", "pulvérisation cathodique (sputtering)", "synthèse en solution"],
  },
  {
    title: "Salle blanche",
    items: ["photolithographie", "tests sous pointes"],
  },
  {
    title: "Caractérisation",
    items: ["DRX", "RHEED", "AFM", "STM", "ATG/TGA", "UV‑Vis", "IR", "PPMS", "SQUID"],
  },
]

const languages = [
  { name: "Français", level: "Langue maternelle" },
  { name: "Anglais", level: "Opérationnel" },
  { name: "Espagnol", level: "Débutant" },
]

const SectionTitle: React.FC<{ icon?: React.ReactNode; children: React.ReactNode }>= ({ icon, children }) => (
  <div className="flex items-center gap-2 mb-6">
    {icon}
    <h2 className="text-2xl font-semibold tracking-tight">{children}</h2>
  </div>
)

const Anchor: React.FC<{ href: string; label: string }>= ({ href, label }) => (
  <a href={href} className="text-sm hover:underline focus:underline">
    {label}
  </a>
)

const FadeIn: React.FC<{ children: React.ReactNode; delay?: number }>= ({ children, delay=0 }) => (
  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay }}>
    {children}
  </motion.div>
)

const KPI: React.FC<{ label: string; value: React.ReactNode; hint?: string }>= ({ label, value, hint }) => (
  <div className="rounded-xl border bg-white p-3 text-center shadow-sm" role="figure" aria-label={`Indicateur ${label}`}>
    <div className="text-[10px] uppercase tracking-wide text-neutral-500">{label}</div>
    <div className="mt-1 text-lg font-semibold">{value}</div>
    {hint ? <div className="mt-1 text-[11px] text-neutral-500">{hint}</div> : null}
  </div>
)

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <link rel="stylesheet" href="/app/globals.css" />

      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-200 to-indigo-500 flex items-center justify-center text-white font-bold">{initials(profile.name)}</div>
            <div>
              <h1 className="text-lg font-semibold leading-tight">{profile.name}</h1>
              <p className="text-sm text-neutral-600 leading-tight">{profile.title}</p>
              <p className="text-xs text-neutral-500 leading-tight">{profile.affiliation}</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-5 text-neutral-700">
            <Anchor href="#about" label="À propos" />
            <Anchor href="#education" label="Formation" />
            <Anchor href="#experience" label="Expériences" />
            <Anchor href="#skills" label="Compétences" />
            <Anchor href="#languages" label="Langues" />
            <Anchor href="#contact" label="Contact" />
            <Button asChild variant="secondary" className="ml-2">
              <a href="/CV_Victor_Weber.pdf" download>
                <FileDown className="h-4 w-4 mr-2" /> Télécharger le CV
              </a>
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 py-10">
        <aside className="lg:col-span-1">
          <FadeIn>
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Coordonnées</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:underline"><Mail className="h-4 w-4" /> {profile.email}</a>
                {profile.phone && <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {profile.phone}</div>}
                <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {profile.location}</div>
                {profile.website && <a href={profile.website} className="flex items-center gap-2 hover:underline"><Globe className="h-4 w-4" /> Site personnel</a>}
                <div className="pt-2 flex flex-wrap gap-3">
                  {profile.scholar && <a className="flex items-center gap-2 hover:underline" href={profile.scholar}><BookOpen className="h-4 w-4" /> Scholar</a>}
                  {profile.orcid && <a className="flex items-center gap-2 hover:underline" href={profile.orcid}><LinkIcon className="h-4 w-4" /> ORCID</a>}
                  {profile.github && <a className="flex items-center gap-2 hover:underline" href={profile.github}><Github className="h-4 w-4" /> GitHub</a>}
                  {profile.twitter && <a className="flex items-center gap-2 hover:underline" href={profile.twitter}><Twitter className="h-4 w-4" /> Twitter</a>}
                  {profile.linkedin && <a className="flex items-center gap-2 hover:underline" href={profile.linkedin}><Linkedin className="h-4 w-4" /> LinkedIn</a>}
                </div>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.05}>
            <Card className="mt-6 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Centres d'intérêt</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {profile.interests.map((tag) => (
                  <Badge key={tag} variant="secondary" className="rounded-full px-3 py-1 text-xs">{tag}</Badge>
                ))}
              </CardContent>
            </Card>
          </FadeIn>

          {SHOW_METRICS && (
            <FadeIn delay={0.1}>
              <Card className="mt-6 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">Chiffres d'aperçu</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-3">
                  <KPI label="Stages" value={profile.metrics.stages} />
                  <KPI label="Niveau" value={profile.metrics.niveau} />
                  <KPI label="Outils" value={profile.metrics.outils} />
                </CardContent>
              </Card>
            </FadeIn>
          )}
        </aside>

        <section className="lg:col-span-2 space-y-12">
          <FadeIn>
            <section id="about">
              <SectionTitle>À propos</SectionTitle>
              <p className="leading-relaxed text-neutral-700">
                Étudiant en {profile.title.toLowerCase()}, je m'intéresse à la croissance et à la caractérisation de matériaux fonctionnels
                (oxydes, semi‑conducteurs) et à leurs propriétés structurales, électroniques, optiques, magnétiques et électrochimiques.
                Curieux des applications en électronique, optoélectronique et stockage d'énergie.
              </p>
            </section>
          </FadeIn>

          <FadeIn delay={0.05}>
            <section id="education">
              <SectionTitle icon={<GraduationCap className="h-5 w-5" aria-hidden />}>Formation</SectionTitle>
              <div className="space-y-4">
                {education.map((e) => (
                  <Card key={e.degree} className="shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base flex items-center justify-between">
                        <span>{e.degree}</span>
                        <span className="text-xs text-neutral-500">{e.period}</span>
                      </CardTitle>
                    </CardHeader>
                    {e.details.length > 0 && (
                      <CardContent className="text-sm text-neutral-700">
                        <div className="text-neutral-600">{e.school}</div>
                        <ul className="list-disc ml-5 mt-2 space-y-1">
                          {e.details.map((d) => <li key={d}>{d}</li>)}
                        </ul>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            </section>
          </FadeIn>

          <FadeIn delay={0.1}>
            <section id="experience">
              <SectionTitle icon={<FlaskConical className="h-5 w-5" aria-hidden />}>Expériences</SectionTitle>
              <div className="space-y-4">
                {experiences.map((x, idx) => (
                  <Card key={idx} className="shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <span className="font-medium">{x.role}</span>
                          <span className="text-neutral-600">— {x.place}</span>
                          <span className="ml-auto text-xs text-neutral-500">{x.period}</span>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-neutral-700">
                      <div className="text-neutral-600 mb-2">{x.mentor}</div>
                      <ul className="list-disc ml-5 space-y-1">
                        {x.bullets.map((b) => <li key={b}>{b}</li>)}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </FadeIn>

          <FadeIn delay={0.15}>
            <section id="skills">
              <SectionTitle icon={<Award className="h-5 w-5" aria-hidden />}>Compétences</SectionTitle>
              <div className="grid sm:grid-cols-2 gap-4">
                {skills.map((s) => (
                  <Card key={s.title} className="shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">{s.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-neutral-700">
                      <ul className="list-disc ml-5 space-y-1">
                        {s.items.map((it) => <li key={it}>{it}</li>)}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </FadeIn>

          <FadeIn delay={0.2}>
            <section id="languages">
              <SectionTitle icon={<Mic2 className="h-5 w-5" aria-hidden />}>Langues</SectionTitle>
              <ul className="space-y-2 text-sm text-neutral-700">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-center justify-between border rounded-xl px-3 py-2">
                    <span className="font-medium">{l.name}</span>
                    <span className="text-neutral-600">{l.level}</span>
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>

          <FadeIn delay={0.25}>
            <section id="contact">
              <SectionTitle>Contact</SectionTitle>
              <Card className="shadow-sm">
                <CardContent className="py-6">
                  <p className="text-neutral-700">
                    Pour toute opportunité (stage, alternance, projet), écris‑moi à
                    <a className="underline ml-1" href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </p>
                </CardContent>
              </Card>
            </section>
          </FadeIn>
        </section>
      </main>

      <footer className="border-t py-8 text-center text-sm text-neutral-500">
        <div className="mx-auto max-w-6xl px-4">
          © {new Date().getFullYear()} {profile.name} · Ce site est statique, léger et accessible.
        </div>
      </footer>
    </div>
  )
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("") || "VW";
}
