import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/resolve";
import Link from "next/link";
import Estimate from "@/components/Home/Estimate/Estimate";
import FiveSteps from "@/components/Home/FiveSteps/FiveSteps";
import HomeFaq from "@/components/Home/HomeFaq/HomeFaq";
import InHomeConsultation from "@/components/Home/InHomeConsultation/InHomeConsultation";
import ClientReviews from "@/components/Home/ClientReviews/ClientReviews";
import HomeServices from "@/components/Home/Services/Services";
import AreaProjectsGrid from "@/components/ServiceArea/AreaProjectsGrid";
import {
  Amount,
  AreaCards,
  AreaTable,
  PermitStatus,
  type AreaCard,
} from "@/components/ServiceArea/AreaGuideSections";
import BethesdaNearbyAreas from "@/components/ServiceArea/BethesdaNearbyAreas";
import BethesdaOfficeLocation from "@/components/ServiceArea/BethesdaOfficeLocation";
import HomesMatrix from "@/components/ServiceArea/HomesMatrix";
import ServiceAreaPage from "@/components/ServiceArea/ServiceAreaPage";
import SupportingServices, { type SupportingServiceGroup } from "@/components/ServiceArea/SupportingServices";
import PageSchema from "@/components/Schema/PageSchema";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/data/home/homePageMedia";
import { withOgImage } from "@/data/seo/ogImages";

const PATH = "/service-area/north-bethesda-md";
const CITY = "north-bethesda-md";

const baseMetadata: Metadata = {
  title: "General Contractor in North Bethesda, MD | Home Remodeling",
  description:
    "Licensed general contractor in North Bethesda, MD with a local office on Grand Park Ave. Condos, townhomes and split-levels. Kitchens from $35,000.",
  alternates: {
    canonical: PATH,
  },
};

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(PATH, baseMetadata).then((metadata) => withOgImage(metadata, PATH));
}

const supportingGroups: SupportingServiceGroup[] = [
  {
    title: "Systems",
    icon: "systems",
    links: [
      { label: "Electrical services in North Bethesda", href: `/service/electrical-services/${CITY}` },
      { label: "Plumbing services in North Bethesda", href: `/service/plumbing-services/${CITY}` },
      { label: "HVAC in North Bethesda", href: `/service/hvac/${CITY}` },
    ],
  },
  {
    title: "Interiors",
    icon: "structure",
    links: [
      { label: "Framing in North Bethesda", href: `/service/framing/${CITY}` },
      { label: "Drywall in North Bethesda", href: `/service/drywall/${CITY}` },
      { label: "Flooring in North Bethesda", href: `/service/flooring-remodeling/${CITY}` },
      { label: "Carpet installation", href: "/service/carpet-installation" },
    ],
  },
  {
    title: "Exteriors",
    icon: "exterior",
    links: [
      { label: "Roofing in North Bethesda", href: `/service/roofing/${CITY}` },
      { label: "Siding installation", href: "/service/siding-installation" },
    ],
  },
  {
    title: "Outdoors",
    icon: "outdoor",
    links: [
      { label: "Decks in North Bethesda", href: `/service/decks/${CITY}` },
      { label: "Patios in North Bethesda", href: `/service/patios/${CITY}` },
      { label: "Hardscaping in North Bethesda", href: `/service/hardscaping/${CITY}` },
      { label: "Concrete work in North Bethesda", href: `/service/concrete/${CITY}` },
      { label: "Fences in North Bethesda", href: `/service/fence-installation/${CITY}` },
    ],
  },
  {
    title: "Cleanouts",
    icon: "cleanout",
    links: [{ label: "Junk removal in North Bethesda", href: `/service/junk-removal/${CITY}` }],
  },
];

const neighborhoods: AreaCard[] = [
  { name: "Pike District (White Flint)", tag: "Condos & townhomes", text: "High-rise condos and newer townhomes mean most of our work here is interior renovation under building rules." },
  { name: "Luxmanor", tag: "Generous lots", text: "Mid-century houses on generous lots are often ready for additions or whole-house updates." },
  { name: "Wildwood Manor", tag: "1950s–1960s", text: "Split-levels and ramblers from the 1950s and 1960s suit opened kitchens and finished basements." },
  { name: "Garrett Park Estates", tag: "Near Rock Creek", text: "Modest mid-century homes near Rock Creek are often updated with new kitchens, baths and rear additions." },
];

