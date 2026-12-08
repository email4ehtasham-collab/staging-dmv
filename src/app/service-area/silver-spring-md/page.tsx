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
  PermitStatus,
  type AreaCard,
} from "@/components/ServiceArea/AreaGuideSections";
import BethesdaNearbyAreas from "@/components/ServiceArea/BethesdaNearbyAreas";
import ServiceAreaPage from "@/components/ServiceArea/ServiceAreaPage";
import SupportingServices, { type SupportingServiceGroup } from "@/components/ServiceArea/SupportingServices";
import PageSchema from "@/components/Schema/PageSchema";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/data/home/homePageMedia";
import { withOgImage } from "@/data/seo/ogImages";

const PATH = "/service-area/silver-spring-md";
const CITY = "silver-spring-md";

const baseMetadata: Metadata = {
  title: "General Contractor in Silver Spring, MD | Home Remodeling",
  description:
    "Licensed general contractor in Silver Spring, MD for bungalows, Cape Cods and colonials that need more room. Kitchens from $35,000. Free estimate.",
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
      { label: "Electrical work in Silver Spring", href: `/service/electrical-services/${CITY}` },
      { label: "Plumbing work in Silver Spring", href: `/service/plumbing-services/${CITY}` },
      { label: "HVAC in Silver Spring", href: `/service/hvac/${CITY}` },
    ],
  },
  {
    title: "Interior trades",
    icon: "structure",
    links: [
      { label: "Framing in Silver Spring", href: `/service/framing/${CITY}` },
      { label: "Drywall in Silver Spring", href: `/service/drywall/${CITY}` },
      { label: "Flooring in Silver Spring", href: `/service/flooring-remodeling/${CITY}` },
      { label: "Carpet in Silver Spring", href: `/service/carpet-installation/${CITY}` },
    ],
  },
  {
    title: "Exterior",
    icon: "exterior",
    links: [
      { label: "Roofing service", href: "/service/roofing" },
      { label: "Siding in Silver Spring", href: `/service/siding-installation/${CITY}` },
    ],
  },
  {
    title: "Outdoor living",
    icon: "outdoor",
    links: [
      { label: "Decks in Silver Spring", href: `/service/decks/${CITY}` },
      { label: "Patios in Silver Spring", href: `/service/patios/${CITY}` },
      { label: "Hardscaping in Silver Spring", href: `/service/hardscaping/${CITY}` },
      { label: "Concrete in Silver Spring", href: `/service/concrete/${CITY}` },
      { label: "Fencing in Silver Spring", href: `/service/fence-installation/${CITY}` },
    ],
  },
  {
    title: "Hauling",
    icon: "cleanout",
    links: [{ label: "Junk removal in Silver Spring", href: `/service/junk-removal/${CITY}` }],
  },
];

const homeRows = [
  ["Bungalows", "A rear or second-story addition and an opened-up kitchen"],
  ["Cape Cods", "Dormers that create full-height rooms and an upstairs bathroom"],
  ["Colonials", "Kitchen and family-room rework, plus a finished basement"],
  ["Townhouses", "Kitchens, bathrooms and basement finishing"],
];

const neighborhoods: AreaCard[] = [
  { name: "Woodside", tag: "Early 1900s", text: "Early 20th-century houses on leafy streets north of downtown, often ready for kitchens and rear additions." },
  { name: "Four Corners", tag: "Post-war Capes", text: "Post-war Cape Cods and colonials near University Boulevard, a natural fit for dormers and basements." },
  { name: "Woodmoor", tag: "1930s–1940s", text: "A 1930s and 1940s community of brick colonials where families update kitchens and add bathrooms." },
  { name: "Downtown Silver Spring", tag: "Near Metro", text: "Townhouses and condos near the Metro that need kitchen, bath and basement upgrades." },
  { name: "Takoma Park", tag: "Historic district", text: "Bungalows and Victorians just south, many inside a historic district with its own exterior review." },
];

