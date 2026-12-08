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
import BethesdaNearbyAreas from "@/components/ServiceArea/BethesdaNearbyAreas";
import ServiceAreaPage from "@/components/ServiceArea/ServiceAreaPage";
import SupportingServices, { type SupportingServiceGroup } from "@/components/ServiceArea/SupportingServices";
import PageSchema from "@/components/Schema/PageSchema";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/data/home/homePageMedia";
import { withOgImage } from "@/data/seo/ogImages";

const PATH = "/service-area/gaithersburg-md";
const CITY = "gaithersburg-md";

const baseMetadata: Metadata = {
  title: "General Contractor in Gaithersburg, MD | Home Remodeling",
  description:
    "Gaithersburg, MD general contractor for colonials, townhomes and Kentlands homes. HOA review and city permits handled. Kitchens from $35,000.",
  alternates: {
    canonical: PATH,
  },
};

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(PATH, baseMetadata).then((metadata) => withOgImage(metadata, PATH));
}

const supportingGroups: SupportingServiceGroup[] = [
  {
    title: "Mechanical",
    icon: "systems",
    links: [
      { label: "Electrical work in Gaithersburg", href: `/service/electrical-services/${CITY}` },
      { label: "Plumbing work in Gaithersburg", href: `/service/plumbing-services/${CITY}` },
      { label: "HVAC in Gaithersburg", href: `/service/hvac/${CITY}` },
    ],
  },
  {
    title: "Interior",
    icon: "structure",
    links: [
      { label: "Framing in Gaithersburg", href: `/service/framing/${CITY}` },
      { label: "Drywall in Gaithersburg", href: `/service/drywall/${CITY}` },
      { label: "Flooring in Gaithersburg", href: `/service/flooring-remodeling/${CITY}` },
      { label: "Carpet in Gaithersburg", href: `/service/carpet-installation/${CITY}` },
    ],
  },
  {
    title: "Exterior",
    icon: "exterior",
    links: [
      { label: "Roofing in Gaithersburg", href: `/service/roofing/${CITY}` },
      { label: "Siding in Gaithersburg", href: `/service/siding-installation/${CITY}` },
    ],
  },
  {
    title: "Backyard",
    icon: "outdoor",
    links: [
      { label: "Decks in Gaithersburg", href: `/service/decks/${CITY}` },
      { label: "Patios in Gaithersburg", href: `/service/patios/${CITY}` },
      { label: "Hardscaping in Gaithersburg", href: `/service/hardscaping/${CITY}` },
      { label: "Concrete in Gaithersburg", href: `/service/concrete/${CITY}` },
      { label: "Fencing in Gaithersburg", href: `/service/fence-installation/${CITY}` },
    ],
  },
  {
    title: "Removal",
    icon: "cleanout",
    links: [{ label: "Junk removal in Gaithersburg", href: `/service/junk-removal/${CITY}` }],
  },
];

const homeRows = [
  ["1970s to 1990s colonials", "Kitchen and primary-bath updates, plus basement finishing"],
  ["Townhomes", "Open kitchens, refreshed baths and finished lower levels"],
  ["Kentlands and Lakelands homes", "Finish upgrades, carriage-house or basement suites, and exterior work under HOA design rules"],
];

const neighborhoods: AreaCard[] = [
  { name: "Kentlands", tag: "New-urbanist", text: "A walkable new-urbanist neighborhood of townhomes, carriage houses and detached homes with an active architectural review process." },
  { name: "Lakelands", tag: "HOA design rules", text: "Kentlands' younger neighbor, with similar design rules and many homes now ready for kitchen and basement upgrades." },
  { name: "Washingtonian Woods", tag: "1980s–1990s colonials", text: "Single-family colonials from the 1980s and 1990s where primary suites and finished basements are common requests." },
  { name: "Montgomery Village", tag: "County permits", text: "Townhomes and houses just outside city limits, so permits come from Montgomery County rather than the city." },
];

const permitRows = [
  ["Inside Gaithersburg city limits", "City of Gaithersburg, applied for online", "WSSC Water"],
  ["Addresses that say Gaithersburg but sit in the county", "Montgomery County DPS", "WSSC Water"],
  ["Kentlands, Lakelands and other HOA communities", "City of Gaithersburg, since both sit inside city limits", "WSSC Water, plus HOA architectural approval for exterior work"],
];

const costRows = [
  ["Kitchen remodel", "$35,000–$75,000 mid-range"],
  ["Bathroom remodel", "$25,000–$45,000"],
  ["Basement finishing", "$30–$85 per sq ft"],
  ["Home addition", "$200–$400 per sq ft"],
  ["Whole-home renovation", "$100–$250 per sq ft"],
  ["ADU", "$150,000–$300,000 for a new build"],
];

