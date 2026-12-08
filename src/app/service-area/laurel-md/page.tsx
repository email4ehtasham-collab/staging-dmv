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
  AreaNoteCard,
  AreaTable,
  type AreaCard,
} from "@/components/ServiceArea/AreaGuideSections";
import BethesdaNearbyAreas from "@/components/ServiceArea/BethesdaNearbyAreas";
import ServiceAreaPage from "@/components/ServiceArea/ServiceAreaPage";
import SupportingServices, { type SupportingServiceGroup } from "@/components/ServiceArea/SupportingServices";
import PageSchema from "@/components/Schema/PageSchema";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/data/home/homePageMedia";
import { withOgImage } from "@/data/seo/ogImages";

const PATH = "/service-area/laurel-md";
const CITY = "laurel-md";

const baseMetadata: Metadata = {
  title: "General Contractor in Laurel, MD | Home Remodeling",
  description:
    "Laurel, MD general contractor for split-levels, townhomes and Main Street homes. City or county permits handled. Kitchens from $35,000.",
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
      { label: "Electrical work in Laurel", href: `/service/electrical-services/${CITY}` },
      { label: "Plumbing work in Laurel", href: `/service/plumbing-services/${CITY}` },
      { label: "HVAC in Laurel", href: `/service/hvac/${CITY}` },
    ],
  },
  {
    title: "Interior",
    icon: "structure",
    links: [
      { label: "Framing in Laurel", href: `/service/framing/${CITY}` },
      { label: "Drywall in Laurel", href: `/service/drywall/${CITY}` },
      { label: "Flooring in Laurel", href: `/service/flooring-remodeling/${CITY}` },
      { label: "Carpet in Laurel", href: `/service/carpet-installation/${CITY}` },
    ],
  },
  {
    title: "Exterior",
    icon: "exterior",
    links: [
      { label: "Roofing service", href: "/service/roofing" },
      { label: "Siding in Laurel", href: `/service/siding-installation/${CITY}` },
    ],
  },
  {
    title: "Yard",
    icon: "outdoor",
    links: [
      { label: "Decks in Laurel", href: `/service/decks/${CITY}` },
      { label: "Patios in Laurel", href: `/service/patios/${CITY}` },
      { label: "Hardscaping in Laurel", href: `/service/hardscaping/${CITY}` },
      { label: "Concrete in Laurel", href: `/service/concrete/${CITY}` },
      { label: "Fencing in Laurel", href: `/service/fence-installation/${CITY}` },
    ],
  },
  {
    title: "Hauling",
    icon: "cleanout",
    links: [{ label: "Junk removal in Laurel", href: `/service/junk-removal/${CITY}` }],
  },
];

const homeRows = [
  ["Historic Main Street homes", "Careful kitchen and bath updates, plus exterior repair that keeps original materials"],
  ["1960s to 1980s split-levels and colonials", "New kitchens and baths, a finished lower level or a rear addition"],
  ["Townhomes", "Updated kitchen and baths, and a basement family room"],
];

const neighborhoods: AreaCard[] = [
  { name: "Old Town Laurel", tag: "Historic district", text: "The historic core around Main Street, inside city limits and its historic district." },
  { name: "Montpelier", tag: "Prince George's", text: "Single-family homes and townhomes in Prince George's County, near the historic Montpelier Mansion." },
  { name: "South Laurel", tag: "Unincorporated", text: "An unincorporated part of Prince George's County with split-levels, colonials and townhome communities." },
];

const permitRows = [
  ["City of Laurel, including Old Town", "City of Laurel Fire Marshal and Permit Services at the Municipal Center", "WSSC Water"],
  ["Montpelier, South Laurel and other Prince George's County addresses", "Prince George's County DPIE", "WSSC Water"],
  ["North Laurel and other Howard County addresses", "Howard County", "Howard County"],
  ["Maryland City, Russett and other Anne Arundel County addresses", "Anne Arundel County", "Anne Arundel County"],
];

const costRows = [
  ["Kitchen remodel", "$35,000–$75,000"],
  ["Bathroom remodel", "$25,000–$45,000"],
  ["Basement finishing", "$30–$85 per sq ft"],
  ["Home addition", "$200–$400 per sq ft"],
  ["Whole-home renovation", "$100–$250 per sq ft"],
  ["ADU", "$150,000–$300,000 for a new build"],
];

