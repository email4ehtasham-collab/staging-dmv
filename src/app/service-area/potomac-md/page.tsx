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

const PATH = "/service-area/potomac-md";
const CITY = "potomac-md";

const baseMetadata: Metadata = {
  title: "General Contractor in Potomac, MD | Home Remodeling",
  description:
    "Potomac, MD general contractor for luxury kitchens, primary suites, additions and estate renovations. Well and septic reviews handled. Kitchens from $35,000.",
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
      { label: "Electrical work in Potomac", href: `/service/electrical-services/${CITY}` },
      { label: "Plumbing work in Potomac", href: `/service/plumbing-services/${CITY}` },
      { label: "HVAC in Potomac", href: `/service/hvac/${CITY}` },
    ],
  },
  {
    title: "Interiors",
    icon: "structure",
    links: [
      { label: "Framing in Potomac", href: `/service/framing/${CITY}` },
      { label: "Drywall in Potomac", href: `/service/drywall/${CITY}` },
      { label: "Flooring in Potomac", href: `/service/flooring-remodeling/${CITY}` },
      { label: "Carpet in Potomac", href: `/service/carpet-installation/${CITY}` },
    ],
  },
  {
    title: "Envelope",
    icon: "exterior",
    links: [
      { label: "Roofing in Potomac", href: `/service/roofing/${CITY}` },
      { label: "Siding in Potomac", href: `/service/siding-installation/${CITY}` },
    ],
  },
  {
    title: "Grounds",
    icon: "outdoor",
    links: [
      { label: "Decks in Potomac", href: `/service/decks/${CITY}` },
      { label: "Patios in Potomac", href: `/service/patios/${CITY}` },
      { label: "Hardscaping in Potomac", href: `/service/hardscaping/${CITY}` },
      { label: "Concrete in Potomac", href: `/service/concrete/${CITY}` },
      { label: "Fencing in Potomac", href: `/service/fence-installation/${CITY}` },
    ],
  },
  {
    title: "Cleanup",
    icon: "cleanout",
    links: [{ label: "Junk removal in Potomac", href: `/service/junk-removal/${CITY}` }],
  },
];

const homeRows = [
  ["1970s to 1990s colonials", "Kitchen and primary-suite updates, plus opening closed rooms into one family space"],
  ["Custom and estate homes", "Whole-home updates with luxury finishes, new systems and reworked floor plans"],
  ["Houses on large lots", "Additions, garage suites, guest houses and outdoor living areas"],
];

const neighborhoods: AreaCard[] = [
  { name: "Potomac Village", tag: "River & Falls Road", text: "Homes around the River Road and Falls Road crossroads, from older colonials to newer custom builds." },
  { name: "Avenel", tag: "Golf-course homes", text: "Golf-course homes, many from the late 1980s and 1990s, now due for kitchens, baths and finished lower levels." },
  { name: "Bradley Farms", tag: "Wooded lots", text: "Large wooded lots leave room for additions, pools and outdoor kitchens." },
  { name: "North Potomac", tag: "Toward Travilah", text: "Newer subdivisions toward Travilah, with family homes ready for basement and kitchen upgrades." },
];

const permitRows: { work: string; required: boolean; issuedBy: string }[] = [
  { work: "Additions, garages and accessory buildings", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Interior alterations and new decks", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Electrical work and heating replacement", required: true, issuedBy: "Montgomery County DPS" },
  { work: "Plumbing and gas lines", required: true, issuedBy: "WSSC Water" },
  { work: "Cabinet swaps, new floor coverings, paint or new siding", required: false, issuedBy: "Not required" },
  { work: "Roof covering replacement and patios", required: false, issuedBy: "Not required" },
];

const costRows = [
  ["Kitchen remodel", "$35,000–$75,000", "$75,000–$120,000 for full custom, more with pro appliances or an expanded footprint"],
  ["Bathroom remodel", "$25,000–$45,000", "$50,000–$80,000+ for a primary bath with stone and frameless glass"],
  ["Basement finishing", "$30–$85 per sq ft", "$85–$110+ per sq ft with a bar, theater or wine storage"],
  ["Home addition", "$200–$400 per sq ft", "The upper half, especially in brick or stone"],
  ["ADU or guest house", "$150,000–$300,000", "$300,000+ for a detached guest house"],
  ["Whole-home renovation", "$100–$250 per sq ft", "The upper end, or beyond it, for gut renovations with luxury finishes"],
];

const reasons: AreaCard[] = [
  { name: "Details Settled Before Demolition", tag: "Approved in writing", text: "Finishes, appliance specs and structural plans are approved in writing before the first wall comes down, which avoids costly rework later." },
  { name: "In-House Design and Engineering", tag: "Fewer handoffs", text: "Plans, structural calculations and the mechanical trades all stay inside our company, which means fewer handoffs on a complicated house." },
  { name: "Well and Septic Know-How", tag: "County review", text: "We know what the county needs to see from a septic property and build that review into the schedule from day one." },
];

