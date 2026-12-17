import type { Metadata } from "next";
import Image from "next/image";
import { CTASection } from "@/components/sections/CTASection";
import { ImagePageHero } from "@/components/sections/ImagePageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { mediaConfig } from "@/data/mediaConfig";

export const metadata: Metadata = {
  title: "L'entreprise",
  description:
    "Présentation de BT IDF, entreprise spécialisée dans l’intégration et le câblage d’armoires et de coffrets électriques industriels."
};

const values = ["Proximité", "Qualité", "Réactivité", "Précision"];

type LogoReference = {
  name: string;
  logo: string;
  logoFrameClass?: string;
};

const clientReferences: LogoReference[] = [
  { name: "CEA", logo: "/images/logos-clients/cea.svg" },
  { name: "RATP", logo: "/images/logos-clients/ratp.svg" },
  { name: "Société du Grand Paris", logo: "/images/logos-clients/sgp.svg" },
  { name: "SNCF", logo: "/images/logos-clients/sncf.svg" },
  { name: "Thales", logo: "/images/logos-clients/thales.svg" },
  { name: "AP-HP", logo: "/images/logos-clients/aphp.webp" },
  { name: "Crédit Agricole", logo: "/images/logos-clients/credit-agricole.png" },
  { name: "Unibail", logo: "/images/logos-clients/unibail.png" },
  { name: "Transdev", logo: "/images/logos-clients/transdev.webp" },
  { name: "LVMH", logo: "/images/logos-clients/lvmh.webp" },
  { name: "Primark", logo: "/images/logos-clients/primark.webp" },
  { name: "Digital Realty", logo: "/images/logos-clients/digital-realty.webp" },
  { name: "Centre Georges Pompidou", logo: "/images/logos-clients/centre-pompidou.webp" }
];

const publicInstitutions = [
  "Ministère des Armées",
  "Ministère de l’Intérieur",
  "Ministère de l’Économie et des Finances",
  "Ministère de la Culture"
];

const partnerReferences: LogoReference[] = [
  { name: "Europ’Express", logo: "/images/logos-partenaires/europ-express.webp", logoFrameClass: "h-12" },
  { name: "Sonepar", logo: "/images/logos-partenaires/sonepar-complet.png", logoFrameClass: "h-14" },
  { name: "Phoenix Contact", logo: "/images/logos-partenaires/phoenix-contact.png" },
  { name: "Rexel", logo: "/images/logos-partenaires/rexel.png" },
  { name: "Schneider Electric", logo: "/images/logos-partenaires/schneider-electric.png" },
  { name: "Tredelec", logo: "/images/logos-partenaires/tredelec.webp", logoFrameClass: "h-12" },
  { name: "Socomec", logo: "/images/logos-partenaires/socomec.webp" }
];