const condoChecklist: AreaCard[] = [
  { name: "Board or management approval", tag: "Step 1", text: "Submit drawings and a scope of work for review." },
  { name: "Certificate of insurance", tag: "Step 2", text: "Most buildings ask the contractor to name the association on its liability policy." },
  { name: "Work hours and noise", tag: "Step 3", text: "Buildings set start and stop times, and some limit noisy work to weekdays." },
  { name: "Elevator and loading dock bookings", tag: "Step 4", text: "Deliveries and debris removal are scheduled in advance." },
  { name: "HOA exterior rules", tag: "Step 5", text: "Townhome communities usually review any change to doors, windows, decks or siding." },
];

const permitRows: { work: string; required: boolean; issuedBy: string }[] = [
  { work: "Kitchen, bath or basement remodel that changes walls or systems", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Plumbing or gas line relocation", required: true, issuedBy: "WSSC Water" },
  { work: "Addition or deck", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Electrical work", required: true, issuedBy: "Montgomery County DPS" },
  { work: "New cabinets, flooring or paint only", required: false, issuedBy: "No permit needed in most cases" },
];

const costRows = [
  { project: "Kitchen remodel", range: "$35,000–$75,000 mid-range" },
  { project: "Bathroom remodel", range: "$25,000–$45,000" },
  { project: "Basement finishing", range: "$30–$85 per sq ft" },
  { project: "ADU", range: "$150,000–$300,000" },
  { project: "Home addition", range: "$200–$400 per sq ft" },
  { project: "Whole-home renovation", range: "$100–$250 per sq ft" },
];

const reasons: AreaCard[] = [
  { name: "Quick Site Visits", tag: "Office nearby", text: "With our office in North Bethesda, an estimate, an inspection or a warranty call can usually be scheduled within days." },
  { name: "Familiarity With the County Process", tag: "DPS & WSSC", text: "DPS and WSSC Water are the agencies we file with most, so the paperwork rarely holds up a start date." },
  { name: "Accountability After Handover", tag: "1-year warranty", text: "A local company with a 1-year workmanship warranty has every reason to come back and fix anything that is not right." },
];

const MHIC_LOOKUP_URL = "https://labor.maryland.gov/license/mhic/mhicchuck.shtml";

const faqs = [
  {
    question: "Are you licensed to work in North Bethesda, MD?",
    answer: (
      <>
        Yes. Our state home improvement license, MHIC #156178, applies here as it does anywhere in Maryland. Type that number into the{" "}
        <a href={MHIC_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
          MHIC license lookup
        </a>{" "}
        and the record shows our status. We also carry general liability insurance, and our electricians, plumbers and HVAC
        technicians are licensed in their trades.
      </>
    ),
  },
  {
    question: "Who issues building permits in North Bethesda?",
    answer:
      "The county's DPS office handles the building permit for every North Bethesda address, and the water utility, WSSC Water, signs off on pipes and gas. Condo and townhome projects usually also need board or HOA approval. We file all of these for you, and we start the building approvals while the county reviews the permit.",
  },
  {
    question: "How much does a general contractor cost?",
    answer:
      "Fees run about a tenth to a fifth of the build, and can reach a quarter or more when the design is unusual. What you buy is a single firm that books crews, files paperwork, watches the site daily and fixes what goes wrong. In our quotes it is part of the line-item price rather than a separate charge added later.",
  },
  {
    question: "What is the difference between a contractor and a general contractor?",
    answer:
      "A contractor often means one trade, such as a painter or electrician, working on its own piece of a job. A general contractor signs for the whole project, pulls the main permit and coordinates every trade. For a remodel that touches several trades, that means one contract and one person to call.",
  },
  {
    question: "What is the best way to find a general contractor?",
    answer:
      "Start with the MHIC license lookup, then ask for proof of liability insurance. Call two or three recent clients with projects like yours. Line up itemized bids side by side, and skim the last year of online feedback. A contractor who passes all of these is worth a serious conversation.",
  },
];

export default function NorthBethesdaServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="North Bethesda, MD"
      badgeLabel="Service Area · North Bethesda, MD"
      title="North Bethesda General Contractor &"
      titleAccent="Home Remodeling"
      intro={
        <>
          DMV General Contracting Group is a <strong>licensed general contractor in North Bethesda, MD</strong>, and our office is
          in the neighborhood itself, at 11810 Grand Park Ave, Suite 500. We design, permit and build home remodels from Pike
          District condos to Luxmanor split-levels. Each job has one project lead, and most local addresses are only a few
          minutes from our desk.
        </>
      }
      credentials={[
        "MHIC #156178",
        "DC DLCP #410526000209",
        "4.9 out of 5 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-north-bethesda-md-luxmanor-rambler.webp"
      heroImageAlt="Finished remodel of a Luxmanor rambler in North Bethesda, MD by a licensed general contractor"
      glance={[
        { label: "Office", value: "11810 Grand Park Ave, Suite 500" },
        { label: "Maryland license", value: "MHIC #156178" },
        { label: "Experience", value: "35 years" },
        { label: "Permits", value: "DPS and WSSC Water" },
      ]}
      glanceLink={{ label: "See North Bethesda Pricing", href: "#costs" }}
      reviewText="North Bethesda homeowners rate our work 4.9 on Google."
    >
      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in North Bethesda"
        citySlug={CITY}
        showCardEyebrow={false}
        align="center"
        text={
          <>
            Our <strong>home remodeling in North Bethesda, MD</strong> covers seven core services, matched to the condos, townhomes
            and mid-century houses that make up the area:
          </>
        }
        serviceOrder={[
          "kitchen-remodeling",
          "bathroom-remodeling",
          "basement-remodeling",
          "adu",
          "home-additions",
          "whole-home-renovation",
          "design-build",
        ]}
        serviceOverrides={[
          { slug: "kitchen-remodeling", title: "Kitchen Remodeling", desc: "We redesign galley kitchens in split-levels and condo units, opening walls where the structure allows." },
          { slug: "bathroom-remodeling", title: "Bathroom Remodeling", desc: "We rebuild hall baths and primary suites; details are under bathroom remodeling in North Bethesda." },
          { slug: "basement-remodeling", title: "Basement Remodeling", desc: "We finish lower levels in split-levels and ramblers, as explained on our page for basement remodeling in North Bethesda." },
          { slug: "adu", title: "ADU Construction", desc: "We add basement apartments and backyard units under the county's updated ADU rules; see ADUs in North Bethesda." },
          { slug: "home-additions", title: "Home Additions", desc: "We build rear rooms and second stories on mid-century houses, covered under home additions in North Bethesda." },
          { slug: "whole-home-renovation", title: "Whole-Home Renovation", desc: "We take on top-to-bottom updates of a condo or house, phased so the building or HOA schedule is respected." },
          { slug: "design-build", title: "Design-Build", desc: "We keep the design and the build under one contract; read about design-build in North Bethesda." },
        ]}
      />

      <SupportingServices
        eyebrow="More Services"
        title="Smaller Trades Around the House"
        text="We also handle the smaller trades around the house. Any combination of these can share one schedule and one invoice."
        groups={supportingGroups}
      />

      <BethesdaOfficeLocation
        sectionId="north-bethesda-office"
        title="Our North Bethesda Office"
        workNoun="home remodels"
        mapTitle="DMV General Contracting Group LLC | General Contractor in North Bethesda, MD"
        text={
          <>
            You will find us in the Pike District, a short walk from Pike &amp; Rose, in Suite 500 of 11810 Grand Park Ave. Being
            based here means site visits, inspections and follow-up calls rarely involve more than a short drive.
          </>
        }
        napTitle="Our office in North Bethesda"
        directionsTitle="Meeting at the office"
        directions={
          <>
            <p>
              Call ahead to book a meeting, and we can review drawings, samples or your photos with you there. You can also email{" "}
              <a href="mailto:support@dmv-gc.com">support@dmv-gc.com</a> at any time.
            </p>
            <p>
              Phone <a href="tel:+12407301292">(240) 730-1292</a> seven days a week if a quick question comes first.
            </p>
          </>
        }
      />

      <HomesMatrix
        eyebrow="North Bethesda Homes"
        title="North Bethesda Homes and the Remodels They Need"
        intro="North Bethesda mixes 1950s and 1960s split-levels and ramblers with newer townhomes and the condo towers around the Pike District. Here is what each type usually needs:"
        columns={["Home type", "Common issues", "Typical project"]}
        rows={[
          { type: "Split-levels and ramblers", find: "Closed kitchens, short half-flights and dated systems", project: "Kitchens opened to living areas, rear rooms and family rooms downstairs" },
          { type: "Townhomes", find: "Builder-grade kitchens and baths and HOA exterior rules", project: "Upgraded kitchens and baths, plus lower-level living space" },
          { type: "Condos", find: "Board approval, shared risers and limited work hours", project: "Full interior renovations" },
          { type: "Rebuilt or larger homes", find: "Newer structure with dated finishes", project: "Kitchen and primary suite upgrades" },
        ]}
        whyTitle="Priced From Experience"
        whyText="The same house type tends to need the same fixes, which lets us price local projects quickly and accurately."
      />

      <AreaCards
        id="neighborhoods"
        eyebrow="Neighborhoods"
        title="North Bethesda Neighborhoods We Serve"
        text="We are often on site in these four North Bethesda neighborhoods:"
        items={neighborhoods}
        banner={{
          text: "Other streets are covered too; just mention yours when you call.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <AreaCards
        id="condo-townhome"
        icon="list"
        columns={5}
        eyebrow="Condos & HOAs"
        title="Condo and Townhome Remodeling in North Bethesda"
        text="Condo and HOA projects need approval from the board or management company before any county permit is filed. A typical approval checklist includes five items:"
        items={condoChecklist}
        note="We assemble this package for you, so approvals and the county permit move in parallel."
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="Who Issues Building Permits in North Bethesda?"
        text={
          <>
            <strong>
              North Bethesda is a census-designated place, not a town, so building permits here are a Montgomery County
              Department of Permitting Services (DPS) matter.
            </strong>{" "}
            Any new water, drain or gas line is permitted separately by WSSC Water. According to the county&apos;s{" "}
            <a
              href="https://www.montgomerycountymd.gov/DPS/Resources/Files/RCI/Permits%20Required%20No%20Permits%20Required_2024.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              2024 permit list
            </a>
            , common jobs fall out like this:
          </>
        }
        columns={["Work", "Permit?", "Issued by"]}
        rows={permitRows.map((r) => [r.work, <PermitStatus key="s" required={r.required} />, r.issuedBy])}
        note="Condo work may also need the building's sign-off, which we request at the same time as the county permit."
      />

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in North Bethesda?"
        text={
          <strong>
            North Bethesda projects follow our standard 2026 Maryland ranges, and condo work sometimes adds costs for building
            requirements. Typical ranges by project:
          </strong>
        }
        columns={["Project", "Typical range"]}
        rows={costRows.map((r) => [r.project, <Amount key="a">{r.range}</Amount>])}
        note="Riser work, elevator bookings and after-hours limits are the condo items that most often move a quote. Your estimate lists each one."
      />

      <InHomeConsultation
        headingId="north-bethesda-estimate-title"
        title="Get a line-item price for your North Bethesda project."
        text="After a visit to the house or unit, your estimate lists each part of the job, including any building requirements."
        ctaLabel="Get a Free Estimate"
      />

      <FiveSteps
        title="Our Process and Timeline"
        text="North Bethesda jobs run through five stages, from first visit to handover:"
        steps={[
          { number: "01", title: "Visit", side: "left", text: "We come to the house or unit, take measurements and discuss scope and budget." },
          { number: "02", title: "Plan", side: "right", text: "Drawings and finish picks come back with one fixed figure split out trade by trade." },
          { number: "03", title: "Approve and permit", side: "left", text: "We collect board or HOA approval where needed and file with DPS and WSSC Water." },
          { number: "04", title: "Build", side: "right", text: "One project lead runs the crew and the licensed trades from start to finish." },
          { number: "05", title: "Close out", side: "left", text: "Passing the DPS final opens the handover meeting, where your 1-year workmanship warranty begins." },
        ]}
        durations={[
          { value: "No minimum", text: "A one-room update follows the same stages, because we set no minimum project size." },
          { value: "1 year", text: "Your workmanship warranty begins at the handover meeting after the DPS final." },
        ]}
        showContact={false}
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects and Reviews From North Bethesda"
        text="Galleries of local work, from Pike District kitchens to split-level renovations, live on the remodeling projects page."
        slugs={[
          "bethesda-condo-full-renovation",
          "colin-nicole-merging-two-units",
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
          "gabriella-w-kitchen-bath-renaissance",
          "michelle-r-dual-bathroom-transformation",
          "teresa-f-modern-bathroom-transformation",
          "robert-b-porch-addition-over-garage",
          "dave-bathroom-reimagined",
          "jennifer-a-bathroom-built-comfort",
          "kevin-w-convenient-half-bath",
          "ronnie-r-kitchen-revival-plumbing-crisis",
        ]}
      />

      <ClientReviews id="home-reviews" title="What North Bethesda Homeowners Say" />

      <AreaCards
        id="why-choose"
        icon="check"
        columns={3}
        eyebrow="Why Choose Us"
        title="Why Hire a Licensed General Contractor Close to Home?"
        text="A nearby licensed contractor reaches your house quickly, already knows the county permit office and is still around after the job. Three advantages stand out:"
        items={reasons}
        note="Those three come down to one thing: the people who built it are a short drive away."
      />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Nearby Areas We Serve"
        text="From our North Bethesda office, we also cover four surrounding areas:"
        areas={[
          {
            eyebrow: "Countywide",
            name: "Montgomery County",
            linkLabel: "General contractor in Montgomery County",
            href: "/service-area/montgomery-county-md",
            text: "We work countywide, from Cabin John to Gaithersburg, under DPS, city and town permits.",
          },
          {
            eyebrow: "South on Rockville Pike",
            name: "Bethesda",
            linkLabel: "General contractor in Bethesda",
            href: "/service-area/bethesda-md",
            text: "South along Rockville Pike, our work is mostly prewar houses and downtown condos.",
          },
          {
            eyebrow: "To the north",
            name: "Rockville",
            linkLabel: "General contractor in Rockville",
            href: "/service-area/rockville-md",
            text: "To the north, permits come from the city or the county depending on the address.",
          },
          {
            eyebrow: "East of Rock Creek",
            name: "Kensington",
            text: "East of Rock Creek, we work on historic and early-1900s homes.",
          },
        ]}
        noteText="The same team and contract terms apply in each of them."
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Talk to a General Contractor in North Bethesda",
          text: (
            <>
              A <strong>licensed general contractor in North Bethesda, MD</strong> with a local office can be at your door quickly
              and stays close by after the work is done. That is what we offer every homeowner in the neighborhood.
            </>
          ),
          intro: (
            <>
              Ask for a <Link href="/contact-us">free estimate</Link> through the website, ring{" "}
              <a href="tel:+12407301292">(240) 730-1292</a> or drop in at Grand Park Ave after booking a time.
            </>
          ),
          contact: (
            <>
              <a href={GOOGLE_BUSINESS_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                DMV General Contracting Group LLC, 11810 Grand Park Ave, Suite 500, North Bethesda, MD 20852
              </a>
              . Phone <a href="tel:+12407301292">(240) 730-1292</a>. Email{" "}
              <a href="mailto:support@dmv-gc.com">support@dmv-gc.com</a>. Open 7 days a week.
            </>
          ),
        }}
      />

      <PageSchema path={PATH} />
    </ServiceAreaPage>
  );
}