const permitRows: { work: string; required: boolean; issuedBy: string }[] = [
  { work: "Additions, dormers and garages", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Basement finishing and other interior alterations", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Electrical work and heating replacement", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Plumbing and gas work", required: true, issuedBy: "WSSC Water" },
  { work: "Porches, windows or additions on a designated historic property", required: true, issuedBy: "Montgomery County's preservation commission, through a HAWP" },
  { work: "Swapping cabinets, flooring, siding or shingles", required: false, issuedBy: "Not required outside historic districts" },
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
  { name: "We Find Space Small Houses Hide", tag: "Attics, basements, yards", text: "Attics, basements and the rear yard are where most bungalows and Cape Cods gain their extra rooms, and we design additions that respect setbacks on narrow lots." },
  { name: "Older Systems Upgraded Properly", tag: "In-house trades", text: "Licensed in-house electricians and plumbers replace outdated wiring and pipes while the walls are open, instead of leaving them for later." },
  { name: "Historic Review Handled", tag: "HAWP & Takoma Park", text: "For Takoma Park and other historic districts, we prepare the drawings and materials list the preservation review requires." },
];

const contractorRows = [
  ["What they do", "One trade, like roofing or drywall", "Plans and manages every trade"],
  ["Scheduling", "Their own crew only", "All crews, deliveries and inspections"],
  ["Permits", "A trade permit if needed", "Secures the main permit plus any historic or utility sign-offs"],
  ["Typical project", "A repair or replacement", "An addition, kitchen or full remodel"],
];

const checks: AreaCard[] = [
  { name: "MHIC lookup", tag: "Check 1", text: "A valid Maryland home improvement license should show up when you search the company's name on the state site." },
  { name: "Insurance", tag: "Check 2", text: "Request a current liability insurance certificate dated to cover your project." },
  { name: "Written contract", tag: "Check 3", text: "Get the scope, price, payment schedule and start and finish dates in writing." },
  { name: "Permit in their name", tag: "Check 4", text: "Make sure the contractor, not you, pulls the permit, so responsibility for code compliance stays with them." },
];

const MHIC_LOOKUP_URL = "https://labor.maryland.gov/license/mhic/mhicchuck.shtml";

const faqs = [
  {
    question: "Are you licensed to work in Silver Spring, MD?",
    answer: (
      <>
        Yes. Our state registration, MHIC #156178, is good in Silver Spring and Takoma Park alike, and the{" "}
        <a href={MHIC_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
          MHIC license lookup
        </a>{" "}
        shows it in seconds. Each site is insured under our general liability coverage. Electrical and plumbing work is done by
        Maryland-licensed tradespeople on our staff.
      </>
    ),
  },
  {
    question: "Who issues building permits in Silver Spring?",
    answer:
      "The county's DPS reviews the building plans, while pipes and gas lines go to WSSC Water. In Takoma Park's historic district and other designated areas, a porch, window or addition first needs a HAWP from the county's preservation commission. Takoma Park adds its own tree permit for larger trees, which matters when an addition sits near one.",
  },
  {
    question: "How much does a general contractor cost?",
    answer:
      "Paying your general contractor between a tenth and a fifth of total project cost is standard, with complex custom jobs reaching 25% to 30%. In Silver Spring that fee pays for sequencing trades around older-home surprises, handling county and historic approvals and keeping the job on its timeline.",
  },
  {
    question: "What is the difference between a contractor and a general contractor?",
    answer:
      "Hire a roofer or drywaller and you have a single-trade contractor. A general contractor delivers the whole project: it plans and schedules every trade and secures the main permit plus any historic or utility sign-offs. For an addition or a second bath in an older house, that coordination is most of the work.",
  },
  {
    question: "What is the best way to find a general contractor?",
    answer:
      "Start with the four checks in the list above. For a 1920s to 1950s house, also ask how they handle plaster, old wiring and lead-safe work practices. Specific answers usually mean real experience.",
  },
];

export default function SilverSpringServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="Silver Spring, MD"
      badgeLabel="Service Area · Silver Spring, MD"
      title="General Contractor & Home Remodeling in"
      titleAccent="Silver Spring, MD"
      intro={
        <>
          DMV General Contracting Group is a <strong>licensed general contractor in Silver Spring, MD</strong>, finding more room
          inside and on top of the area&apos;s bungalows, Cape Cods and colonials. Most of our Silver Spring work is extra
          bedrooms, bigger kitchens, second baths and finished lower levels, and no job is too small. Many of these houses are 70
          to 100 years old, so we plan around plaster, aging wiring and tight lots from the first visit.
        </>
      }
      credentials={[
        "MHIC #156178",
        "DC DLCP #410526000209",
        "4.9 out of 5 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-silver-spring-md-woodside-bungalow.webp"
      heroImageAlt="Finished remodel of a Woodside bungalow in Silver Spring, MD by a licensed general contractor"
      glance={[
        { label: "License", value: "MHIC #156178" },
        { label: "Permits", value: "County DPS, WSSC Water, HAWP" },
        { label: "Office", value: "North Bethesda, via the Beltway" },
        { label: "Warranty", value: "1 year on workmanship" },
      ]}
      glanceLink={{ label: "See Silver Spring Pricing", href: "#costs" }}
      reviewText="Silver Spring homeowners rate our work 4.9 on Google."
    >
      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in Silver Spring, MD"
        citySlug={CITY}
        showCardEyebrow={false}
        align="center"
        text={
          <>
            Seven core services cover nearly every request we get as a <strong>home remodeling contractor in Silver Spring</strong>,
            each shaped around older, smaller houses:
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
          { slug: "kitchen-remodeling", title: "Kitchen Remodeling", desc: "We open up narrow galley kitchens in bungalows and colonials and rebuild them with better storage." },
          { slug: "bathroom-remodeling", title: "Bathroom Remodeling", desc: "We add a second bath upstairs in a Cape Cod or redo a tiny original one." },
          { slug: "basement-remodeling", title: "Basement Remodeling", desc: "We waterproof, insulate and finish low, damp basements into family rooms or guest suites." },
          { slug: "adu", title: "ADU Construction", desc: "We build separate units in a basement or backyard for family or a tenant." },
          { slug: "home-additions", title: "Home Additions", desc: "We add rear rooms, second stories and dormers that give small houses the bedrooms they lack." },
          { slug: "whole-home-renovation", title: "Whole-Home Renovation", desc: "We plan new systems and a new layout together for homes that need both at once." },
          { slug: "design-build", title: "Design-Build", desc: "We run drawings, county filings and the build on one track with design-build in Silver Spring." },
        ]}
      />

      <SupportingServices
        eyebrow="More Services"
        title="Single Trades in Silver Spring"
        text="Need just one trade? These are available alone or bundled with a remodel. Pairing them with a bigger project means one crew, one permit set and one finish date."
        groups={supportingGroups}
      />

      <AreaTable
        id="silver-spring-homes"
        eyebrow="Silver Spring Homes"
        title="Silver Spring Homes and the Remodels They Need"
        text="Silver Spring's older neighborhoods were largely built between the 1920s and the 1950s, with bungalows, Cape Cods and brick colonials, plus townhouses closer to downtown. This table shows how we usually add space or update each type:"
        columns={["Home type", "Typical project"]}
        rows={homeRows}
      >
        <AreaNoteCard title="Older Houses Bring Predictable Surprises">
          Plaster walls take longer to open and patch than drywall, knob-and-tube wiring has to come out before walls close, and
          any home built before 1978 may contain lead paint, which falls under the EPA&apos;s lead-safe renovation rule when paint
          is disturbed. We price for these conditions up front instead of discovering them halfway through.
        </AreaNoteCard>
      </AreaTable>

      <AreaCards
        id="neighborhoods"
        columns={5}
        eyebrow="Neighborhoods"
        title="Silver Spring Neighborhoods We Serve"
        text="We take on projects across Silver Spring and next door in Takoma Park, including these five areas:"
        items={neighborhoods}
        banner={{
          text: "Neighbors on any other Silver Spring street are welcome to ask for an estimate too.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="Who Issues Building Permits in Silver Spring?"
        text={
          <>
            <strong>
              Montgomery County DPS issues building permits in Silver Spring, because Silver Spring is unincorporated and has no
              city hall.
            </strong>{" "}
            Plumbing goes through WSSC Water. The county&apos;s{" "}
            <a
              href="https://www.montgomerycountymd.gov/DPS/Resources/Files/RCI/Permits%20Required%20No%20Permits%20Required_2024.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              2024 permit list
            </a>{" "}
            sorts common jobs like this:
          </>
        }
        columns={["Work", "Permit?", "Issued by"]}
        rows={permitRows.map((r) => [
          r.work,
          <PermitStatus key="s" required={r.required} label={r.required ? "Yes" : "No"} />,
          r.issuedBy,
        ])}
      >
        <AreaNoteCard title="Takoma Park Adds Two Layers">
          Homes in its historic district need a Historic Area Work Permit before exterior changes such as additions, porches or new
          windows, and the City of Takoma Park runs its own tree permit program for trees 24 inches or more around the trunk. We
          check both before design is final, so an addition is not redrawn later.
        </AreaNoteCard>
      </AreaTable>

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in Silver Spring?"
        text={
          <>
            <strong>A mid-range kitchen in Silver Spring typically costs $35,000 to $75,000</strong>, and other projects follow our
            2026 Maryland ranges:
          </>
        }
        columns={["Project", "Typical cost"]}
        rows={costRows.map(([p, c]) => [p, <Amount key="a">{c}</Amount>])}
        note="In a 1920s to 1950s house, set aside part of the budget for rewiring, replacing old pipes and lead-safe work practices, since those costs show up once walls are opened."
      />

      <InHomeConsultation
        headingId="silver-spring-estimate-title"
        title="Show us where the house feels too small."
        text="Book a free estimate, and we will show you where the extra space can come from, with a fixed, itemized price."
        ctaLabel="Book a Free Estimate"
      />

      <FiveSteps
        title="Our Process and Timeline"
        text="Every Silver Spring project follows the same five stages:"
        steps={[
          { number: "01", title: "Consultation", side: "left", text: "We visit, measure, look at the wiring and plumbing and discuss what you need the space to do." },
          { number: "02", title: "Design", side: "right", text: "Drawings arrive with a fixed price that lists each line item, including allowances for what old walls might hide." },
          { number: "03", title: "Permits", side: "left", text: "We submit to DPS and WSSC Water, and add a Historic Area Work Permit when the house is in a historic district." },
          { number: "04", title: "Build", side: "right", text: "Carpentry and the mechanical trades are sequenced by your project lead, who is your daily contact." },
          { number: "05", title: "Final inspection", side: "left", text: "Once the county inspector signs the card, we tour each finished room with you, and a year of workmanship coverage starts." },
        ]}
        durations={[
          { value: "Same five stages", text: "A one-bathroom job and a second-story addition go through exactly the same five stages." },
          { value: "1 year", text: "Workmanship coverage starts once the county inspector signs off and we tour the finished rooms with you." },
        ]}
        showContact={false}
      />

      <AreaCards
        id="why-choose"
        icon="check"
        columns={3}
        eyebrow="Why Choose Us"
        title="Why Silver Spring Homeowners Hire Us"
        text="Older houses reward a contractor who has seen their quirks before, and three things set our Silver Spring work apart:"
        items={reasons}
        note="Those strengths come with 35 years of residential work and a 1-year workmanship warranty."
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects in Silver Spring"
        text="Additions, kitchens and full bathroom makeovers of the kind Silver Spring houses call for are shown with before and after photos on our remodeling projects page."
        slugs={[
          "townhouse-renovation-silver-spring",
          "robert-b-porch-addition-over-garage",
          "gabriella-w-kitchen-bath-renaissance",
          "ronnie-r-kitchen-revival-plumbing-crisis",
          "michelle-r-dual-bathroom-transformation",
          "teresa-f-modern-bathroom-transformation",
          "dave-bathroom-reimagined",
          "jennifer-a-bathroom-built-comfort",
          "kevin-w-convenient-half-bath",
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
        ]}
      />

      <ClientReviews id="home-reviews" title="What Silver Spring Homeowners Say" />

      <AreaTable
        id="contractor-vs-gc"
        eyebrow="General Contractor Value"
        title="What's the Difference Between a Contractor and a General Contractor?"
        text="The short answer is scope: a contractor handles a single trade, and a general contractor is hired to deliver the whole project, coordinating all the trades it requires. How that plays out:"
        columns={["Area", "Contractor", "General contractor"]}
        rows={contractorRows.map(([area, c, gc]) => [area, c, <Amount key="g">{gc}</Amount>])}
      />

      <AreaCards
        id="contractor-checks"
        icon="list"
        eyebrow="Before You Sign"
        title="Four Checks Before Choosing a Contractor"
        text="Before choosing anyone for a Silver Spring house, confirm these four things:"
        items={checks}
        note="A contractor who meets all four is one you can hold accountable."
      />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Nearby Areas We Serve"
        text="Our crews regularly cross from Silver Spring into these three neighboring areas:"
        areas={[
          {
            eyebrow: "Up Georgia Avenue",
            name: "Wheaton",
            linkLabel: "General contractor in Wheaton",
            href: "/service-area/wheaton-md",
            text: "Up Georgia Avenue, we update ramblers, Cape Cods and split-levels on a set budget.",
          },
          {
            eyebrow: "Across Eastern Avenue",
            name: "Washington, DC",
            linkLabel: "General contractor in Washington, DC",
            href: "/service-area/washington-dc",
            text: "Across Eastern Avenue, we work under District DOB permits and our DC DLCP license.",
          },
          {
            eyebrow: "Countywide",
            name: "Montgomery County",
            linkLabel: "General contractor in Montgomery County",
            href: "/service-area/montgomery-county-md",
            text: "From Silver Spring north to Gaithersburg, the same DPS rules apply across our service area.",
          },
        ]}
        noteText="The same team and warranty cross every one of those lines with us."
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Hire a Licensed General Contractor in Silver Spring, MD",
          text: (
            <>
              If your older home needs more room, a <strong>licensed general contractor in Silver Spring, MD</strong> who knows
              these houses can find it without surprises. Request a free estimate and we will show you where the space can come
              from.
            </>
          ),
          intro: (
            <>
              Fill in our contact form for a <Link href="/contact-us">free estimate</Link>, or phone{" "}
              <a href="tel:+12407301292">(240) 730-1292</a>, weekends included.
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
