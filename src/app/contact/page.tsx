import type { Metadata } from "next";
import type { ComponentType, ReactNode } from "react";
import { ArrowRight, Clock, FileText, HelpCircle, Linkedin, Mail, MapPin, Phone, Route } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmailButton } from "@/components/sections/CopyEmailButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contactFaqItems } from "@/data/faq";
import { mediaConfig } from "@/data/mediaConfig";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contact et demande de devis",
  description:
    "Contact BT IDF pour une demande de devis, une question technique ou un projet d'armoire électrique à étudier."
};

const contactDetails = {
  phone: "06 74 45 10 98",
  email: siteConfig.contact.contactEmail,
  address: "2 avenue Louis Blériot, 95740 Frépillon",
  hours: "Du lundi au vendredi — 7h30 à 18h00"
};

const encodedAddress = encodeURIComponent(contactDetails.address);
const mapsEmbedUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
const itineraryUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
const phoneHref = `tel:${contactDetails.phone.replace(/\s/g, "")}`;
const emailHref = `mailto:${contactDetails.email}`;
const linkedinUrl = siteConfig.social.linkedinUrl;

const quickNavItems = [
  { href: "#demande-devis", label: "Demande de devis", Icon: FileText },
  { href: "#nous-trouver", label: "Nous trouver", Icon: MapPin },
  { href: "#questions-frequentes", label: "Questions fréquentes", Icon: HelpCircle }
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-white py-8 sm:py-10">
        <div className="page-shell">
          <div className="relative min-h-[300px] overflow-hidden rounded-lg bg-deepblue text-white shadow-soft sm:min-h-[340px] lg:min-h-[44vh]">
            <Image
              src={mediaConfig.afterSales.path}
              alt={mediaConfig.afterSales.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "center center" }}
            />
            <div className="absolute inset-0 bg-deepblue/66" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,56,33,0.95),rgba(18,56,33,0.64),rgba(18,56,33,0.2))]" />
            <div className="relative z-10 flex min-h-[300px] items-center px-6 py-10 sm:min-h-[340px] sm:px-8 lg:min-h-[44vh] lg:px-12">
              <div className="max-w-3xl">
                <p className="text-sm font-black uppercase text-electric">CONTACT</p>
                <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
                  Parlons de votre projet électrique.
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/82">
                  Une demande de devis, une question technique ou un projet à étudier ? Notre équipe est disponible pour vous accompagner.
                </p>
                <Link
                  href="#demande-devis"
                  className="focus-ring mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-electric px-6 py-3 font-bold text-deepblue transition hover:bg-white"
                >
                  Demander un devis gratuit
                  <ArrowRight aria-hidden="true" className="ml-2 h-5 w-5" />
                </Link>
                <p className="mt-4 text-sm font-semibold text-white/70">
                  Devis gratuit · Localisation · Questions fréquentes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Navigation rapide sur la page Contact" className="bg-white pb-6">
        <div className="page-shell">
          <div className="overflow-x-auto pb-1">
            <div className="flex min-w-max gap-3 sm:min-w-0 sm:justify-center lg:justify-start">
              {quickNavItems.map(({ href, label, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="focus-ring inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-white px-4 py-2 text-sm font-bold text-deepblue shadow-sm transition hover:border-electric hover:bg-electric/10"
                >
                  <Icon aria-hidden="true" className="mr-2 h-4 w-4 text-electric" />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <section id="demande-devis" className="scroll-mt-28 bg-white pb-20 pt-4">
        <div className="page-shell grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          <div className="min-w-0">
            <SectionHeader
              eyebrow="Demande de devis"
              title="Demandez votre devis gratuit"
              description="Décrivez votre besoin et joignez vos documents techniques si nécessaire. Notre équipe vous répondra avec une solution adaptée."
            />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="relative overflow-hidden rounded-lg border border-white/10 bg-deepblue p-6 text-white shadow-soft sm:p-8 lg:sticky lg:top-28">
            <Image
              src={mediaConfig.logos.mark.path}
              alt=""
              width={112}
              height={112}
              aria-hidden="true"
              className="absolute right-6 top-6 h-28 w-auto opacity-10"
            />
            <div className="relative">
              <Image
                src={mediaConfig.logos.footer.path}
                alt={mediaConfig.logos.footer.alt}
                width={mediaConfig.logos.footer.width}
                height={mediaConfig.logos.footer.height}
                className="h-auto w-44"
              />
              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-electric/35 bg-electric/12 px-4 py-2 text-sm font-black uppercase text-electric">
                <FileText aria-hidden="true" className="h-4 w-4" />
                Devis gratuit
              </div>
              <h2 className="mt-5 text-3xl font-black leading-tight">Coordonnées BT IDF</h2>
              <p className="mt-4 leading-7 text-white/76">
                Un contact direct pour les demandes de devis, les questions techniques et le suivi de vos projets.
              </p>

              <div className="mt-8 grid gap-4">
                <ContactLine icon={Phone} title="Téléphone">
                  <a className="focus-ring rounded-md text-white hover:text-electric" href={phoneHref}>
                    {contactDetails.phone}
                  </a>
                </ContactLine>
                <ContactLine icon={Mail} title="E-mail">
                  <a className="focus-ring rounded-md text-white hover:text-electric" href={emailHref}>
                    {contactDetails.email}
                  </a>
                  <CopyEmailButton email={contactDetails.email} />
                </ContactLine>
                <ContactLine icon={MapPin} title="Adresse">
                  <span>{contactDetails.address}</span>
                </ContactLine>
                <ContactLine icon={Clock} title="Horaires">
                  <span>{contactDetails.hours}</span>
                </ContactLine>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={phoneHref}
                  className="focus-ring inline-flex min-h-12 items-center justify-center rounded-md border border-white/18 bg-white/8 px-5 py-3 font-bold text-white transition hover:border-electric hover:bg-electric/15 md:hidden"
                >
                  <Phone aria-hidden="true" className="mr-2 h-5 w-5" />
                  Appeler
                </a>
                <a
                  href={emailHref}
                  className="focus-ring inline-flex min-h-12 items-center justify-center rounded-md border border-white/18 bg-white/8 px-5 py-3 font-bold text-white transition hover:border-electric hover:bg-electric/15"
                >
                  <Mail aria-hidden="true" className="mr-2 h-5 w-5" />
                  Envoyer un e-mail
                </a>
                <a
                  href={itineraryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex min-h-12 items-center justify-center rounded-md bg-electric px-5 py-3 font-bold text-deepblue transition hover:bg-white"
                >
                  <Route aria-hidden="true" className="mr-2 h-5 w-5" />
                  Obtenir l'itinéraire
                </a>
              </div>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-5 inline-flex items-center rounded-md text-sm font-semibold text-white/72 transition hover:text-white"
              >
                <Linkedin aria-hidden="true" className="mr-2 h-4 w-4 text-electric" />
                Suivre BT IDF sur LinkedIn
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section id="nous-trouver" className="scroll-mt-28 bg-paper py-20">
        <div className="page-shell">
          <SectionHeader
            eyebrow="Localisation"
            title="Nous trouver"
            description="BT IDF est situé dans le Val-d'Oise, avec un accès simple pour préparer un rendez-vous ou organiser un échange technique."
          />
          <div className="mt-8 overflow-hidden rounded-lg border border-line bg-white shadow-sm">
            <iframe
              title="Localisation BT IDF à Frépillon"
              src={mapsEmbedUrl}
              className="h-[360px] w-full border-0 sm:h-[430px] lg:h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-col gap-4 border-t border-line p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-bold text-deepblue">{contactDetails.address}</p>
              <a
                href={itineraryUrl}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex min-h-11 items-center justify-center rounded-md bg-deepblue px-5 py-3 font-bold text-white transition hover:bg-electric hover:text-deepblue"
              >
                Obtenir l'itinéraire
                <ArrowRight aria-hidden="true" className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="questions-frequentes" className="scroll-mt-28 bg-white py-20">
        <div className="page-shell">
          <SectionHeader
            eyebrow="FAQ"
            title="Questions fréquentes avant votre demande"
            description="Retrouvez les réponses aux principales questions avant de démarrer votre projet."
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {contactFaqItems.map((item) => (
              <details key={item.question} className="group rounded-lg border border-line bg-white p-5 shadow-sm">
                <summary className="cursor-pointer list-none text-lg font-black leading-7 text-deepblue">
                  <span className="inline-flex w-full items-start justify-between gap-4">
                    {item.question}
                    <span className="mt-1 text-electric transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-4 leading-8 text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactLine({
  icon: Icon,
  title,
  children
}: {
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-lg border border-white/12 bg-white/[0.06] p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-electric/15 text-electric">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>
      <div>
        <h3 className="font-black text-white">{title}</h3>
        <div className="mt-2 leading-7 text-white/76">{children}</div>
      </div>
    </div>
  );
}
