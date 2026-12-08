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
import { Amount, AreaCards, AreaTable, PermitStatus, type AreaCard } from "@/components/ServiceArea/AreaGuideSections";
import BethesdaNearbyAreas from "@/components/ServiceArea/BethesdaNearbyAreas";
import HomesMatrix from "@/components/ServiceArea/HomesMatrix";
import ServiceAreaPage from "@/components/ServiceArea/ServiceAreaPage";
import SupportingServices, { type SupportingServiceGroup } from "@/components/ServiceArea/SupportingServices";
import PageSchema from "@/components/Schema/PageSchema";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/data/home/homePageMedia";
import { withOgImage } from "@/data/seo/ogImages";

const PATH = "/service-area/wheaton-md";
const CITY = "wheaton-md";

const baseMetadata: Metadata = {
  title: "General Contractor in Wheaton, MD | Home Remodeling",
  description:
    "Wheaton, MD general contractor updating post-war houses on a clear budget. Itemized prices, no minimum job. Kitchens from $35,000.",
  alternates: {
    canonical: PATH,
  },
};

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(PATH, baseMetadata).then((metadata) => withOgImage(metadata, PATH));
}

const supportingGroups: SupportingServiceGroup[] = [
  {
    title: "Power, water and air",
    icon: "systems",
    links: [
      { label: "Electrical work in Wheaton", href: `/service/electrical-services/${CITY}` },
      { label: "Plumbing work in Wheaton", href: `/service/plumbing-services/${CITY}` },
      { label: "HVAC in Wheaton", href: `/service/hvac/${CITY}` },
    ],
  },
  {
    title: "Walls and floors",
    icon: "structure",
    links: [
      { label: "Framing in Wheaton", href: `/service/framing/${CITY}` },
      { label: "Drywall in Wheaton", href: `/service/drywall/${CITY}` },
      { label: "Flooring in Wheaton", href: `/service/flooring-remodeling/${CITY}` },
      { label: "Carpet in Wheaton", href: `/service/carpet-installation/${CITY}` },
    ],
  },
  {
    title: "Outside the house",
    icon: "exterior",
    links: [
      { label: "Roofing in Wheaton", href: `/service/roofing/${CITY}` },
      { label: "Siding in Wheaton", href: `/service/siding-installation/${CITY}` },
    ],
  },
  {
    title: "Yard",
    icon: "outdoor",
    links: [
      { label: "Decks in Wheaton", href: `/service/decks/${CITY}` },
      { label: "Patios in Wheaton", href: `/service/patios/${CITY}` },
      { label: "Hardscaping in Wheaton", href: `/service/hardscaping/${CITY}` },
      { label: "Concrete in Wheaton", href: `/service/concrete/${CITY}` },
      { label: "Fencing in Wheaton", href: `/service/fence-installation/${CITY}` },
    ],
  },
  {
    title: "Clear-outs",
    icon: "cleanout",
    links: [{ label: "Junk removal in Wheaton", href: `/service/junk-removal/${CITY}` }],
  },
];

const neighborhoods: AreaCard[] = [
  { name: "Wheaton-Glenmont", tag: "Near Metro", text: "Rows of brick ramblers near the Metro stations, many ready for kitchens and finished basements." },
  { name: "Kemp Mill", tag: "Curving streets", text: "Split-levels and colonials on curving streets, where families often add bedrooms or a larger kitchen." },
  { name: "Wheaton Hills", tag: "Near downtown", text: "Cape Cods and small ramblers close to downtown Wheaton, well suited to dormers and rear additions." },
];