const reasons: AreaCard[] = [
  { name: "We Know Which Office to Call", tag: "City or county", text: "City or county, we confirm the right jurisdiction at the first visit, so applications are not bounced between offices." },
  { name: "HOA Packages Done For You", tag: "Architectural review", text: "Our designers prepare the elevations, material samples and descriptions architectural committees expect, saving you a round of revisions." },
  { name: "Townhome Experience", tag: "Attached homes", text: "Shared walls, tight stairways and HOA delivery rules are routine for us, so work in attached homes stays tidy and on schedule." },
];

const contractorRows = [
  ["What is covered?", "A single specialty, for example roofing", "The full scope, all trades included"],
  ["Who handles approvals?", "Only its own trade permit", "Building permit, trade permits and HOA review"],
  ["Who answers for problems?", "Each company for its part", "One company for everything"],
];

const checks: AreaCard[] = [
  { name: "MHIC license", tag: "Check 1", text: "Look the company up in the Maryland Home Improvement Commission's records." },
  { name: "Insurance", tag: "Check 2", text: "Ask for proof that the liability policy will stay valid throughout your job." },
  { name: "Written contract", tag: "Check 3", text: "Insist on a contract that lists scope, price, payment schedule and dates." },
  { name: "Permit in the contractor's name", tag: "Check 4", text: "The contractor should pull the permit, not ask you to do it as the owner." },
];

const MHIC_LOOKUP_URL = "https://labor.maryland.gov/license/mhic/mhicchuck.shtml";