const reasons: AreaCard[] = [
  { name: "Licensed and Insured, With Proof", tag: "Verified", text: "Our MHIC license can be checked online, and we show our general liability certificate before any contract is signed." },
  { name: "One Team for Four Permit Offices", tag: "City & 3 counties", text: "City, Prince George's, Howard and Anne Arundel each have their own forms and inspectors, and we know how each one works." },
  { name: "Budgets That Hold", tag: "Line-item pricing", text: "Line-item estimates and mid-range allowances keep the final invoice close to the number you approved." },
];

const contractorRows = [
  ["Work covered", "One trade, such as drywall", "The entire remodel"],
  ["Permits", "Its own trade permit, if any", "Holds the main permit and lines up the rest"],
  ["Insurance to check", "That company's own policy", "Its general liability policy for the whole job site"],
];

const checks: AreaCard[] = [
  { name: "MHIC lookup", tag: "Check 1", text: "Type the company name into the state's home improvement license search and check the status." },
  { name: "Proof of insurance", tag: "Check 2", text: "Ask for current certificates, with dates that cover your project, and check what each policy includes." },
  { name: "Written contract", tag: "Check 3", text: "Maryland requires home improvement contracts in writing, so make sure yours spells out scope, cost and timing." },
  { name: "Contractor-pulled permit", tag: "Check 4", text: "An owner-pulled permit shifts code responsibility onto you, so the contractor should file it." },
];

const MHIC_LOOKUP_URL = "https://labor.maryland.gov/license/mhic/mhicchuck.shtml";

