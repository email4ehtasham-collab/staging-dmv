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
import { Amount, AreaCards, AreaNoteCard, AreaTable, type AreaCard } from "@/components/ServiceArea/AreaGuideSections";
import BethesdaContractorValue from "@/components/ServiceArea/BethesdaContractorValue";
import BethesdaNearbyAreas from "@/components/ServiceArea/BethesdaNearbyAreas";
import HomesMatrix from "@/components/ServiceArea/HomesMatrix";
import ServiceAreaPage from "@/components/ServiceArea/ServiceAreaPage";
import SupportingServices, { type SupportingServiceGroup } from "@/components/ServiceArea/SupportingServices";
import PageSchema from "@/components/Schema/PageSchema";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/data/home/homePageMedia";
import { withOgImage } from "@/data/seo/ogImages";

const PATH = "/service-area/rockville-md";
const CITY = "rockville-md";

const baseMetadata: Metadata = {
  title: "General Contractor in Rockville, MD | Home Remodeling",
  description:
    "Licensed general contractor in Rockville, MD. City or county permits handled for ramblers, split-levels and townhomes. Kitchens from $35,000.",
  alternates: {
    canonical: PATH,
  },
};

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(PATH, baseMetadata).then((metadata) => withOgImage(metadata, PATH));
}

const supportingGroups: SupportingServiceGroup[] = [
  {
    title: "Wiring, piping and comfort",
    icon: "systems",
    links: [
      { label: "Electrical work in Rockville", href: `/service/electrical-services/${CITY}` },
      { label: "Plumbing work in Rockville", href: `/service/plumbing-services/${CITY}` },
      { label: "HVAC in Rockville", href: `/service/hvac/${CITY}` },
    ],
  },
  {
    title: "Walls and floors",
    icon: "structure",
    links: [
      { label: "Framing in Rockville", href: `/service/framing/${CITY}` },
      { label: "Drywall in Rockville", href: `/service/drywall/${CITY}` },
      { label: "Flooring in Rockville", href: `/service/flooring-remodeling/${CITY}` },
      { label: "Carpet in Rockville", href: `/service/carpet-installation/${CITY}` },
    ],
  },
  {
    title: "Roofs and siding",
    icon: "exterior",
    links: [
      { label: "Roofing in Rockville", href: `/service/roofing/${CITY}` },
      { label: "Siding in Rockville", href: `/service/siding-installation/${CITY}` },
    ],
  },
  {
    title: "Yard projects",
    icon: "outdoor",
    links: [
      { label: "Decks in Rockville", href: `/service/decks/${CITY}` },
      { label: "Patios in Rockville", href: `/service/patios/${CITY}` },
      { label: "Hardscaping in Rockville", href: `/service/hardscaping/${CITY}` },
      { label: "Concrete in Rockville", href: `/service/concrete/${CITY}` },
      { label: "Fencing in Rockville", href: `/service/fence-installation/${CITY}` },
    ],
  },
  {
    title: "Hauling",
    icon: "cleanout",
    links: [{ label: "Junk removal in Rockville", href: `/service/junk-removal/${CITY}` }],
  },
];

const permitRows = [
  {
    address: "Inside Rockville city limits",
    building: "City of Rockville Inspection Services Division",
    plumbing: "City of Rockville",
    notes: "Filed online through MGO Connect",
  },
  {
    address: "Rockville mailing address outside city limits",
    building: "Montgomery County DPS",
    plumbing: "WSSC Water",
    notes: "County zoning and inspections apply",
  },
  {
    address: "Rockville historic districts, such as parts of the West End",
    building: "City of Rockville",
    plumbing: "City of Rockville",
    notes: "Outside alterations need a separate sign-off from Rockville's Historic District Commission",
  },
];

const neighborhoods: AreaCard[] = [
  { name: "Twinbrook", tag: "Post-war houses", text: "Modest post-war houses on regular lots that are ideal candidates for additions and basement conversions." },
  { name: "King Farm", tag: "HOA community", text: "A planned community of townhomes and houses where the HOA reviews exterior changes." },
  { name: "Fallsgrove", tag: "Near Shady Grove", text: "Newer homes and townhomes near Shady Grove, often ready for kitchen and bath upgrades." },
  { name: "West End", tag: "Historic district", text: "Older homes near Rockville Town Center, some inside a city historic district." },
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
  { name: "Both Permit Systems, One Team", tag: "City & county", text: "We file with the city and the county regularly, so your project starts in the right office the first time." },
  { name: "Experience With Post-War Houses", tag: "Ramblers & split-levels", text: "Ramblers and split-levels like Twinbrook's are some of the most common homes we remodel, from basements to second stories." },
  { name: "HOA Approvals Included", tag: "King Farm & Fallsgrove", text: "For King Farm, Fallsgrove and other communities, we prepare the HOA submission alongside the permit drawings." },
];

