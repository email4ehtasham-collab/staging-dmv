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

const PATH = "/service-area/chevy-chase-md";
const CITY = "chevy-chase-md";

const baseMetadata: Metadata = {
  title: "General Contractor in Chevy Chase, MD | Home Remodeling",
  description:
    "Licensed general contractor in Chevy Chase, MD for historic colonials and Tudors. County, town and HAWP permits handled. Kitchens from $35,000.",
  alternates: {
    canonical: PATH,
  },
};

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(PATH, baseMetadata).then((metadata) => withOgImage(metadata, PATH));
}

const supportingGroups: SupportingServiceGroup[] = [
  {
    title: "Wiring, pipes and climate",
    icon: "systems",
    links: [
      { label: "Electrical work in Chevy Chase", href: `/service/electrical-services/${CITY}` },
      { label: "Plumbing service", href: "/service/plumbing-services" },
      { label: "HVAC in Chevy Chase", href: `/service/hvac/${CITY}` },
    ],
  },
  {
    title: "Interior trades",
    icon: "structure",
    links: [
      { label: "Framing in Chevy Chase", href: `/service/framing/${CITY}` },
      { label: "Drywall in Chevy Chase", href: `/service/drywall/${CITY}` },
      { label: "Flooring in Chevy Chase", href: `/service/flooring-remodeling/${CITY}` },
      { label: "Carpet in Chevy Chase", href: `/service/carpet-installation/${CITY}` },
    ],
  },
  {
    title: "Roof and walls",
    icon: "exterior",
    links: [
      { label: "Roofing in Chevy Chase", href: `/service/roofing/${CITY}` },
      { label: "Siding in Chevy Chase", href: `/service/siding-installation/${CITY}` },
    ],
  },
  {
    title: "Outdoors",
    icon: "outdoor",
    links: [
      { label: "Deck building service", href: "/service/decks" },
      { label: "Patios in Chevy Chase", href: `/service/patios/${CITY}` },
      { label: "Hardscaping in Chevy Chase", href: `/service/hardscaping/${CITY}` },
      { label: "Concrete in Chevy Chase", href: `/service/concrete/${CITY}` },
      { label: "Fencing in Chevy Chase", href: `/service/fence-installation/${CITY}` },
    ],
  },
  {
    title: "Clean-out",
    icon: "cleanout",
    links: [{ label: "Junk removal in Chevy Chase", href: `/service/junk-removal/${CITY}` }],
  },
];

const homeRows = [
  ["Colonials", "Kitchen opened to the family room, a rear wing or an upstairs suite"],
  ["Tudors", "Kitchens and baths inside a historic shell, plus basement underpinning for more headroom"],
  ["Shingle-style homes", "Porch, window and exterior restoration"],
];

const neighborhoods: AreaCard[] = [
  { name: "Chevy Chase Village", tag: "Historic district", text: "The oldest section, with large homes and a historic district that reviews exterior changes." },
  { name: "Town of Chevy Chase", tag: "Own permit rules", text: "Colonials and bungalows between Bradley Lane and East-West Highway, with its own permit rules." },
  { name: "Martin's Additions", tag: "Village permit", text: "A small village of early-1900s houses where most exterior work needs a village permit." },
  { name: "Chevy Chase View", tag: "Council approval", text: "A town of post-war and older homes near Kensington whose council must approve construction." },
];

const townRows = [
  ["Town of Chevy Chase", "Needed for additions, new construction, decks, porches, walls and fences; the town approves only after the county permit is issued"],
  ["Chevy Chase Village", "Its own permit for outside work, and a HAWP for homes in the Village historic district"],
  ["Martin's Additions", "Village permit for most exterior work; footprint changes need both village and county permits"],
  ["Chevy Chase View", "Written approval from the Town Council before construction begins"],
];

const costRows = [
  ["Kitchen remodel", "$35,000–$75,000 mid-range", "$75,000–$120,000+ for full custom"],
  ["Bathroom remodel", "$25,000–$45,000", "Upper end for primary baths with period details"],
  ["Basement finishing", "$30–$85 per sq ft", "More if underpinning is needed"],
  ["Home addition", "$200–$400 per sq ft", "Upper half to match historic materials"],
  ["Whole-home renovation", "$100–$250 per sq ft", "Higher for full historic restorations"],
];

