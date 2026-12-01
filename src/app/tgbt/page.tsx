import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Maximize2 } from "lucide-react";
import { ImagePageHero } from "@/components/sections/ImagePageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { mediaConfig } from "@/data/mediaConfig";

export const metadata: Metadata = {
  title: "TGBT : étude, intégration et réalisation",
  description:
    "BT IDF étudie, intègre, câble, contrôle et livre des TGBT adaptés aux contraintes d’exploitation, de maintenance et d’évolution des installations tertiaires et industrielles."
};

const tgbtVisuals = {
  separation: "/images/tgbt/formes-separation-tgbt.svg",
  serviceIndex: "/images/tgbt/indice-service-tgbt.png"
};

const projectMarkers = [
  {
    title: "Architecture électrique",
    description:
      "Analyse des caractéristiques du projet, des équipements à intégrer et des contraintes de distribution."
  },
  {
    title: "Continuité de service",
    description:
      "Prise en compte du niveau de disponibilité attendu afin de limiter les impacts d’une intervention ou d’une opération de maintenance."
  },
  {
    title: "Évolutivité",
    description:
      "Anticipation des extensions, adaptations et réserves nécessaires pour accompagner l’évolution de l’installation."
  }
];

const separationLevels = [
  {
    title: "Forme 1",
    description:
      "Une configuration sans séparation interne entre les jeux de barres et les unités fonctionnelles."
  },
  {
    title: "Forme 2",
    description:
      "Une séparation entre les jeux de barres et les unités fonctionnelles afin de mieux structurer les différentes zones du tableau."
  },
  {
    title: "Forme 3",
    description:
      "Une séparation renforcée entre les jeux de barres et les unités fonctionnelles, avec une meilleure isolation entre les différents départs."
  },
  {
    title: "Forme 4",
    description:
      "Un niveau de séparation plus poussé, adapté aux projets où la continuité de service, la sécurité des interventions et la maintenance sont particulièrement importantes."
  }
];

const expertiseSteps = [
  {
    title: "Analyse du besoin",
    description:
      "Étude des schémas, des contraintes d’exploitation, des équipements à intégrer et des attentes du client.",
    image: mediaConfig.company.study,
    imagePosition: "center center"
  },
  {
    title: "Intégration et préparation",
    description:
      "Préparation de l’architecture du tableau, des équipements et du dossier nécessaire à la fabrication.",
    image: mediaConfig.solutionCards[0],
    imagePosition: "center center"
  },
  {
    title: "Câblage et paramétrage",
    description:
      "Intégration, câblage et paramétrage en atelier des solutions de comptage, de mesure et des modules GTB lorsque le projet le nécessite.",
    image: mediaConfig.knowHow.production[2],
    imagePosition: "center center"
  },
  {
    title: "Essais et contrôle",
    description:
      "Essais et vérifications réalisés avant livraison afin de contrôler le bon fonctionnement de l’équipement.",
    image: mediaConfig.knowHow.production[4],
    imagePosition: "center center"
  }
];