const contractorRows = [
  ["Typical job", "Replacing a water heater or tiling a floor", "A kitchen, addition or full-house renovation"],
  ["Responsibility", "Its own trade only", "Schedule, budget, quality and safety for the whole job"],
  ["Paperwork", "A trade permit where required", "Pulls the main building permit and lines up every trade permit"],
  ["Your role", "Coordinating several companies yourself", "Dealing with one company from start to finish"],
];

const MHIC_LOOKUP_URL = "https://labor.maryland.gov/license/mhic/mhicchuck.shtml";

const checks: AreaCard[] = [
  { name: "License", tag: "Check 1", text: "Search the Maryland Home Improvement Commission records for the company name and make sure the license has not lapsed." },
  { name: "Insurance", tag: "Check 2", text: "Request proof of liability coverage and workers' comp, and check the policy dates." },
  { name: "References", tag: "Check 3", text: "Ask for homeowners whose projects matched yours in budget and scope, and phone them." },
  { name: "Written estimate", tag: "Check 4", text: "Insist on an itemized scope and payment schedule rather than a single lump-sum figure." },
];

const faqs = [
  {
    question: "Are you licensed to work in Potomac, MD?",
    answer: (
      <>
        Yes. Our Maryland Home Improvement Commission license, #156178, applies to every Potomac address, and you can confirm it
        on the state&apos;s{" "}
        <a href={MHIC_LOOKUP_URL} target="_blank" rel="noopener noreferrer">
          MHIC license lookup
        </a>
        . General liability coverage applies on every Potomac property, and our electricians, plumbers and HVAC technicians
        hold trade licenses, which matters on large houses with complex systems.
      </>
    ),
  },
  {
    question: "Who issues building permits in Potomac?",
    answer:
      "Montgomery County DPS issues them, because Potomac has no municipal government. WSSC Water issues plumbing and gas permits where the house is on public water. On well and septic properties, DPS also reviews septic capacity before approving added habitable space. HOAs such as Avenel review exterior changes separately.",
  },
  {
    question: "How much does a general contractor cost?",
    answer:
      "Expect a fee of roughly a tenth to a fifth of construction cost, and toward 25% or 30% on complex custom builds. On a Potomac house, much of that fee goes into sequencing specialty trades and tracking long-lead orders like imported stone and custom windows, so the site never sits idle.",
  },
  {
    question: "What is the difference between a contractor and a general contractor?",
    answer:
      "A contractor usually handles one trade, such as replacing a water heater or tiling a floor. A general contractor owns the whole job, from the primary permit and calendar to the budget and the specialists on site. On an estate-scale renovation, that single point of responsibility saves weeks of coordination.",
  },
  {
    question: "What is the best way to find a general contractor?",
    answer:
      "Use the four checks above as a baseline. On a Potomac project, also ask to tour a finished house of similar size, ask who manages long-lead orders, and ask how the contractor handles septic or HOA review. Those answers separate a luxury builder from a general remodeler.",
  },
  {
    question: "Do you work on homes with well and septic?",
    answer:
      "Yes. We check the county's septic records early, plan the addition around the drain field and reserve area, and handle the percolation testing DPS can require. If records are missing, we build the extra review time into the schedule before design is final.",
  },
];