export default function CompanyPage() {
  return (
    <>
      <ImagePageHero
        eyebrow="L'entreprise"
        title="Une équipe proche du terrain, attentive au détail"
        description="BT IDF associe expertise technique, intégration en atelier, câblage précis et accompagnement de proximité pour concrétiser vos projets électriques."
        image={mediaConfig.company.group}
        imagePosition="center 45%"
      />

      <section className="py-20">
        <div className="page-shell grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Présentation"
              title="Une entreprise spécialisée dans l’intégration et le câblage d’armoires et coffrets électriques industriels"
              description="BT IDF est spécialisée dans l’intégration et le câblage d’armoires et de coffrets électriques industriels. En complément de son activité d’atelier, l’entreprise peut également intervenir sur site en fonction des besoins techniques du projet."
            />
            <div className="mt-7 grid gap-5 text-lg leading-8 text-muted">
              <p>
                Reconnue pour la qualité et la fiabilité de ses équipements, l'entreprise accompagne ses clients avec une approche technique, concrète et attentive aux contraintes de chaque projet.
              </p>
              <p>
                De l'analyse des documents techniques à l'intégration, au câblage, aux essais et à la livraison, les équipes coordonnent chaque étape afin de proposer des équipements adaptés et conçus avec exigence.
              </p>
              <p>
                La proximité, la qualité, la réactivité et la précision guident l'ensemble de la démarche. BT IDF s'appuie sur la complémentarité de ses chargés d'affaires et de ses équipes de production pour assurer un suivi cohérent, de la première demande jusqu'à la finalisation du projet.
              </p>
            </div>
          </div>
          <div className="relative min-h-[430px] overflow-hidden rounded-lg border border-line bg-white shadow-soft">
            <Image
              src={mediaConfig.company.work.path}
              alt={mediaConfig.company.work.alt}
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "center center" }}
            />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-line bg-white shadow-soft">
            <Image
              src={mediaConfig.company.study.path}
              alt={mediaConfig.company.study.alt}
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "center center" }}
            />
          </div>
          <div>
            <SectionHeader
              eyebrow="Bureau d'études"
              title="Une équipe à l'écoute de vos projets"
              description="Les chargés d'affaires et le bureau d'études analysent les besoins, les documents techniques et les contraintes du projet afin de proposer une solution adaptée."
            />
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Cette phase d'échange et d'analyse permet de préparer la production avec une compréhension claire du contexte, des exigences techniques et des points à anticiper avant le passage en atelier.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="page-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Ancrage local"
              title="BT IDF au cœur du territoire"
              description="BT IDF accompagne des projets industriels pour lesquels la continuité de service constitue un enjeu majeur. L’entreprise accorde également une place importante aux acteurs du tertiaire et entretient une relation de proximité avec les professionnels de son territoire."
            />
            <div className="mt-7 grid gap-5 text-lg leading-8 text-muted">
              <p>
                Ancrée dans son environnement local, BT IDF coopère avec les établissements de formation situés à proximité. Chaque année, l’entreprise accueille de nouveaux apprentis issus du lycée professionnel de Chars et du CFA d’Ermont-Eaubonne.
              </p>
              <p>
                Cette démarche participe à la transmission des savoir-faire, au développement des compétences et à la formation des futurs professionnels du secteur.
              </p>
            </div>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-line bg-white shadow-soft">
            <Image
              src={mediaConfig.company.group.path}
              alt={mediaConfig.company.group.alt}
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
              style={{ objectPosition: "center 45%" }}
            />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="page-shell">
          <SectionHeader
            eyebrow="Références"
            title="Ils nous font confiance"
            description="BT IDF intervient sur des projets destinés à des acteurs majeurs, dans des environnements exigeants et à forts enjeux de continuité de service."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {clientReferences.map((client) => (
              <li key={client.name} className="flex min-h-24 items-center justify-center rounded-lg border border-line bg-white px-4 py-4 shadow-sm sm:min-h-28 sm:px-6">
                <div className="relative h-12 w-full max-w-[180px]">
                  <Image
                    src={client.logo}
                    alt={`Logo ${client.name}`}
                    fill
                    sizes="(min-width: 640px) 180px, 40vw"
                    className="object-contain"
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-lg border border-line bg-white p-5 shadow-sm sm:p-7">
            <h3 className="text-xl font-black text-deepblue">Institutions publiques</h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-4">
              {publicInstitutions.map((institution) => (
                <li key={institution} className="border-l-2 border-electric pl-3 text-sm font-semibold leading-6 text-deepblue">
                  {institution}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Écosystème"
              title="Nos partenaires"
              description="BT IDF s’appuie sur un réseau de partenaires et de distributeurs reconnus afin de garantir la fiabilité de ses approvisionnements et la qualité des solutions proposées."
            />
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {partnerReferences.map((partner) => (
                <li key={partner.name} className="flex min-h-24 items-center justify-center rounded-lg border border-line bg-white px-4 py-4 shadow-sm sm:px-5">
                  <div className={`relative w-full max-w-[170px] ${partner.logoFrameClass ?? "h-9"}`}>
                    <Image
                      src={partner.logo}
                      alt={`Logo ${partner.name}`}
                      fill
                      sizes="(min-width: 1024px) 170px, 42vw"
                      className="object-contain"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
            <div className="relative aspect-[3/2] bg-paper">
              <Image
                src={mediaConfig.trust.schneiderPremierPlus.path}
                alt={mediaConfig.trust.schneiderPremierPlus.alt}
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "center center" }}
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm font-black uppercase text-deepblue">Reconnaissance</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-deepblue">
                Une reconnaissance Schneider Electric
              </h2>
              <p className="mt-5 leading-8 text-muted">
                En mars 2026, BT IDF a obtenu la reconnaissance “Tableautier Premier +” de Schneider Electric Alpes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="page-shell">
          <SectionHeader
            eyebrow="Façon de travailler"
            title="Des repères concrets à chaque étape"
            description="Ces valeurs structurent la relation projet et la qualité d'exécution, de l'étude initiale jusqu'à la finalisation."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value} className="flex items-center justify-center gap-3 rounded-lg border border-electric/25 bg-electric/10 p-6 text-center text-xl font-black text-deepblue">
                <Image
                  src={mediaConfig.logos.mark.path}
                  alt=""
                  width={28}
                  height={28}
                  aria-hidden="true"
                  className="h-5 w-5"
                />
                <span>{value}</span>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-3">
            {["Entreprise 100 % française", "NF 61439-1/2"].map((label) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-4 py-2 text-sm font-black uppercase text-deepblue">
                <Image
                  src={mediaConfig.logos.mark.path}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