const reasons: AreaCard[] = [
  { name: "Every Permit Layer Covered", tag: "County, town, historic", text: "We track county, town, village and historic requirements together, so no approval is missed and nothing is built out of order." },
  { name: "Respect for Original Details", tag: "Protected or matched", text: "Trim, plaster cornices, hardwood floors and leaded windows are protected or carefully matched rather than replaced by default." },
  { name: "Old-House Systems Upgraded", tag: "Licensed trades", text: "Our licensed electricians, plumbers and HVAC technicians bring century-old houses up to current code while the walls are open." },
];

const contractorRows = [
  ["Scope", "A single craft, say plastering", "Design through final inspection"],
  ["Approvals", "A trade permit at most", "County, town or village, and historic permits"],
  ["Accountability", "Limited to its own work", "The whole house and the whole schedule"],
];

const checks: AreaCard[] = [
  { name: "License", tag: "Check 1", text: "An active MHIC registration should appear when you search the state's records." },
  { name: "Insurance", tag: "Check 2", text: "A liability policy should be in force for the full project." },
  { name: "Historic-home experience", tag: "Check 3", text: "Ask to see older houses they have renovated and how they protected original features." },
  { name: "Permits in their name", tag: "Check 4", text: "The contractor, not you, should apply for the county and town permits." },
];

const MHIC_LOOKUP_URL = "https://labor.maryland.gov/license/mhic/mhicchuck.shtml";