export default function TgbtPage() {
  return (
    <>
      <ImagePageHero
        eyebrow="EXPERTISE TGBT"
        title="Des TGBT pensés pour la continuité de vos installations"
        description="BT IDF étudie, intègre, câble, contrôle et livre des tableaux généraux basse tension adaptés aux contraintes d’exploitation, de maintenance et d’évolution de chaque projet."
        image={mediaConfig.solutionCards[0]}
        imagePosition="center center"
        cta={{ label: "Étudier votre projet", href: "/contact#demande-devis" }}
      />

      <section className="bg-paper py-20">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Conception"
              title="Concevoir un TGBT adapté à son environnement"
              description="La conception d’un TGBT ne se limite pas au choix des équipements ou au dimensionnement électrique. Elle doit également prendre en compte les contraintes d’exploitation, les besoins de maintenance, la continuité de service attendue et les évolutions possibles de l’installation."
            />
            <div className="mt-8 grid gap-4">
              {projectMarkers.map((marker) => (
                <article key={marker.title} className="rounded-lg border border-line bg-white p-5 shadow-sm">
                  <div className="flex gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-electric" />
                    <div>
                      <h2 className="text-lg font-black text-deepblue">{marker.title}</h2>
                      <p className="mt-2 leading-7 text-muted">{marker.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="relative min-h-[520px] overflow-hidden rounded-lg border border-line bg-white shadow-soft">
            <Image
              src={mediaConfig.solutionDetail.openCabinet.path}
              alt={mediaConfig.solutionDetail.openCabinet.alt}
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "center center" }}
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="page-shell">
          <SectionHeader
            eyebrow="Séparation interne"
            title="Choisir le bon niveau de séparation"
            description="Le niveau de séparation interne d’un TGBT est défini selon les contraintes d’exploitation, de sécurité et de maintenance du projet. Plus le niveau de séparation est élevé, plus les différentes parties du tableau peuvent être isolées les unes des autres."
          />

          <figure className="mt-10 rounded-lg border border-line bg-paper p-4 shadow-sm sm:p-6">
            <a
              href={tgbtVisuals.separation}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring block rounded-md bg-white p-4"
              aria-label="Ouvrir le schéma des formes de séparation en grand"
            >
              <div className="relative min-h-[320px] sm:min-h-[520px]">
                <Image
                  src={tgbtVisuals.separation}
                  alt="Schéma explicatif des formes de séparation interne d’un TGBT"
                  fill
                  sizes="(min-width: 1024px) 1180px, 100vw"
                  className="object-contain"
                />
              </div>
            </a>
            <figcaption className="mt-4 flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
              <span>Illustration des principaux niveaux de séparation interne d’un tableau.</span>
              <span className="inline-flex items-center font-bold text-deepblue">
                Ouvrir en grand
                <ExternalLink aria-hidden="true" className="ml-2 h-4 w-4" />
              </span>
            </figcaption>
          </figure>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {separationLevels.map((level) => (
              <article key={level.title} className="rounded-lg border border-line bg-white p-5 shadow-sm">
                <p className="text-sm font-black uppercase text-electric">{level.title}</p>
                <p className="mt-3 leading-7 text-muted">{level.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-8 rounded-lg border border-electric/25 bg-electric/10 p-5 font-bold leading-7 text-deepblue">
            Le niveau de séparation adapté est défini selon les contraintes spécifiques de chaque projet.
          </p>
        </div>
      </section>

      <section className="bg-deepblue py-20 text-white">
        <div className="page-shell">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <SectionHeader
              eyebrow="Indice de service"
              title="Exploitation, maintenance et évolution : l’indice de service"
              description="L’indice de service permet de caractériser la facilité d’intervention sur un TGBT selon trois points de vue : l’exploitation, la maintenance et l’évolution future de l’installation."
              inverted
            />

            <div>
              <a
                href={tgbtVisuals.serviceIndex}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring block overflow-hidden rounded-lg border border-white/15 bg-white p-3 shadow-soft sm:p-5"
                aria-label="Ouvrir l’infographie sur l’indice de service en grand"
              >
                <div className="relative aspect-[1448/1086] w-full">
                  <Image
                    src={tgbtVisuals.serviceIndex}
                    alt="Infographie pédagogique sur l’indice de service d’un TGBT"
                    fill
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="object-contain"
                  />
                </div>
              </a>
              <div className="mt-4 flex justify-end">
                <a
                  href={tgbtVisuals.serviceIndex}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center rounded-md border border-white/20 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Agrandir l’infographie
                  <Maximize2 aria-hidden="true" className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-lg border border-white/15 bg-white/8 p-6 sm:p-8">
            <h2 className="text-2xl font-black">À retenir</h2>
            <p className="mt-4 max-w-4xl leading-8 text-white/76">
              Plus l’indice de service est élevé, plus les interventions peuvent être ciblées et la continuité d’exploitation facilitée. Le niveau adapté dépend des besoins réels du projet, de la maintenance prévue et des évolutions attendues.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="page-shell">
          <SectionHeader
            eyebrow="Expertise BT IDF"
            title="De l’étude à la mise à disposition du tableau"
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {expertiseSteps.map((step, index) => (
              <article key={step.title} className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
                <div className="relative aspect-[4/3] bg-paper">
                  <Image
                    src={step.image.path}
                    alt={step.image.alt}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: step.imagePosition }}
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm font-black text-electric">0{index + 1}</p>
                  <h2 className="mt-3 text-xl font-black text-deepblue">{step.title}</h2>
                  <p className="mt-3 leading-7 text-muted">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="page-shell">
          <div className="grid gap-8 rounded-lg border border-line bg-paper p-6 shadow-sm sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase text-deepblue">Normes et qualité</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-deepblue">
                Une approche conforme aux exigences applicables
              </h2>
            </div>
            <p className="text-lg leading-8 text-muted">
              Les essais et vérifications sont réalisés conformément aux exigences applicables aux ensembles d’appareillage basse tension, notamment selon les normes NF EN 61439-1 et NF EN 61439-2.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-deepblue py-20 text-white">
        <div className="page-shell grid overflow-hidden rounded-lg border border-white/15 bg-white/8 shadow-soft lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="relative min-h-[360px]">
            <Image
              src={mediaConfig.solutionCards[0].path}
              alt={mediaConfig.solutionCards[0].alt}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "center center" }}
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="text-sm font-black uppercase text-electric">Projet TGBT</p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              Un projet de TGBT à étudier ?
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-white/76">
              Partagez vos besoins, schémas ou contraintes techniques avec les équipes BT IDF afin d’étudier une solution adaptée à votre installation.
            </p>
            <Link
              href="/contact#demande-devis"
              className="focus-ring mt-8 inline-flex min-h-12 w-fit items-center justify-center rounded-md bg-electric px-6 py-3 font-bold text-deepblue transition hover:bg-white"
            >
              Demander un devis gratuit
              <ArrowRight aria-hidden="true" className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