const faqs = [
  {
    question: "Are you licensed to work in Gaithersburg, MD?",
    answer: (
      <>
        Yes. Our state license, MHIC #156178, covers city and county addresses alike, and anyone can verify it through the{" "}
        <a href={MHIC_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
          MHIC license lookup
        </a>
        . A general liability policy covers our sites, and state-licensed electricians, plumbers and HVAC techs do the
        mechanical work.
      </>
    ),
  },
  {
    question: "Who issues building permits in Gaithersburg?",
    answer:
      "It depends on the address. Homes inside city limits, including Kentlands and Lakelands, file with the City of Gaithersburg. Addresses outside them, such as Montgomery Village, file with Montgomery County DPS. WSSC Water handles plumbing either way, and HOA architectural review usually comes first for exterior work.",
  },
  {
    question: "How much does a general contractor cost?",
    answer:
      "Plan for a contractor fee around one-tenth to one-fifth of the build cost, or up to roughly 30% when the work is heavily customized. For a Gaithersburg homeowner, that covers coordinating the trades, managing city or county inspections and steering the project through HOA review.",
  },
  {
    question: "What is the difference between a contractor and a general contractor?",
    answer:
      "A contractor works in one specialty, such as roofing, and handles only its own trade permit. A general contractor covers the full scope: the building permit, every trade permit and the HOA review. When something goes wrong, one company answers for everything instead of each trade for its own part.",
  },
  {
    question: "What is the best way to find a general contractor?",
    answer:
      "Work through the checklist above before anything else. In an HOA community, also ask how many architectural review packages they have submitted and how long approval usually took. That answer shows whether they will keep your project moving.",
  },
];

export default function GaithersburgServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="Gaithersburg, MD"
      badgeLabel="Service Area · Gaithersburg, MD"
      title="General Contractor & Home Remodeling in"
      titleAccent="Gaithersburg, MD"
      intro={
        <>
          DMV General Contracting Group is a <strong>licensed general contractor in Gaithersburg, MD</strong>, taking care of the
          city permits and HOA approval that slow so many local projects down. Our crews remodel kitchens, bathrooms and
          basements and build additions in Gaithersburg colonials, townhomes and Kentlands homes. Whether your address answers to
          the City of Gaithersburg or to Montgomery County, we file in the right place and prepare the architectural review
          package your community asks for.
        </>
      }
      credentials={[
        "MHIC #156178",
        "DC DLCP #410526000209",
        "4.9 out of 5 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-gaithersburg-md-kentlands-townhome.webp"
      heroImageAlt="Finished remodel of a Kentlands townhome in Gaithersburg, MD by a licensed general contractor"
      glance={[
        { label: "License", value: "MHIC #156178" },
        { label: "Permits", value: "City office or County DPS, plus WSSC" },
        { label: "Office", value: "North Bethesda, down I-270" },
        { label: "Warranty", value: "1 year on workmanship" },
      ]}
      glanceLink={{ label: "See Gaithersburg Pricing", href: "#costs" }}
      reviewText="Gaithersburg homeowners rate our work 4.9 on Google."
    >
      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in Gaithersburg, MD"
        citySlug={CITY}
        showCardEyebrow={false}
        align="center"
        text={
          <>
            Our <strong>home remodeling in Gaithersburg, MD</strong> centers on seven core services, each fitted to the
            city&apos;s colonials and townhomes:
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
          { slug: "kitchen-remodeling", title: "Kitchen Remodeling", desc: "We give builder-grade kitchens from the 1980s and 1990s new layouts, cabinets and islands." },
          { slug: "bathroom-remodeling", title: "Bathroom Remodeling", desc: "We rebuild dated primary baths and narrow townhome baths with walk-in showers and better storage." },
          { slug: "basement-remodeling", title: "Basement Remodeling", desc: "We turn the unfinished space under a townhome or colonial into a home gym, an office or a guest room." },
          { slug: "adu", title: "ADU Construction", desc: "We build carriage-house apartments and basement suites for rental or family space." },
          { slug: "home-additions", title: "Home Additions", desc: "We add sunrooms, family-room bump-outs and primary suites." },
          { slug: "whole-home-renovation", title: "Whole-Home Renovation", desc: "We update every room of a 30-year-old house as one coordinated job." },
          { slug: "design-build", title: "Design-Build", desc: "We draw your plans, file the HOA package and build the result as one team." },
        ]}
      />

      <SupportingServices
        eyebrow="More Services"
        title="Single-Trade Jobs in Gaithersburg"
        text="Smaller, single-trade jobs are part of what we do as well. Combining trades into one contract means one HOA application and one permit set for the whole job."
        groups={supportingGroups}
      />

      <AreaTable
        id="gaithersburg-homes"
        eyebrow="Gaithersburg Homes"
        title="Gaithersburg Homes and the Remodels They Need"
        text="Most Gaithersburg homes date from the 1970s through the 1990s, when colonials and townhome communities spread along I-270, followed by the new-urbanist streets of Kentlands and Lakelands. Each group tends to need different work:"
        columns={["Home type", "Typical project"]}
        rows={homeRows}
      >
        <AreaNoteCard title="Kentlands and Lakelands Design Codes">
          In Kentlands and Lakelands especially, exterior details such as porches, trim and window styles are part of the
          neighborhood&apos;s design code, so we plan exterior changes around them from the start.
        </AreaNoteCard>
      </AreaTable>

      <AreaCards
        id="neighborhoods"
        eyebrow="Neighborhoods"
        title="Gaithersburg Neighborhoods We Serve"
        text="Our Gaithersburg work is concentrated in these four communities:"
        items={neighborhoods}
        banner={{
          text: "Living somewhere else in or around Gaithersburg is no problem, since our service area covers it all.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="Who Issues Building Permits in Gaithersburg?"
        text={
          <>
            <strong>
              Inside Gaithersburg city limits, the City of Gaithersburg issues building permits from 31 S. Summit Avenue (
              <a href="tel:+13012586330">301-258-6330</a>). Outside them, including Montgomery Village, Montgomery County DPS
              does.
            </strong>{" "}
            Either way, WSSC Water reviews the plumbing. This table shows the split by address:
          </>
        }
        columns={["Address", "Building permit", "Plumbing permit"]}
        rows={permitRows.map(([a, b, p]) => [a, b, <Amount key="p">{p}</Amount>])}
      >
        <AreaNoteCard title="WSSC Approval and HOA Review Come First">
          The city requires{" "}
          <a
            href="https://www.gaithersburgmd.gov/home/showpublisheddocument/208/638905066570930000"
            target="_blank"
            rel="noopener noreferrer"
          >
            WSSC Water&apos;s development approval
          </a>{" "}
          before it releases a building permit, so we line up both approvals together. In Kentlands, Lakelands and most
          Gaithersburg HOAs, architectural review comes before any exterior work, and we prepare and submit that package for you.
        </AreaNoteCard>
      </AreaTable>

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in Gaithersburg?"
        text={
          <>
            <strong>Gaithersburg projects generally follow our Maryland price ranges, with a mid-range kitchen at $35,000 to $75,000.</strong>{" "}
            Typical ranges by project:
          </>
        }
        columns={["Project", "Typical cost"]}
        rows={costRows.map(([p, c]) => [p, <Amount key="a">{c}</Amount>])}
        note="HOA-required materials, such as a specific siding profile or window style, can raise exterior costs slightly, and we include them in the estimate."
      />

      <InHomeConsultation
        headingId="gaithersburg-estimate-title"
        title="Plan the price and the approvals together."
        text="Get a free estimate and mention your HOA, so we can include its review in the schedule alongside the city or county permit."
        ctaLabel="Get a Free Estimate"
      />

      <FiveSteps
        title="Our Process and Timeline"
        text="A Gaithersburg remodel with us unfolds in five steps:"
        steps={[
          { number: "01", title: "Consultation", side: "left", text: "During the first visit we check your jurisdiction and ask for a copy of your HOA guidelines." },
          { number: "02", title: "Design", side: "right", text: "Plans, selections and the line-item price are finalized together before anything is ordered." },
          { number: "03", title: "HOA review and permits", side: "left", text: "We submit the architectural review package first, then the city or county permit and WSSC Water application." },
          { number: "04", title: "Build", side: "right", text: "Our crews work to the approved plans, with your project lead keeping each trade on its slot in the schedule." },
          { number: "05", title: "Final inspection", side: "left", text: "A passed final means a walkthrough with you and the start of 12 months of coverage on our labor." },
        ]}
        durations={[
          { value: "HOA first", text: "Architectural review goes in before the permit, so exterior work is approved before construction is scheduled." },
          { value: "No minimum", text: "Small jobs are welcome too; a single bathroom goes through the same five steps as an addition." },
        ]}
        showContact={false}
      />

      <AreaCards
        id="why-choose"
        icon="check"
        columns={3}
        eyebrow="Why Choose Us"
        title="Why Gaithersburg Homeowners Hire Us"
        text="Three things keep Gaithersburg projects on track with us:"
        items={reasons}
        note="Those three rest on 35 years in residential building, plus a year of workmanship coverage."
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects in Gaithersburg"
        text="Kitchen, bath and lower-level projects like those common in Gaithersburg townhomes and colonials are pictured before and after on our remodeling projects page."
        slugs={[
          "townhouse-renovation-silver-spring",
          "dc-townhome-kitchen-first-floor-renovation",
          "gabriella-w-kitchen-bath-renaissance",
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
          "michelle-r-dual-bathroom-transformation",
          "teresa-f-modern-bathroom-transformation",
          "ronnie-r-kitchen-revival-plumbing-crisis",
          "dave-bathroom-reimagined",
          "jennifer-a-bathroom-built-comfort",
          "kevin-w-convenient-half-bath",
        ]}
      />

      <ClientReviews id="home-reviews" title="What Gaithersburg Homeowners Say" />

      <AreaTable
        id="contractor-vs-gc"
        eyebrow="General Contractor Value"
        title="What's the Difference Between a Contractor and a General Contractor?"
        text="A contractor usually works in one trade, while a general contractor takes responsibility for the entire project, from permits to the final inspection. Compared side by side:"
        columns={["Question", "Contractor", "General contractor"]}
        rows={contractorRows.map(([q, c, gc]) => [q, c, <Amount key="g">{gc}</Amount>])}
      />

      <AreaCards
        id="contractor-checks"
        icon="list"
        eyebrow="Before You Sign"
        title="Four Checks Before Signing"
        text="Whoever you consider, make these four checks before signing:"
        items={checks}
        note="Passing all four is a strong sign you are hiring someone reliable."
      />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Nearby Areas We Serve"
        text="Our Gaithersburg crews also travel to these four neighboring areas:"
        areas={[
          {
            eyebrow: "Down I-270",
            name: "Rockville",
            linkLabel: "General contractor in Rockville",
            href: "/service-area/rockville-md",
            text: "Down I-270, homes inside Rockville's limits file with that city rather than the county.",
          },
          {
            eyebrow: "Our Office",
            name: "North Bethesda",
            linkLabel: "General contractor in North Bethesda",
            href: "/service-area/north-bethesda-md",
            text: "Our office is here, close to the Pike District and nearby streets.",
          },
          {
            eyebrow: "Along Darnestown Road",
            name: "Potomac",
            linkLabel: "General contractor in Potomac",
            href: "/service-area/potomac-md",
            text: "Southwest along Darnestown Road, we work on estate homes and big lots.",
          },
          {
            eyebrow: "Countywide",
            name: "Montgomery County",
            linkLabel: "General contractor in Montgomery County",
            href: "/service-area/montgomery-county-md",
            text: "Outside the city line, places like Montgomery Village fall under county DPS.",
          },
        ]}
        noteText="The same team, HOA know-how and warranty go with us to each one."
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Hire a Licensed General Contractor in Gaithersburg, MD",
          text: (
            <>
              A <strong>licensed general contractor in Gaithersburg, MD</strong> who already handles city permits and HOA approval
              can save you weeks of back-and-forth. Ask for a free estimate and we will map out your project, approvals included.
            </>
          ),
          intro: (
            <>
              Fill out the form for a <Link href="/contact-us">free estimate</Link>, or call{" "}
              <a href="tel:+12407301292">(240) 730-1292</a> on any day that suits you.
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