const faqs = [
  {
    question: "Are you licensed to work in Chevy Chase, MD?",
    answer: (
      <>
        Yes. Our Maryland home improvement registration is MHIC #156178; the state&apos;s{" "}
        <a href={MHIC_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
          MHIC license lookup
        </a>{" "}
        confirms it. We also hold DC DLCP #410526000209 for homes across Western Avenue. Every Chevy Chase project is covered by
        our general liability policy, and licensed staff handle wiring, piping and heating.
      </>
    ),
  },
  {
    question: "Who issues building permits in Chevy Chase?",
    answer:
      "The building permit is a county matter through DPS, and plumbing goes to WSSC. Most Chevy Chase towns and villages add their own permit, and the Town of Chevy Chase issues its permit only after the county's. In the Chevy Chase Village historic district and similar areas, outside alterations add a HAWP to the list.",
  },
  {
    question: "How much does a general contractor cost?",
    answer:
      "Industry norms put the general contractor's share at 10% to 20% of the build, and restoration-heavy jobs can climb to 25% or 30%. In Chevy Chase that fee includes managing two or three layers of approvals and the extra care older houses need, such as protecting original trim and floors.",
  },
  {
    question: "What is the difference between a contractor and a general contractor?",
    answer:
      "A contractor brings one craft, say plastering, and pulls a trade permit at most. A general contractor owns the whole job, from design through final inspection, including county, town and historic approvals. On a regulated, century-old house, that accountability covers both the schedule and the result.",
  },
  {
    question: "What is the best way to find a general contractor?",
    answer:
      "Use the vetting list above as your baseline. Then ask which Chevy Chase town or village permits they have pulled before, and how they protected original features on a past job. Specific answers separate experienced firms from the rest.",
  },
  {
    question: "Do I need a HAWP?",
    answer:
      "You need one if your home is in a designated historic district and the work changes its exterior, such as an addition, new windows or a porch. Work inside the walls is generally exempt. We prepare the drawings and file the Historic Area Work Permit alongside the county and town applications.",
  },
];

export default function ChevyChaseServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="Chevy Chase, MD"
      badgeLabel="Service Area · Chevy Chase, MD"
      title="General Contractor & Home Remodeling in"
      titleAccent="Chevy Chase, MD"
      intro={
        <>
          For owners of century-old colonials, Tudors and shingle-style houses, DMV General Contracting Group is a{" "}
          <strong>licensed general contractor in Chevy Chase, MD</strong>. Kitchens, baths, lower levels and rear wings are
          drawn, approved and built by our own staff. We also handle the double paperwork here: a county permit plus the separate
          sign-off most local towns and villages require. A punch list gets the same care as a whole-house restoration.
        </>
      }
      credentials={[
        "MHIC #156178",
        "DC DLCP #410526000209",
        "4.9 out of 5 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-chevy-chase-md-village-colonial.webp"
      heroImageAlt="Finished remodel of a Chevy Chase Village colonial in Chevy Chase, MD by a licensed general contractor"
      glance={[
        { label: "License", value: "MHIC #156178" },
        { label: "Permits", value: "County, town and WSSC Water" },
        { label: "Historic review", value: "HAWP in designated districts" },
        { label: "Warranty", value: "1 year on workmanship" },
      ]}
      glanceLink={{ label: "See Chevy Chase Pricing", href: "#costs" }}
      reviewText="Chevy Chase homeowners rate our work 4.9 on Google."
    >
      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in Chevy Chase, MD"
        citySlug={CITY}
        showCardEyebrow={false}
        align="center"
        text={
          <>
            As a remodeling contractor in Chevy Chase, we offer seven core services for{" "}
            <strong>home remodeling in Chevy Chase, MD</strong>, each planned around older houses and town rules:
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
          { slug: "kitchen-remodeling", title: "Kitchen Remodeling", desc: "We open closed kitchens in century-old colonials and fit custom cabinetry that suits the house." },
          { slug: "bathroom-remodeling", title: "Bathroom Remodeling", desc: "We rebuild original baths with modern waterproofing while keeping period details such as tile patterns and trim." },
          { slug: "basement-remodeling", title: "Basement Remodeling", desc: "We give cramped, damp cellars more headroom, dry walls and real living space." },
          { slug: "adu", title: "ADU Construction", desc: "We build carriage houses and lower-level units on lots that allow them." },
          { slug: "home-additions", title: "Home Additions", desc: "We design rear additions and primary suites that match the original house and meet town setbacks." },
          { slug: "whole-home-renovation", title: "Whole-Home Renovation", desc: "We handle a full restoration with new systems as one coordinated job." },
          { slug: "design-build", title: "Design-Build", desc: "We take care of architecture, county and town permits and construction as one team." },
        ]}
      />

      <SupportingServices
        eyebrow="More Services"
        title="Individual Trades for Old Houses"
        text="Old houses often need individual trades, too, and we offer them one at a time. Bundling trades lets one set of town and county approvals cover the whole scope."
        groups={supportingGroups}
      />

      <AreaTable
        id="chevy-chase-homes"
        eyebrow="Chevy Chase Homes"
        title="Chevy Chase Homes and the Remodels They Need"
        text="Chevy Chase was largely built in the early 1900s as a streetcar suburb of colonials, Tudors and shingle-style homes on tree-lined streets. This table shows the work each style usually needs:"
        columns={["Home type", "Typical project"]}
        rows={homeRows}
      >
        <AreaNoteCard title="Known Challenges in Older Houses">
          Houses this old come with known challenges: plaster walls, outdated wiring and paint that may contain lead. Homes built
          before 1978 fall under the EPA&apos;s lead-safe renovation rule when painted surfaces are disturbed, so we plan
          containment and cleanup into the schedule.
        </AreaNoteCard>
      </AreaTable>

      <AreaCards
        id="neighborhoods"
        eyebrow="Neighborhoods"
        title="Chevy Chase Neighborhoods We Serve"
        text="Chevy Chase is a patchwork of small municipalities, and we work in these four, each of which is incorporated:"
        items={neighborhoods}
        banner={{
          text: "Unincorporated parts of Chevy Chase are part of our service area as well. Name your town or village when you call.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="Who Issues Building Permits in Chevy Chase?"
        text={
          <>
            <strong>Chevy Chase building permits start at Montgomery County DPS, with WSSC Water reviewing plumbing.</strong> In
            most of Chevy Chase that is only half the story, because the local town or village issues a permit of its own. The
            second layer works like this:
          </>
        }
        columns={["Town or village", "Own permit?", "Notes"]}
        rows={townRows.map(([town, notes]) => [town, <PermitStatus key="s" required />, notes])}
      >
        <AreaNoteCard title="The Order Matters">
          The Town of Chevy Chase, for example, issues its permit only after any required county permit, per the{" "}
          <a href="https://townofchevychase.org/DocumentCenter/View/203" target="_blank" rel="noopener noreferrer">
            town&apos;s permit guide
          </a>
          . So we file with the county first, add the HAWP in historic districts, and file the town or village application last.
          That avoids redrawing plans for a stricter local setback after the county has approved them.
        </AreaNoteCard>
      </AreaTable>

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in Chevy Chase?"
        text={
          <>
            <strong>
              Chevy Chase remodels typically land at the upper end of our Maryland ranges because of the age, size and finish
              level of the homes.
            </strong>{" "}
            This table compares the two:
          </>
        }
        columns={["Project", "Typical range", "Common in Chevy Chase"]}
        rows={costRows.map(([p, md, cc]) => [p, md, <Amount key="a">{cc}</Amount>])}
        note="Town permits and historic review mostly add time rather than cost, but they should be built into the schedule from the beginning."
      />

      <InHomeConsultation
        headingId="chevy-chase-estimate-title"
        title="See the construction and the approvals ahead."
        text="Request a free estimate and name your town or village. You get a fixed, itemized price and a plan for every permit layer your house needs."
        ctaLabel="Request a Free Estimate"
      />

      <FiveSteps
        title="Our Process and Timeline"
        text="Here is how a Chevy Chase job moves from idea to handover:"
        steps={[
          { number: "01", title: "Consultation", side: "left", text: "We visit, identify your town or village and check whether the house is in a historic district." },
          { number: "02", title: "Design", side: "right", text: "Drawings, finish choices and a fixed, itemized price are completed before any filing." },
          { number: "03", title: "Permits", side: "left", text: "We obtain the county permit, any Historic Area Work Permit and the town or village approval in the order each requires." },
          { number: "04", title: "Build", side: "right", text: "Your project lead runs the site, protects original features and coordinates our licensed trades." },
          { number: "05", title: "Final inspection", side: "left", text: "After the county closes the permit, we check trim, finishes and systems with you, and our year of workmanship coverage begins." },
        ]}
        durations={[
          { value: "County first", text: "County, historic and town approvals are filed in the order each requires, so plans are not redrawn." },
          { value: "No minimum", text: "Even a one-bathroom project gets this full sequence, because we have no size minimum." },
        ]}
        showContact={false}
      />

      <AreaCards
        id="why-choose"
        icon="check"
        columns={3}
        eyebrow="Why Choose Us"
        title="What Sets Our Chevy Chase Work Apart"
        text="In a place with this many rules and this much history, three things make a difference:"
        items={reasons}
        note="Thirty-five years of building experience and a 1-year workmanship warranty stand behind each of these points."
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects in Chevy Chase"
        text="See how we have handled period homes similar to those in Chevy Chase, room by room, on our remodeling projects page."
        slugs={[
          "robert-b-porch-addition-over-garage",
          "primary-bathroom-powder-room-renovation-glover-park",
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
          "gabriella-w-kitchen-bath-renaissance",
          "michelle-r-dual-bathroom-transformation",
          "teresa-f-modern-bathroom-transformation",
          "dave-bathroom-reimagined",
          "ronnie-r-kitchen-revival-plumbing-crisis",
          "bethesda-condo-full-renovation",
          "kevin-w-convenient-half-bath",
        ]}
      />

      <ClientReviews id="home-reviews" title="What Chevy Chase Homeowners Say" />

      <AreaTable
        id="contractor-vs-gc"
        eyebrow="General Contractor Value"
        title="What's the Difference Between a Contractor and a General Contractor?"
        text="The difference is scope and responsibility: a contractor brings one skill, and a general contractor owns the whole job, including every approval. In a Chevy Chase context:"
        columns={["Factor", "Contractor", "General contractor"]}
        rows={contractorRows.map(([f, c, gc]) => [f, c, <Amount key="g">{gc}</Amount>])}
      />

      <AreaCards
        id="contractor-checks"
        icon="list"
        eyebrow="Before You Sign"
        title="How to Vet a Builder for an Older House"
        text="On a house this old and this regulated, vet any builder on these points:"
        items={checks}
        note="These checks quickly separate experienced firms from the rest."
      />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Nearby Areas We Serve"
        text="Chevy Chase sits between three other areas where we regularly work:"
        areas={[
          {
            eyebrow: "Just to the north",
            name: "Bethesda",
            linkLabel: "General contractor in Bethesda",
            href: "/service-area/bethesda-md",
            text: "Just over the line to the north, our work ranges from downtown condos to older single-family homes.",
          },
          {
            eyebrow: "Across Western Avenue",
            name: "Washington, DC",
            linkLabel: "General contractor in Washington, DC",
            href: "/service-area/washington-dc",
            text: "Cross Western Avenue and the rules change completely, with DOB permits and DC licensing.",
          },
          {
            eyebrow: "Countywide",
            name: "Montgomery County",
            linkLabel: "General contractor in Montgomery County",
            href: "/service-area/montgomery-county-md",
            text: "North of the Chevy Chase towns, our county work reaches as far as Gaithersburg.",
          },
        ]}
        noteText="Rules shift at every border, and we track each set for you."
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Hire a Licensed General Contractor in Chevy Chase, MD",
          text: (
            <>
              Historic homes and town permits call for a <strong>licensed general contractor in Chevy Chase, MD</strong> who has
              handled both before. Start with a free estimate and get a clear picture of both the construction and the approvals
              ahead.
            </>
          ),
          intro: (
            <>
              Ask for a <Link href="/contact-us">free estimate</Link> online, or call the office on{" "}
              <a href="tel:+12407301292">(240) 730-1292</a> whenever suits you.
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