const faqs = [
  {
    question: "Are you licensed and insured to work in Laurel, MD?",
    answer: (
      <>
        Yes. We hold Maryland home improvement license MHIC #156178, which covers the City of Laurel and the Prince George&apos;s,
        Howard and Anne Arundel parts of the area. The state&apos;s{" "}
        <a href={MHIC_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
          MHIC license lookup
        </a>{" "}
        shows its status. We carry general liability insurance and share the certificate before you sign.
      </>
    ),
  },
  {
    question: "Who issues building permits in Laurel?",
    answer:
      "The City of Laurel issues permits inside city limits, through its Fire Marshal and Permit Services office. Outside them, Prince George's County DPIE, Howard County or Anne Arundel County does, depending on the address. Homes in the city's historic district also need Historic District Commission approval for exterior work.",
  },
  {
    question: "How much does a general contractor cost?",
    answer:
      "General contractors in Maryland typically add 10% to 20% on standard remodels, and closer to 25% or 30% on complicated custom work. In Laurel, part of that fee pays for working out the correct permit office among four possible ones and keeping each inspection on schedule.",
  },
  {
    question: "What is the difference between a contractor and a general contractor?",
    answer:
      "Think of a drywall crew: one trade, one narrow permit at most. A general contractor carries responsibility for the entire remodel: all trades, the main permit and every inspection. For a kitchen or basement with several trades, you get one company accountable from start to finish.",
  },
  {
    question: "What is the best way to find a general contractor?",
    answer:
      "Every item on the list above should check out first. In Laurel, also ask which office they would file with for your exact address. A contractor who answers that on the first call already knows the area.",
  },
];

export default function LaurelServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="Laurel, MD"
      badgeLabel="Service Area · Laurel, MD"
      title="General Contractor & Home Remodeling in"
      titleAccent="Laurel, MD"
      intro={
        <>
          Laurel homeowners who want proof before they hire can count on DMV General Contracting Group, a{" "}
          <strong>licensed and insured general contractor in Laurel, MD</strong>. We plan, permit and build kitchens, bathrooms,
          basements and additions for historic Main Street houses, 1960s to 1980s neighborhoods and townhome communities. Laurel
          straddles a city and three counties, so the first thing we check is which office handles your address.
        </>
      }
      credentials={[
        "MHIC #156178",
        "DC DLCP #410526000209",
        "4.9 out of 5 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-laurel-md-old-town-historic-home.webp"
      heroImageAlt="Finished remodel of an Old Town Laurel historic home in Laurel, MD by a licensed general contractor"
      glance={[
        { label: "License", value: "MHIC #156178" },
        { label: "Insurance", value: "General liability, certificates on request" },
        { label: "Permits", value: "City of Laurel, or PG, Howard or Anne Arundel County" },
        { label: "Warranty", value: "1 year on workmanship" },
      ]}
      glanceLink={{ label: "See Laurel Pricing", href: "#costs" }}
      reviewText="Laurel homeowners rate our work 4.9 on Google."
    >
      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in Laurel, MD"
        citySlug={CITY}
        showCardEyebrow={false}
        align="center"
        text={
          <>
            <strong>Home remodeling in Laurel, MD</strong> covers a wide spread of house ages, and we cover it with seven core
            services:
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
          { slug: "kitchen-remodeling", title: "Kitchen Remodeling", desc: "We give dated split-level and townhome kitchens new cabinets, counters and better layouts." },
          { slug: "bathroom-remodeling", title: "Bathroom Remodeling", desc: "We rebuild 1970s and 1980s hall and primary baths from the studs." },
          { slug: "basement-remodeling", title: "Basement Remodeling", desc: "We turn townhome and single-family basements into family rooms, guest rooms or offices." },
          { slug: "adu", title: "ADU Construction", desc: "We build lower-level suites and backyard units for relatives or a tenant." },
          { slug: "home-additions", title: "Home Additions", desc: "We extend 1960s houses with family rooms, primary suites and sunrooms." },
          { slug: "whole-home-renovation", title: "Whole-Home Renovation", desc: "We plan new systems and finishes in every room as one job." },
          { slug: "design-build", title: "Design-Build", desc: "We handle plans, the correct city or county filing and the build itself under one agreement." },
        ]}
      />

      <SupportingServices
        eyebrow="More Services"
        title="Single Trades in Laurel"
        text="Laurel homeowners can also hire us for a single trade. Forty-year-old houses often need a bigger panel, new supply lines or a heat pump, and we use in-kind materials on historic Main Street homes. Booking several trades together means one schedule and one set of inspections."
        groups={supportingGroups}
      />

      <AreaTable
        id="laurel-homes"
        eyebrow="Laurel Homes"
        title="Laurel Homes and the Remodels They Need"
        text="Laurel's housing runs from 19th-century mill-town homes along Main Street to 1960s through 1980s split-levels and colonials and a large share of townhomes. This table shows typical projects by type:"
        columns={["Home type", "Typical project"]}
        rows={homeRows}
        note="Most Laurel projects use mid-range finishes, which keeps budgets predictable without cutting corners on waterproofing, wiring or structure."
      />

      <AreaCards
        id="neighborhoods"
        columns={3}
        eyebrow="Neighborhoods"
        title="Laurel Neighborhoods We Serve"
        text="We work across the Laurel area, especially in these three places:"
        items={neighborhoods}
        banner={{
          text: "North Laurel in Howard County and Maryland City in Anne Arundel County are part of our service area as well.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="Who Issues Building Permits in Laurel?"
        text={
          <>
            <strong>
              Inside the City of Laurel, the city&apos;s Fire Marshal and Permit Services office issues building permits.
            </strong>{" "}
            Outside it, the county does: Prince George&apos;s County DPIE, or Howard or Anne Arundel County for addresses in those
            counties. WSSC Water issues plumbing permits in Prince George&apos;s County. Who issues what, by location:
          </>
        }
        columns={["Address", "Building permit", "Plumbing permit"]}
        rows={permitRows}
      >
        <AreaNoteCard title="Historic District Review">
          Homes in the City of Laurel Historic District also need Historic District Commission approval for exterior work, even for
          changes like new windows, a fence or repainting, although in-kind replacements can often be approved by city staff. We
          prepare that application along with the permit.
        </AreaNoteCard>
      </AreaTable>

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in Laurel?"
        text={
          <>
            <strong>Expect $35,000 to $75,000 for a mid-range kitchen in Laurel.</strong> The table lists the other mid-range
            starting points:
          </>
        }
        columns={["Project", "Mid-range cost"]}
        rows={costRows.map(([p, c]) => [p, <Amount key="a">{c}</Amount>])}
      >
        <AreaNoteCard title="Is Laurel, Maryland a Wealthy Area?">
          Not especially; it is a solid middle-income city. The{" "}
          <a
            href="https://census.gov/quickfacts/fact/table/laurelcitymaryland/PST045224"
            target="_blank"
            rel="noopener noreferrer"
          >
            Census Bureau
          </a>{" "}
          puts its median household income at $100,504 (ACS 2020–2024), and most remodels here aim for durable mid-range finishes
          rather than luxury ones.
        </AreaNoteCard>
      </AreaTable>

      <InHomeConsultation
        headingId="laurel-estimate-title"
        title="Send your address. We'll confirm the permit office."
        text="Ask for a free estimate and include your street address so we can confirm the permit office right away. Our phone, (240) 730-1292, takes calls on weekends too."
        ctaLabel="Ask for a Free Estimate"
      />

      <FiveSteps
        title="Our Process and Timeline"
        text="Five steps take a Laurel project from first call to finished:"
        steps={[
          { number: "01", title: "Consultation", side: "left", text: "We visit, confirm which city or county your address falls under and talk through scope and budget." },
          { number: "02", title: "Design", side: "right", text: "Plans and a priced list of finishes let you compare mid-range and upgraded choices before committing." },
          { number: "03", title: "Permits from the right office", side: "left", text: "We file with the City of Laurel, DPIE, Howard or Anne Arundel County, plus any historic review." },
          { number: "04", title: "Build", side: "right", text: "Demolition, rough-ins and finishes are scheduled and supervised by the same person from day one." },
          { number: "05", title: "Final inspection", side: "left", text: "With the permit closed, we do a room-by-room review together and your 1-year workmanship warranty begins." },
        ]}
        durations={[
          { value: "No minimum", text: "Small jobs go through the same steps, because we do not set a project minimum." },
          { value: "1 year", text: "Workmanship warranty begins once the permit is closed and we review each room with you." },
        ]}
        showContact={false}
      />

      <AreaCards
        id="why-choose"
        icon="check"
        columns={3}
        eyebrow="Why Choose Us"
        title="Why Laurel Homeowners Hire Us"
        text="Laurel clients tell us three things matter most:"
        items={reasons}
        note="Our 35-year track record and twelve months of labor coverage stand behind all three."
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects in Laurel"
        text="Bathroom makeovers, townhome kitchens and basement conversions like those common in Laurel are shown before and after on our remodeling projects page."
        slugs={[
          "michelle-r-dual-bathroom-transformation",
          "townhouse-renovation-silver-spring",
          "teresa-f-modern-bathroom-transformation",
          "gabriella-w-kitchen-bath-renaissance",
          "ronnie-r-kitchen-revival-plumbing-crisis",
          "dave-bathroom-reimagined",
          "jennifer-a-bathroom-built-comfort",
          "kevin-w-convenient-half-bath",
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
          "robert-b-porch-addition-over-garage",
        ]}
      />

      <ClientReviews id="home-reviews" title="What Laurel Homeowners Say" />

      <AreaTable
        id="contractor-vs-gc"
        eyebrow="General Contractor Value"
        title="What's the Difference Between a Contractor and a General Contractor?"
        text="One trade versus one whole project: that is the core difference, because a general contractor carries responsibility for all trades, permits and inspections on the job. A quick comparison:"
        columns={["Point", "Contractor", "General contractor"]}
        rows={contractorRows.map(([area, c, gc]) => [area, c, <Amount key="g">{gc}</Amount>])}
      />

      <AreaCards
        id="contractor-checks"
        icon="list"
        eyebrow="Before You Sign"
        title="Four Checks Before Choosing a Contractor"
        text="The best way to find a reliable general contractor in Laurel is to check four things:"
        items={checks}
        note="A contractor who passes all four is far less likely to leave you with surprises."
      />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Nearby Areas We Serve"
        text="Laurel is the northeastern edge of our service area, and we also work in these three places:"
        areas={[
          {
            eyebrow: "Down Route 29",
            name: "Silver Spring",
            linkLabel: "General contractor in Silver Spring",
            href: "/service-area/silver-spring-md",
            text: "Down Route 29, we work on older bungalows and Cape Cods.",
          },
          {
            eyebrow: "Across the county line",
            name: "Wheaton",
            linkLabel: "General contractor in Wheaton",
            href: "/service-area/wheaton-md",
            text: "Across the county line, our work centers on post-war ramblers and split-levels.",
          },
          {
            eyebrow: "Further west",
            name: "Gaithersburg",
            linkLabel: "General contractor in Gaithersburg",
            href: "/service-area/gaithersburg-md",
            text: "Further west, we remodel colonials and townhomes in HOA communities.",
          },
        ]}
        noteText="Our full list of service areas is on the home page."
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Hire a Licensed General Contractor in Laurel, MD",
          text: (
            <>
              A <strong>licensed and insured general contractor in Laurel, MD</strong> should know which office issues the right
              permit for your address before work starts. Send us your address for a free estimate, and we will tell you which
              office reviews it and what the work will cost.
            </>
          ),
          intro: (
            <>
              Get a <Link href="/contact-us">free estimate</Link> on our site, or phone{" "}
              <a href="tel:+12407301292">(240) 730-1292</a>; we pick up on weekends as well.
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
