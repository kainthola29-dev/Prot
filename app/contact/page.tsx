import React from "react";
import { SocialLinks } from "@/components/SocialIcons";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { JsonLd } from "@/components/JsonLd";
import {
  Mail,
  Phone,
  Clock,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Deepanshu Kainthola — Marketing Leadership Inquiries",
  description:
    "Get in touch directly with Deepanshu Kainthola via email (kainthola29@gmail.com) or phone/WhatsApp (+91-9599396969) for senior marketing leadership opportunities.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://deepanshu.kainthola.com" },
      { "@type": "ListItem", position: 2, name: "Contact", item: "https://deepanshu.kainthola.com/contact" },
    ],
  };

  return (
    <div className="py-12 lg:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <JsonLd data={breadcrumbSchema} />

      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">
          DIRECT CONTACT
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-gray-900 dark:text-white tracking-tight">
          Get in Touch Directly
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
          Open to Marketing Manager and Senior Marketing opportunities, brand strategy mandates, and consulting conversations. Every message comes straight to my inbox or phone.
        </p>
      </div>

      {/* Editorial Two-Column Contact Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-b border-slate-200 dark:border-slate-800 py-10">
        {/* Email */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400">
            <Mail className="w-4 h-4" />
            <span>Primary Channel</span>
          </div>
          <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white">
            Email
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            For hiring discussions, role specifications, or consulting briefs, email me directly.
          </p>
          <div className="pt-2 space-y-2.5">
            <TrackedAnchor
              href="mailto:kainthola29@gmail.com?subject=Strategic%20Marketing%20Opportunity%20%E2%80%94%20Deepanshu%20Kainthola"
              eventName="email_click"
              eventParams={{ content_name: "contact_page_email" }}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm transition-colors shadow-sm"
            >
              <span>kainthola29@gmail.com</span>
              <ArrowRight className="w-4 h-4" />
            </TrackedAnchor>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5 text-primary-600" />
              <span>Typical response within 24 hours</span>
            </div>
          </div>
        </div>

        {/* Phone & WhatsApp */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Phone className="w-4 h-4 text-primary-600" />
            <span>Direct Line</span>
          </div>
          <h2 className="text-xl font-bold font-heading text-gray-900 dark:text-white">
            Phone &amp; WhatsApp
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Prefer a quick call or WhatsApp message? Reach me directly Monday through Saturday.
          </p>
          <div className="pt-2 space-y-2.5">
            <div className="flex flex-wrap gap-3">
              <TrackedAnchor
                href="https://wa.me/919599396969?text=Hi%20Deepanshu,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect."
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventParams={{ content_name: "contact_page_whatsapp" }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </TrackedAnchor>

              <a
                href="tel:+919599396969"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#1E293B] hover:bg-slate-50 dark:hover:bg-slate-800 text-gray-900 dark:text-white border border-slate-200 dark:border-slate-700 font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                <Phone className="w-4 h-4 text-primary-600" />
                <span>+91-9599396969</span>
              </a>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-primary-600" />
              <span>Direct personal number • Delhi NCR, India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Social Profiles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
            Professional Profiles
          </span>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Connect on LinkedIn or follow recent work across social channels.
          </p>
        </div>
        <SocialLinks
          className="flex items-center gap-3"
          itemClassName="w-10 h-10 rounded-xl bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-white hover:bg-primary-600 dark:hover:bg-primary-600 hover:border-primary-600 transition-colors shadow-xs"
        />
      </div>
    </div>
  );
}
