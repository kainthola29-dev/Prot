import React from "react";
import Link from "next/link";
import { profileData, timelineData, skillsArchitecture, educationData, certificationsData } from "@/data/portfolioData";
import { JsonLd } from "@/components/JsonLd";
import { ResumeActions } from "@/components/ResumeActions";
import { Briefcase, GraduationCap, Award, Sparkles, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume & CV — Deepanshu Kainthola | Integrated Marketing & Brand Growth Professional",
  description: "Curriculum Vitae and professional history of Deepanshu Kainthola — Integrated Marketing & Brand Growth Professional with 7.7 Years Exp. across marketing strategy, brand building, SEO, employer branding, and creative execution.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    siteName: "Deepanshu Kainthola",
    title: "Deepanshu Kainthola — Resume & CV",
    description: "Integrated Marketing & Brand Growth Professional combining marketing strategy, brand building, digital growth, content, SEO, and creative execution across 12+ brands.",
    type: "profile",
    images: ["/images/deepanshu.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepanshu Kainthola — Resume & CV",
    description: "Integrated Marketing & Brand Growth Professional with 7.7 Years Exp. across 12+ brands.",
    images: ["/images/deepanshu.webp"],
  },
};

export default function ResumePage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://deepanshu.kainthola.com" },
      { "@type": "ListItem", position: 2, name: "Resume", item: "https://deepanshu.kainthola.com/resume" },
    ],
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: "https://deepanshu.kainthola.com/resume",
    mainEntity: {
      "@type": "Person",
      "@id": "https://deepanshu.kainthola.com/#person",
      name: profileData.name,
      jobTitle: profileData.roleH1,
      description: profileData.bio,
      url: "https://deepanshu.kainthola.com",
      sameAs: [profileData.linkedin],
    },
  };

  const workExperience = timelineData.filter((item) => !item.isFuture && !item.isPlaceholder && item.id !== "mba");

  return (
    <div className="py-12 lg:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={profilePageSchema} />

      {/* Header and Download CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-gray-200 dark:border-gray-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">
            CURRICULUM VITAE
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-gray-900 dark:text-white mt-1">
            {profileData.name}
          </h1>
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mt-1">
            Integrated Marketing &amp; Brand Growth Professional
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-primary-600" />
              <span>{profileData.location}</span>
            </span>
            <span>•</span>
            <a href={`mailto:${profileData.email}`} className="flex items-center gap-1 hover:text-primary-600 transition-colors">
              <Mail className="w-3.5 h-3.5 text-primary-600" />
              <span>{profileData.email}</span>
            </a>
            <span>•</span>
            <a href={`tel:${profileData.phone}`} className="flex items-center gap-1 hover:text-primary-600 transition-colors">
              <Phone className="w-3.5 h-3.5 text-primary-600" />
              <span>{profileData.phone}</span>
            </a>
          </div>
        </div>

        <ResumeActions />
      </div>

      {/* Summary Box */}
      <section className="rounded-2xl bg-white dark:bg-[#212428] border border-gray-100 dark:border-gray-800 p-8 shadow-inbio space-y-3">
        <h2 className="text-lg font-bold font-heading text-gray-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary-600" />
          <span>Executive Summary</span>
        </h2>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
          Results-oriented Marketing Professional with <strong>7.7 Years Exp.</strong> of hands-on execution combined with strategic and business acumen. Proven record of managing multi-channel digital campaigns, content architecture, employer branding, video production, and corporate communication across 12+ enterprise brands (including Vision India, Just Job, LiveSkills, Talent Foundation, GreenCall, Bihar Talks). Background in journalism and video production, currently completing an MBA from Jindal Global Business School to bridge creative storytelling with commercial leadership.
        </p>
      </section>

      {/* Professional Experience */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary-600" />
          <span>Verified Work Experience</span>
        </h2>

        <div className="space-y-6">
          {workExperience.map((exp) => (
            <div
              key={exp.id}
              className={`rounded-2xl bg-white dark:bg-[#212428] border p-6 sm:p-8 shadow-inbio space-y-3 ${
                exp.isCurrent ? "border-primary-500/80" : "border-gray-100 dark:border-gray-800"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold font-heading text-gray-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                    {exp.organization}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {exp.isCurrent && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold uppercase">
                      Current Role
                    </span>
                  )}
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                    {exp.period}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md bg-gray-50 dark:bg-[#1A1D21] border border-gray-200 dark:border-gray-800 text-xs font-medium text-gray-600 dark:text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary-600" />
          <span>Education &amp; Academic Credentials</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationData.map((edu) => (
            <div key={edu.id} className="rounded-2xl bg-white dark:bg-[#212428] border border-gray-100 dark:border-gray-800 p-6 shadow-inbio space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                {edu.period}
              </span>
              <h3 className="text-base font-bold font-heading text-gray-900 dark:text-white">
                {edu.degree}
              </h3>
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                {edu.institution}
              </p>
              <p className="text-xs text-primary-600 font-medium">
                {edu.field}
              </p>
              <p className="text-xs text-gray-500 pt-1 leading-relaxed">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Certifications */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary-600" />
          <span>Verified Certifications</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl bg-white dark:bg-[#212428] border border-gray-100 dark:border-gray-800 p-6 shadow-inbio space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
                  {cert.issuer}
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  {cert.date}
                </span>
              </div>
              <h3 className="text-base font-bold font-heading text-gray-900 dark:text-white">
                {cert.name}
              </h3>
              <p className="text-xs text-gray-500">
                Core competencies: {cert.skills}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Skills Matrix */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-primary-600" />
          <span>Skills Matrix</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsArchitecture.map((cat) => (
            <div
              key={cat.title}
              className="rounded-2xl bg-white dark:bg-[#212428] border border-gray-100 dark:border-gray-800 p-6 shadow-inbio"
            >
              <h3 className="text-sm font-bold font-heading text-gray-900 dark:text-white mb-3 pb-2 border-b border-gray-100 dark:border-gray-800">
                {cat.title}
              </h3>
              <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-400">
                {cat.skills.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Community Leadership & Volunteering */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-600" />
          <span>Community Leadership &amp; CSR Initiatives</span>
        </h2>
        <div className="rounded-2xl bg-white dark:bg-[#212428] border border-gray-100 dark:border-gray-800 p-6 shadow-inbio space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-gray-900 dark:text-white">Environmental Restoration &amp; Yamuna Cleanliness Drives</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">Volunteer &amp; Organizer</span>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            Active volunteer with <strong>Vrikshit Foundation</strong> across urban cleanliness and Yamuna river cleanup operations in Delhi. Conducted and managed on-ground community lake cleanup and mass plantation drives with <strong>Talent Foundation</strong> (CSR arm of Vision India Services). Personal passion for high-altitude Himalayan trekking and endurance hiking.
          </p>
        </div>
      </section>
    </div>
  );
}