const MHIC_LOOKUP_URL = "https://labor.maryland.gov/license/mhic/mhicchuck.shtml";

const faqs = [
  {
    question: "Are you licensed to work in Rockville, MD?",
    answer: (
      <>
        Yes. MHIC #156178 is valid on both sides of the city line. Enter it in the state&apos;s{" "}
        <a href={MHIC_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
          MHIC license lookup
        </a>{" "}
        to see the record. Every job is insured under our general liability policy, and the wiring, piping and mechanical work
        is done by individually licensed tradespeople.
      </>
    ),
  },
  {
    question: "Who issues building permits in Rockville?",
    answer:
      "It depends on city limits. Inside them, the City of Rockville's Inspection Services Division issues building and plumbing permits. Past the city boundary, Montgomery County DPS reviews the building plans and WSSC Water permits any plumbing. In a city historic district, exterior work also goes before the Historic District Commission.",
  },
  {
    question: "How much does a general contractor cost?",
    answer:
      "Rockville homeowners typically see a GC fee of one-tenth to one-fifth of the budget, or around a quarter on demanding custom jobs. The money pays for sequencing crews, choosing and filing with the correct permit office, watching the site and owning any fixes. We spread it through the line items rather than tacking it on.",
  },
  {
    question: "What is the difference between a contractor and a general contractor?",
    answer:
      "Picture a tile setter or an electrician: each is a contractor handling a single slice. The general contractor owns the entire agreement, files for the building permit and lines up each slice in order. On a Rockville kitchen or addition, you sign once and track one calendar.",
  },
  {
    question: "What is the best way to find a general contractor?",
    answer:
      "Begin with the state license record and a current insurance certificate. Then phone a few former customers who had similar work done. Compare itemized written bids rather than single totals, and ask how the contractor will handle city or county permits for your address before you sign anything.",
  },
];

export default function RockvilleServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="Rockville, MD"
      badgeLabel="Service Area · Rockville, MD"
      title="Rockville General Contractor &"
      titleAccent="Home Remodeling"
      intro={
        <>
          Homeowners from Twinbrook to King Farm hire DMV General Contracting Group as their{" "}
          <strong>licensed general contractor in Rockville, MD</strong>, working from an office ten minutes down the Pike. We
          design, permit and build everything from rambler basements to townhome kitchens. Before design starts, we confirm
          whether your plans go to the City of Rockville or to Montgomery County. Our crews bring 35 years of residential
          experience to the job.
        </>
      }
      credentials={[
        "MHIC #156178",
        "DC DLCP #410526000209",
        "4.9 out of 5 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-rockville-md-twinbrook-rambler.webp"
      heroImageAlt="Finished remodel of a Twinbrook rambler in Rockville, MD by a licensed general contractor"
      glance={[
        { label: "Maryland license", value: "MHIC #156178" },
        { label: "Permit office", value: "City of Rockville or County DPS" },
        { label: "Office", value: "North Bethesda, ~10 minutes" },
        { label: "Warranty", value: "1 year on workmanship" },
      ]}
      glanceLink={{ label: "See Rockville Pricing", href: "#costs" }}
      reviewText="Rockville homeowners rate our work 4.9 on Google."
    >
      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in Rockville, MD"
        citySlug={CITY}
        showCardEyebrow={false}
        align="center"
        text={
          <>
            Our <strong>home remodeling in Rockville, MD</strong> spans seven core services, built around the city&apos;s
            ramblers, split-levels and townhomes:
          </>
        }
        serviceOrder={[
          "basement-remodeling",
          "kitchen-remodeling",
          "bathroom-remodeling",
          "adu",
          "home-additions",
          "whole-home-renovation",
          "design-build",
        ]}
        serviceOverrides={[
          { slug: "basement-remodeling", title: "Basement Remodeling", desc: "We convert unfinished rambler and split-level lower levels into offices, playrooms and code-compliant bedrooms." },
          { slug: "kitchen-remodeling", title: "Kitchen Remodeling", desc: "We open up post-war kitchens and modernize townhome kitchens, as outlined under kitchen remodeling in Rockville." },
          { slug: "bathroom-remodeling", title: "Bathroom Remodeling", desc: "We gut tired hall baths and carve out new primary bathrooms; the bathroom remodeling in Rockville page has the details." },
          { slug: "adu", title: "ADU Construction", desc: "We build lower-level apartments and backyard cottages on many Rockville lots, as our page on ADUs in Rockville explains." },
          { slug: "home-additions", title: "Home Additions", desc: "We give one-story ramblers a second floor or a rear family room, with examples on home additions in Rockville." },
          { slug: "whole-home-renovation", title: "Whole-Home Renovation", desc: "We take older Rockville homes back to a sound shell and rebuild layout, systems and finishes on one schedule." },
          { slug: "design-build", title: "Design-Build", desc: "We handle plans, city or county filings and construction together; see design-build in Rockville." },
        ]}
      />

      <SupportingServices
        eyebrow="More Services"
        title="Smaller Trades in Rockville"
        text="Smaller trades are available on their own or alongside a remodel. We can fold any of these into a larger job so they share one permit set and one schedule."
        groups={supportingGroups}
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="City of Rockville or Montgomery County: Who Issues Your Permit?"
        text={
          <>
            <strong>
              If your home is inside Rockville city limits, the City of Rockville&apos;s Inspection Services Division issues
              building and trade permits, including plumbing. If you have a Rockville mailing address outside city limits,
              Montgomery County DPS and WSSC Water do.
            </strong>{" "}
            Many homes with a Rockville address sit in unincorporated parts of the county, so checking before design saves weeks.
            The split works like this:
          </>
        }
        columns={["Address", "Building permit", "Plumbing and gas permit", "Notes"]}
        rows={permitRows.map((r) => [r.address, r.building, r.plumbing, <Amount key="n">{r.notes}</Amount>])}
      >
        <AreaNoteCard title="How to Confirm Your Jurisdiction">
          Call the Inspection Services Division at <a href="tel:+12403148240">240-314-8240</a>, or let us check the address at the
          first visit. City applications go through the city&apos;s{" "}
          <a href="https://www.rockvillemd.gov/?p=61177" target="_blank" rel="noopener noreferrer">
            online permit portal
          </a>
          , and its{" "}
          <a
            href="https://www.rockvillemd.gov/wp-content/uploads/2025/10/Inspection-Services-Division-Review-Timeframes-8-29-2025.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            published review target
          </a>{" "}
          is <strong>28 calendar days</strong> for residential alterations and additions.
        </AreaNoteCard>
      </AreaTable>

      <HomesMatrix
        eyebrow="Rockville Homes"
        title="Rockville Homes and the Remodels They Need"
        intro="Rockville's housing ranges from post-war ramblers and split-levels to planned communities of townhomes and houses built since the 1990s. This table shows where each type sits and what it usually needs:"
        columns={["Home type", "Where", "Typical project"]}
        rows={[
          { type: "Post-war ramblers", find: "Twinbrook", project: "Basement finishing, rear additions and opened kitchens" },
          { type: "Split-levels", find: "Twinbrook and older subdivisions", project: "Layout changes and lower-level family rooms" },
          { type: "Early-1900s and Victorian homes", find: "West End", project: "Updated kitchens, baths and wiring that respect the historic exterior" },
          { type: "Townhomes and newer single-family homes", find: "King Farm and Fallsgrove", project: "Kitchen and bath upgrades and HOA-approved exterior work" },
        ]}
        whyTitle="Surprises Flagged Early"
        whyText="Knowing which group a house falls into lets us flag the likely surprises, such as low basement ceilings or HOA design rules, before the estimate is final."
      />

      <AreaCards
        id="neighborhoods"
        eyebrow="Neighborhoods"
        title="Rockville Neighborhoods We Serve"
        text="Rockville is a city of distinct neighborhoods, and we work most often in these four:"
        items={neighborhoods}
        banner={{
          text: "Addresses elsewhere in the city get the same service. Mention yours when you call and we confirm whether the city or the county reviews it.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in Rockville?"
        text={
          <strong>
            Rockville remodels generally follow our 2026 Maryland ranges, a good starting point for budgeting. Typical ranges by
            project:
          </strong>
        }
        columns={["Project", "Typical range"]}
        rows={costRows.map((r) => [r.project, <Amount key="a">{r.range}</Amount>])}
        note="Basement ceiling height, HOA exterior rules and the city-versus-county permit path are the Rockville factors that most often move a price."
      />

      <InHomeConsultation
        headingId="rockville-estimate-title"
        title="Find out your permit path and your price."
        text="Part of the first call is pinning down whether the city or the county reviews your plans. After the visit, you get an itemized, fixed price."
        ctaLabel="Get a Free Estimate"
      />

      <FiveSteps
        title="Our Process and Timeline"
        text="Every Rockville job runs through five steps:"
        steps={[
          { number: "01", title: "First meeting", side: "left", text: "We see the house, confirm whether it is in city limits and talk through goals and budget." },
          { number: "02", title: "Design and pricing", side: "right", text: "You receive drawings and an itemized, fixed price." },
          { number: "03", title: "Permits", side: "left", text: "We apply to the City of Rockville or to Montgomery County DPS and WSSC Water, plus any HOA or historic review." },
          { number: "04", title: "Construction", side: "right", text: "A single lead supervises carpenters and licensed mechanical trades as they follow the approved set." },
          { number: "05", title: "Handover", side: "left", text: "After the inspector's final approval, we walk you through each finished room, and 12 months of workmanship coverage begins." },
        ]}
        durations={[
          { value: "City or county", text: "City and county review times differ, so we schedule the permit stage once we know your jurisdiction." },
          { value: "No minimum", text: "Even a one-room job follows the same sequence." },
        ]}
        showContact={false}
      />

      <AreaCards
        id="why-choose"
        icon="check"
        columns={3}
        eyebrow="Why Choose Us"
        title="Why Rockville Homeowners Hire Us"
        text="Three things set us apart in Rockville:"
        items={reasons}
        note="All of it comes with an MHIC-licensed team, in-house trades and a 1-year workmanship warranty."
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects in Rockville"
        text="Finished kitchens, baths, basements and whole-house projects from Rockville and the rest of the region are collected on our remodeling projects page."
        slugs={[
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
          "gabriella-w-kitchen-bath-renaissance",
          "ronnie-r-kitchen-revival-plumbing-crisis",
          "michelle-r-dual-bathroom-transformation",
          "teresa-f-modern-bathroom-transformation",
          "robert-b-porch-addition-over-garage",
          "bethesda-condo-full-renovation",
          "colin-nicole-merging-two-units",
          "dave-bathroom-reimagined",
          "jennifer-a-bathroom-built-comfort",
          "kevin-w-convenient-half-bath",
        ]}
      />

      <ClientReviews id="home-reviews" title="What Rockville Homeowners Say" />

      <BethesdaContractorValue />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Nearby Areas We Serve"
        text="Around Rockville, we also work in these four areas:"
        areas={[
          {
            eyebrow: "County seat",
            name: "Montgomery County",
            linkLabel: "General contractor in Montgomery County",
            href: "/service-area/montgomery-county-md",
            text: "As county seat, Rockville sits at the center of the 11 communities we cover.",
          },
          {
            eyebrow: "South along the Pike",
            name: "North Bethesda",
            linkLabel: "General contractor in North Bethesda",
            href: "/service-area/north-bethesda-md",
            text: "Just south along the Pike, our office there is the closest base for Rockville's neighbors.",
          },
          {
            eyebrow: "Up I-270",
            name: "Gaithersburg",
            linkLabel: "General contractor in Gaithersburg",
            href: "/service-area/gaithersburg-md",
            text: "Up I-270, the city runs its own permit office, and we file there too.",
          },
          {
            eyebrow: "Along Falls Road",
            name: "Potomac",
            linkLabel: "General contractor in Potomac",
            href: "/service-area/potomac-md",
            text: "Southwest along Falls Road, acre lots and custom homes lead to wings, garages and full renovations.",
          },
        ]}
        noteText="Crossing a border changes the permit office, not the crew or the contract."
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Hire a Licensed General Contractor in Rockville, MD",
          text: (
            <>
              Working with a <strong>licensed general contractor in Rockville, MD</strong> who already knows the city and county
              permit rules keeps your project from stalling before it begins. That is the service we provide across Rockville,
              from Twinbrook to King Farm.
            </>
          ),
          intro: (
            <>
              Request your <Link href="/contact-us">free estimate</Link> online, or reach a person at{" "}
              <a href="tel:+12407301292">(240) 730-1292</a> whichever day suits you.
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