const permitRows: { work: string; required: boolean; issuedBy: string }[] = [
  { work: "Turning a raw basement into living space, or relocating walls", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Dormers, additions and new decks", required: true, issuedBy: "Montgomery County DPS" },
  { work: "New circuits, a panel upgrade or a furnace replacement", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Moving a sink, toilet or gas line", required: true, issuedBy: "WSSC Water" },
  { work: "Replacing cabinets or floor coverings", required: false, issuedBy: "Not required" },
  { work: "Re-roofing, new siding or painting", required: false, issuedBy: "Not required" },
];

const costRows = [
  ["Kitchen remodel", "$35,000–$75,000", "$15,000 for a refresh up to $120,000+ for full custom"],
  ["Bathroom remodel", "$25,000–$45,000", "$10,000 for a refresh up to $80,000+ for a primary suite"],
  ["Basement finishing", "$50–$85 per sq ft with a bathroom", "$30–$110+ per sq ft"],
  ["Home addition or dormer", "$200–$300 per sq ft", "$200–$400 per sq ft"],
  ["ADU", "$60,000–$150,000 for a basement conversion", "A detached backyard cottage can reach $300,000 or more"],
  ["Whole-home renovation", "$100–$250 per sq ft", "Higher for gut renovations with premium finishes"],
];

const reasons: AreaCard[] = [
  { name: "A Budget You Can Read", tag: "Line by line", text: "Every estimate lists labor, materials and allowances line by line, with cheaper and pricier choices shown next to each other." },
  { name: "Post-War Houses Are Familiar Ground", tag: "Ramblers & split-levels", text: "We have opened up plenty of ramblers and split-levels, so plaster walls, old wiring and low basement ceilings rarely catch us off guard." },
  { name: "Small Jobs Are Welcome", tag: "No minimum", text: "Whether it is one bathroom or one egress window, you get our licensed people and our guarantee." },
];

const contractorRows = [
  ["Good for", "Fixing a leak or rewiring one room", "Remodels that need carpentry, wiring and plumbing"],
  ["Who you manage", "Each trade, one by one", "One company"],
  ["Permit holder", "Its own trade permit", "The building permit for the project"],
  ["Warranty", "Separate for each trade", "One warranty for the whole job"],
];

const checks: AreaCard[] = [
  { name: "License status", tag: "Check 1", text: "Confirm the MHIC registration is current on the Maryland Department of Labor website." },
  { name: "Coverage", tag: "Check 2", text: "Make sure liability insurance and workers' compensation are in force for the length of your job." },
  { name: "Track record", tag: "Check 3", text: "Speak to past clients in Wheaton or similar post-war neighborhoods." },
  { name: "Paperwork", tag: "Check 4", text: "Get a written estimate that separates labor, materials and allowances." },
];

const MHIC_LOOKUP_URL = "https://labor.maryland.gov/license/mhic/mhicchuck.shtml";

const faqs = [
  {
    question: "Are you licensed to work in Wheaton, MD?",
    answer: (
      <>
        Yes. The Maryland Home Improvement Commission licenses us under MHIC #156178, which covers every Wheaton address. Search
        that number on the state&apos;s{" "}
        <a href={MHIC_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
          MHIC license lookup
        </a>{" "}
        to confirm it is active. Our general liability policy covers each Wheaton site, and every electrician, plumber and HVAC
        tech on the crew is state-licensed.
      </>
    ),
  },
  {
    question: "Who issues building permits in Wheaton?",
    answer:
      "Montgomery County DPS issues building permits in Wheaton, from its headquarters on Reedie Drive. WSSC Water signs off on plumbing and gas. Basement finishing, dormers, additions, decks and panel upgrades all need a permit, while new cabinets, floor coverings, roofing or siding usually do not.",
  },
  {
    question: "How much does a general contractor cost?",
    answer:
      "Expect the GC share to fall between a tenth and a fifth of the job, rising toward 30% for unusual custom builds. On a Wheaton rambler, that fee buys one schedule for every trade, inspections booked on time and one company responsible for the finished house.",
  },
  {
    question: "What is the difference between a contractor and a general contractor?",
    answer:
      "An electrician or plumber working alone is a trade contractor responsible only for that piece. A general contractor carries the building permit and the full scope, so carpentry, wiring and plumbing land in the right order. For a Wheaton basement, that is one call instead of four.",
  },
  {
    question: "What is the best way to find a general contractor?",
    answer:
      "Run the four checks above: an active MHIC number, current insurance, recent references and an itemized estimate. Then ask how the contractor handles surprises common in 1950s houses, such as old wiring or a low basement ceiling. A clear answer usually means they have done the work before.",
  },
];

export default function WheatonServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="Wheaton, MD"
      badgeLabel="Service Area · Wheaton, MD"
      title="General Contractor & Home Remodeling in"
      titleAccent="Wheaton, MD"
      intro={
        <>
          DMV General Contracting Group is a <strong>licensed general contractor in Wheaton, MD</strong>, updating the area&apos;s
          post-war ramblers, Cape Cods and split-levels without letting the budget drift. We draw the plans, get the county
          permits and build kitchens, bathrooms, basements and additions. You see an itemized price before anything starts, so
          you know where every dollar goes.
        </>
      }
      credentials={[
        "MHIC #156178",
        "DC DLCP #410526000209",
        "4.9 out of 5 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-wheaton-md-glenmont-cape-cod.webp"
      heroImageAlt="Finished remodel of a Wheaton-Glenmont Cape Cod in Wheaton, MD by a licensed general contractor"
      glance={[
        { label: "License", value: "MHIC #156178" },
        { label: "Permits", value: "County DPS (in Wheaton) and WSSC Water" },
        { label: "Warranty", value: "1 year on workmanship" },
        { label: "Smallest job", value: "No minimum" },
      ]}
      glanceLink={{ label: "See Wheaton Pricing", href: "#costs" }}
      reviewText="Wheaton homeowners rate our work 4.9 on Google."
    >
      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in Wheaton, MD"
        citySlug={CITY}
        showCardEyebrow={false}
        align="center"
        text={
          <>
            As a <strong>remodeling contractor in Wheaton, MD</strong>, we offer seven core services:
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
          { slug: "kitchen-remodeling", title: "Kitchen Remodeling", desc: "We take down the wall between a rambler's kitchen and living room and fit new cabinets, counters and lighting." },
          { slug: "bathroom-remodeling", title: "Bathroom Remodeling", desc: "We give original 1950s hall baths new tile, fixtures and ventilation." },
          { slug: "basement-remodeling", title: "Basement Remodeling", desc: "We turn full-footprint rambler basements into family rooms, bedrooms with egress windows and second bathrooms." },
          { slug: "adu", title: "ADU Construction", desc: "We convert a finished lower level with its own entrance into a rental or in-law unit." },
          { slug: "home-additions", title: "Home Additions", desc: "We add Cape Cod dormers, rear family rooms and second stories on ramblers." },
          { slug: "whole-home-renovation", title: "Whole-Home Renovation", desc: "We tackle wiring, plumbing and layout together when all three need work at once." },
          { slug: "design-build", title: "Design-Build", desc: "We handle design through final inspection under one signature with design-build in Wheaton." },
        ]}
      />

      <SupportingServices
        eyebrow="More Services"
        title="Single Trades in Wheaton"
        text="Single trades are available too, alone or as part of a bigger job. Adding a trade to a remodel already under way usually costs less than booking it on its own later."
        groups={supportingGroups}
      />

      <HomesMatrix
        eyebrow="Wheaton Homes"
        title="Wheaton Homes and the Remodels They Need"
        intro="Most of Wheaton's houses went up between the 1940s and the 1960s as brick ramblers, Cape Cods and split-levels on modest lots. Each type has a practical mid-range upgrade path:"
        columns={["Home type", "Typical project", "Mid-range option"]}
        rows={[
          { type: "Ramblers", find: "Open plan, new kitchen, basement finishing", project: "Remove one wall and redo the kitchen in the same footprint" },
          { type: "Cape Cods", find: "Dormers and second-floor additions", project: "A shed dormer that turns a cramped upstairs into usable bedrooms and a bath" },
          { type: "Split-levels", find: "Layout updates and bathrooms", project: "Refresh both baths and open the kitchen to the half-level above" },
        ]}
        whyTitle="Start With the Mid-Range Option"
        whyText="Starting with the mid-range option often leaves room in the budget for a second project a few years later."
      />

      <AreaCards
        id="neighborhoods"
        columns={3}
        eyebrow="Neighborhoods"
        title="Wheaton Neighborhoods We Serve"
        text="We work throughout Wheaton, most often in these three communities:"
        items={neighborhoods}
        banner={{
          text: "Other Wheaton streets are covered as well. Mention yours when you call.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="Who Issues Building Permits in Wheaton?"
        text={
          <>
            <strong>
              With no town government of its own, Wheaton gets its building permits from Montgomery County DPS and its plumbing
              permits from WSSC Water.
            </strong>{" "}
            The county&apos;s permitting office sits in downtown Wheaton, at{" "}
            <a href="https://montgomerycountymd.gov/DPS/visiting_dps.html" target="_blank" rel="noopener noreferrer">
              2425 Reedie Drive
            </a>
            . Its{" "}
            <a
              href="https://www.montgomerycountymd.gov/DPS/Resources/Files/RCI/Permits%20Required%20No%20Permits%20Required_2024.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              2024 permit list
            </a>{" "}
            sorts typical jobs like this:
          </>
        }
        columns={["Work", "Permit?", "Issued by"]}
        rows={permitRows.map((r) => [
          r.work,
          <PermitStatus key="s" required={r.required} label={r.required ? "Yes" : "No"} />,
          r.issuedBy,
        ])}
        note="Being a few miles from that office is handy when a plan reviewer has a question, and we handle every submission and inspection booking for you."
      />

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in Wheaton?"
        text={
          <>
            <strong>Most Wheaton remodels fall in the mid-range tiers of our Maryland pricing, which suits the size of the houses.</strong>{" "}
            Typical 2026 figures:
          </>
        }
        columns={["Project", "Mid-range starting point", "Full range"]}
        rows={costRows.map(([p, mid, full]) => [p, <Amount key="a">{mid}</Amount>, full])}
        note="In houses this age, a panel upgrade or new drain lines are the extras most worth budgeting for in advance."
      />

      <InHomeConsultation
        headingId="wheaton-estimate-title"
        title="Tell us your budget, and we'll show what it can do."
        text="Ask for a free estimate and tell us the budget you are working with. You get a fixed, itemized price with mid-range and upgrade options side by side."
        ctaLabel="Ask for a Free Estimate"
      />

      <FiveSteps
        title="Our Process and Timeline"
        text="Here is the path from first call to final sign-off in Wheaton:"
        steps={[
          { number: "01", title: "Walk-through", side: "left", text: "We look at the house with you, talk about priorities and agree on a working budget." },
          { number: "02", title: "Plan and price", side: "right", text: "You get drawings and a fixed, itemized price, with mid-range and upgrade options side by side." },
          { number: "03", title: "Permit", side: "left", text: "We file with DPS on Reedie Drive and with WSSC Water when plumbing moves." },
          { number: "04", title: "Construction", side: "right", text: "One project lead coordinates our carpenters and licensed electricians, plumbers and HVAC technicians." },
          { number: "05", title: "Sign-off", side: "left", text: "With the county's approval in hand, you and your project lead tour the finished space and your 1-year workmanship warranty begins." },
        ]}
        durations={[
          { value: "No minimum", text: "We have no minimum project size, so a bathroom refresh moves through the same steps as a second story." },
          { value: "1 year", text: "Your workmanship warranty begins at the final tour, once the county has signed off." },
        ]}
        showContact={false}
      />

      <AreaCards
        id="why-choose"
        icon="check"
        columns={3}
        eyebrow="Why Choose Us"
        title="Why Wheaton Homeowners Work With Us"
        text="Three things matter most to Wheaton clients, and we build our service around them:"
        items={reasons}
        note="Add 35 years of residential experience and a 1-year workmanship warranty, and you have the reasons clients call us back."
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects in Wheaton"
        text="Before and after photos of kitchens, bathrooms and lower levels similar to Wheaton's ramblers are gathered on our remodeling projects page."
        slugs={[
          "townhouse-renovation-silver-spring",
          "ronnie-r-kitchen-revival-plumbing-crisis",
          "gabriella-w-kitchen-bath-renaissance",
          "dave-bathroom-reimagined",
          "teresa-f-modern-bathroom-transformation",
          "michelle-r-dual-bathroom-transformation",
          "jennifer-a-bathroom-built-comfort",
          "kevin-w-convenient-half-bath",
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
          "robert-b-porch-addition-over-garage",
        ]}
      />

      <ClientReviews id="home-reviews" title="What Wheaton Homeowners Say" />

      <AreaTable
        id="contractor-vs-gc"
        eyebrow="General Contractor Value"
        title="What's the Difference Between a Contractor and a General Contractor?"
        text="Put simply, a contractor sells you one skill, and a general contractor sells you a managed project that uses many. For a Wheaton homeowner the difference looks like this:"
        columns={["Topic", "Trade contractor", "General contractor"]}
        rows={contractorRows.map(([topic, c, gc]) => [topic, c, <Amount key="g">{gc}</Amount>])}
      />

      <AreaCards
        id="contractor-checks"
        icon="list"
        eyebrow="Before You Sign"
        title="Four Checks Before Signing"
        text="The best way to find either one is to check four things before signing:"
        items={checks}
        note="Comparing contractors on these points shows which estimate is actually complete."
      />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Nearby Areas We Serve"
        text="From Wheaton, our crews also cover these three nearby areas:"
        areas={[
          {
            eyebrow: "South on Georgia Avenue",
            name: "Silver Spring",
            linkLabel: "General contractor in Silver Spring",
            href: "/service-area/silver-spring-md",
            text: "South on Georgia Avenue, our work there often means adding space to small older houses.",
          },
          {
            eyebrow: "West on Veirs Mill Road",
            name: "Rockville",
            linkLabel: "General contractor in Rockville",
            href: "/service-area/rockville-md",
            text: "West along Veirs Mill Road, we check city limits before filing for a permit.",
          },
          {
            eyebrow: "Countywide",
            name: "Montgomery County",
            linkLabel: "General contractor in Montgomery County",
            href: "/service-area/montgomery-county-md",
            text: "Wheaton is one of 11 county communities we serve.",
          },
        ]}
        noteText="Our itemized pricing and warranty go wherever the job is."
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Hire a Licensed General Contractor in Wheaton, MD",
          text: (
            <>
              If you want a <strong>licensed general contractor in Wheaton, MD</strong> who can update your rambler or split-level
              on a clear budget, we would be glad to see the house. Start with a free estimate and an honest conversation about
              what your budget can do.
            </>
          ),
          intro: (
            <>
              Send a <Link href="/contact-us">free estimate</Link> request through our site, or call{" "}
              <a href="tel:+12407301292">(240) 730-1292</a> any day.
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