export default function PotomacServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="Potomac, MD"
      badgeLabel="Service Area · Potomac, MD"
      title="General Contractor & Home Remodeling in"
      titleAccent="Potomac, MD"
      intro={
        <>
          DMV General Contracting Group is a <strong>licensed general contractor in Potomac, MD</strong>, building luxury remodels
          for the large-lot colonials and custom homes that define the area. Architects, engineers and builders on our own staff
          take each project from first sketch through county approval to the final coat of paint. On a high-end project, the
          costly mistakes are the ones that get torn out, so we settle the details on paper before anything is ordered.
        </>
      }
      credentials={[
        "MHIC #156178",
        "DC DLCP #410526000209",
        "4.9 out of 5 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-potomac-md-village-estate-home.webp"
      heroImageAlt="Finished remodel of a Potomac Village estate home in Potomac, MD by a licensed general contractor"
      glance={[
        { label: "License", value: "MHIC #156178" },
        { label: "Permits", value: "County DPS and WSSC Water" },
        { label: "Office", value: "North Bethesda, a short drive east" },
        { label: "Warranty", value: "1 year on workmanship" },
      ]}
      glanceLink={{ label: "See Potomac Pricing", href: "#costs" }}
      reviewText="Potomac homeowners rate our work 4.9 on Google."
    >
      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in Potomac, MD"
        citySlug={CITY}
        showCardEyebrow={false}
        align="center"
        text={
          <>
            Seven core services make up our <strong>home remodeling in Potomac, MD</strong>:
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
          { slug: "kitchen-remodeling", title: "Kitchen Remodeling", desc: "We plan chef-grade kitchens with custom cabinetry, stone surfaces and professional appliances." },
          { slug: "bathroom-remodeling", title: "Bathroom Remodeling", desc: "We build spa-style primary baths with steam showers, heated floors and freestanding tubs." },
          { slug: "basement-remodeling", title: "Basement Remodeling", desc: "We turn walkout lower levels into wine rooms, gyms, theaters and guest quarters." },
          { slug: "adu", title: "Guest Houses and In-Law Suites", desc: "We build separate units on generous lots, which our page on ADUs in Potomac covers in detail." },
          { slug: "home-additions", title: "Home Additions", desc: "We add primary wings, sunrooms and garage suites that match the original brick or stone." },
          { slug: "whole-home-renovation", title: "Whole-Home Renovation", desc: "We take a 1980s custom home that needs everything at once and handle layout, systems and finishes together." },
          { slug: "design-build", title: "Design-Build", desc: "We put architect, engineer, permit runner and builder in a single agreement." },
        ]}
      />

      <SupportingServices
        eyebrow="More Services"
        title="Supporting Trades in Potomac"
        text="Supporting trades can be booked by themselves or folded into a larger remodel. Grouping several trades under one permit set saves inspection visits and keeps the house livable for less time."
        groups={supportingGroups}
      />

      <AreaTable
        id="potomac-homes"
        eyebrow="Potomac Homes"
        title="Potomac Homes and the Remodels They Need"
        text="Much of Potomac was built out between the 1970s and the 1990s as large colonials and architect-designed custom homes, many on lots of an acre or more. Each type points to different work:"
        columns={["Home type", "Typical project"]}
        rows={homeRows}
      >
        <AreaNoteCard title="Well and Septic Properties">
          Some Potomac properties rely on a private well and septic system rather than public water and sewer. That changes how we
          plan plumbing, and it adds a county septic review whenever an addition or new bedroom adds habitable space.
        </AreaNoteCard>
      </AreaTable>

      <AreaCards
        id="neighborhoods"
        eyebrow="Neighborhoods"
        title="Potomac Neighborhoods We Serve"
        text="Our Potomac work is spread across these four areas:"
        items={neighborhoods}
        banner={{
          text: "Homes on any other Potomac road get the same attention; these four are simply where our trucks park most often.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="Who Issues Building Permits in Potomac?"
        text={
          <>
            <strong>
              Because Potomac is unincorporated, building permits come straight from Montgomery County DPS, while WSSC Water
              handles plumbing permits.
            </strong>{" "}
            There is no town government in between. Based on the county&apos;s{" "}
            <a
              href="https://www.montgomerycountymd.gov/DPS/Resources/Files/RCI/Permits%20Required%20No%20Permits%20Required_2024.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              2024 permit list
            </a>
            , common projects break down this way:
          </>
        }
        columns={["Work", "Permit needed?", "Issued by"]}
        rows={permitRows.map((r) => [
          r.work,
          <PermitStatus key="s" required={r.required} label={r.required ? "Yes" : "No"} />,
          r.issuedBy,
        ])}
      >
        <AreaNoteCard title="Septic Review Before Adding Space">
          On a well and septic property, DPS checks septic capacity before approving more habitable space. An addition under 25% of
          the habitable floor area is usually approvable when the county has the septic records on file. New bedrooms or larger
          additions can require percolation tests and proof of a reserve area. We pull those records before design, following
          the{" "}
          <a
            href="https://www.montgomerycountymd.gov/DPS/Resources/Files/Land_Development/GuidelineForWellAndSepticBuildingPermitAdditionsImprovements.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            DPS well and septic guideline
          </a>
          .
        </AreaNoteCard>
      </AreaTable>

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in Potomac?"
        text={
          <>
            <strong>
              Potomac projects usually land at the top of our Maryland price ranges, because the houses are larger and the
              finishes more ambitious.
            </strong>{" "}
            This table compares the regional range with where Potomac work typically falls:
          </>
        }
        columns={["Project", "Maryland range", "Where Potomac projects tend to land"]}
        rows={costRows.map(([p, md, potomac]) => [p, md, <Amount key="a">{potomac}</Amount>])}
        note="Septic upgrades, long utility runs across a big lot and custom millwork are the costs most often missing from early Potomac budgets, so our estimates list them separately."
      />

      <InHomeConsultation
        headingId="potomac-estimate-title"
        title="Get a price that covers the house and the grounds."
        text="The first visit covers the grounds as well as the rooms you want changed, so septic, utility runs and site work are priced from the start."
        ctaLabel="Request a Free Estimate"
      />

      <FiveSteps
        title="Our Process and Timeline"
        text="From first visit to warranty, here is how we run a Potomac project:"
        steps={[
          { number: "01", title: "Site visit", side: "left", text: "We tour the house and grounds, check for well and septic, and hear your goals and budget." },
          { number: "02", title: "Design", side: "right", text: "Drawings, structural details and a finish schedule are prepared in-house and priced line by line." },
          { number: "03", title: "Approvals", side: "left", text: "DPS and WSSC Water applications go in together, along with septic review or HOA approval in communities such as Avenel." },
          { number: "04", title: "Build", side: "right", text: "Your project lead is on site daily, confirms deliveries weeks ahead and sends a written progress note each week." },
          { number: "05", title: "Completion", side: "left", text: "County final approval leads to a joint punch-list review, and your workmanship is then covered for twelve months." },
        ]}
        durations={[
          { value: "No minimum", text: "Since we set no minimum project size, a single bathroom gets the same care as a new wing." },
          { value: "1 year", text: "Your workmanship is covered for twelve months after the joint punch-list review." },
        ]}
        showContact={false}
      />

      <AreaCards
        id="why-choose"
        icon="check"
        columns={3}
        eyebrow="Why Choose Us"
        title="Why Potomac Homeowners Choose Us"
        text="Luxury work leaves little room for error, and three strengths keep our Potomac projects on course:"
        items={reasons}
        note="Three and a half decades of homebuilding support that approach, along with a year of coverage on our labor."
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects in Potomac"
        text="Our high-end work, including a luxury primary bath with a matching powder room and a kitchen and living area rebuilt around new HVAC, is shown with before and after photos on our remodeling projects page."
        slugs={[
          "primary-bathroom-powder-room-renovation-glover-park",
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
          "gabriella-w-kitchen-bath-renaissance",
          "robert-b-porch-addition-over-garage",
          "michelle-r-dual-bathroom-transformation",
          "teresa-f-modern-bathroom-transformation",
          "bethesda-condo-full-renovation",
          "colin-nicole-merging-two-units",
          "dave-bathroom-reimagined",
          "ronnie-r-kitchen-revival-plumbing-crisis",
        ]}
      />

      <ClientReviews id="home-reviews" title="What Potomac Homeowners Say" />

      <AreaTable
        id="contractor-vs-gc"
        eyebrow="General Contractor Value"
        title="What's the Difference Between a Contractor and a General Contractor?"
        text="Think of a contractor as one specialist and a general contractor as the firm that hires, schedules and supervises all of them under one contract. Side by side:"
        columns={["Point", "Contractor", "General contractor"]}
        rows={contractorRows.map(([point, c, gc]) => [point, c, <Amount key="g">{gc}</Amount>])}
      />

      <AreaCards
        id="contractor-checks"
        icon="list"
        eyebrow="Before You Sign"
        title="Four Checks Before Signing With Any Contractor"
        text="Before signing with either type, work through four checks:"
        items={checks}
        note="A contractor who welcomes these questions is usually one who will be easy to work with."
      />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Nearby Areas We Serve"
        text="Three neighboring areas also see a lot of our work:"
        areas={[
          {
            eyebrow: "Countywide",
            name: "Montgomery County",
            linkLabel: "General contractor in Montgomery County",
            href: "/service-area/montgomery-county-md",
            text: "Potomac is one of 11 county communities we cover under DPS, city and town permits.",
          },
          {
            eyebrow: "East on River Road",
            name: "Bethesda",
            linkLabel: "General contractor in Bethesda",
            href: "/service-area/bethesda-md",
            text: "Follow River Road east and you reach older colonials and downtown condos.",
          },
          {
            eyebrow: "Up Falls Road",
            name: "Rockville",
            linkLabel: "General contractor in Rockville",
            href: "/service-area/rockville-md",
            text: "Up Falls Road, some homes file with the city while others stay with DPS.",
          },
        ]}
        noteText="Wherever the house sits, our crews and paperwork travel with it."
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Hire a Licensed General Contractor in Potomac, MD",
          text: (
            <>
              Choosing a <strong>licensed general contractor in Potomac, MD</strong> who plans luxury remodels in full and handles
              the permits from start to finish is the surest way to get the job right the first time. Ask us for a free estimate
              and see how we would approach your home.
            </>
          ),
          intro: (
            <>
              Fill in the <Link href="/contact-us">free estimate</Link> form, or phone{" "}
              <a href="tel:+12407301292">(240) 730-1292</a> on a weekday or weekend.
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
