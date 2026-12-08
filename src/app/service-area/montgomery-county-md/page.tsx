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
import BethesdaContractorValue from "@/components/ServiceArea/BethesdaContractorValue";
import BethesdaNearbyAreas from "@/components/ServiceArea/BethesdaNearbyAreas";
import BethesdaOfficeLocation from "@/components/ServiceArea/BethesdaOfficeLocation";
import HomesMatrix from "@/components/ServiceArea/HomesMatrix";
import { Amount, AreaCards, AreaNoteCard, AreaTable, type AreaCard } from "@/components/ServiceArea/AreaGuideSections";
import ServiceAreaPage from "@/components/ServiceArea/ServiceAreaPage";
import PageSchema from "@/components/Schema/PageSchema";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/data/home/homePageMedia";
import { withOgImage } from "@/data/seo/ogImages";

const PATH = "/service-area/montgomery-county-md";

const baseMetadata: Metadata = {
  title: "General Contractor in Montgomery County, MD | Remodeling",
  description:
    "Licensed residential general contractor in Montgomery County, MD: remodeling in Bethesda, Rockville, Potomac, Silver Spring and nearby. Free estimate.",
  alternates: {
    canonical: PATH,
  },
};

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(PATH, baseMetadata).then((metadata) => withOgImage(metadata, PATH));
}

const communities: AreaCard[] = [
  { name: "Bethesda", tag: "Colonials & Capes", href: "/service-area/bethesda-md", linkLabel: "General contractor in Bethesda", text: "We mostly open up kitchens and add rear rooms to prewar colonials and Cape Cods." },
  { name: "North Bethesda", tag: "Our home base", href: "/service-area/north-bethesda-md", linkLabel: "General contractor in North Bethesda", text: "Our home base, where we work on split-levels, townhomes and Pike District condos." },
  { name: "Rockville", tag: "City permits", href: "/service-area/rockville-md", linkLabel: "General contractor in Rockville", text: "Work ranges from Twinbrook ramblers to King Farm and Fallsgrove townhomes, under city or county permits." },
  { name: "Potomac", tag: "Large lots", href: "/service-area/potomac-md", linkLabel: "General contractor in Potomac", text: "Large lots and custom homes make additions and whole-house updates the main jobs." },
  { name: "Chevy Chase", tag: "Early 1900s", href: "/service-area/chevy-chase-md", linkLabel: "General contractor in Chevy Chase", text: "Early-1900s houses mean town permits and, in places, historic review." },
  { name: "Gaithersburg", tag: "City permits", href: "/service-area/gaithersburg-md", linkLabel: "General contractor in Gaithersburg", text: "We file with the city for Kentlands townhomes and the subdivisions around them." },
  { name: "Silver Spring", tag: "Post-war homes", href: "/service-area/silver-spring-md", linkLabel: "General contractor in Silver Spring", text: "Post-war Cape Cods and ramblers keep us busy with basements and additions." },
  { name: "Wheaton", tag: "Brick ramblers", href: "/service-area/wheaton-md", linkLabel: "General contractor in Wheaton", text: "Small brick ramblers and Cape Cods are the usual starting point." },
  { name: "Kensington", tag: "Historic district", text: "Victorian and early-1900s homes in the historic district need extra review before exterior changes." },
  { name: "Garrett Park", tag: "Historic town", text: "This small town is also a historic district, so exterior work needs both town and historic approval." },
  { name: "Cabin John", tag: "Tight lots", text: "Older cottages and tight lots near the Potomac River call for careful planning around setbacks." },
];

const permitRows = [
  { where: "Most of the county, including Bethesda, North Bethesda, Potomac, Silver Spring, Wheaton and Cabin John", building: "Montgomery County DPS", plumbing: "WSSC Water", extra: "County zoning review" },
  { where: "City of Rockville", building: "Rockville Inspection Services Division", plumbing: "City of Rockville", extra: "City zoning review" },
  { where: "City of Gaithersburg", building: "City of Gaithersburg", plumbing: "WSSC Water", extra: "City zoning review" },
  { where: "Historic districts such as Kensington, Garrett Park and parts of Chevy Chase", building: "Montgomery County DPS", plumbing: "WSSC Water", extra: "Historic Area Work Permit for exterior changes" },
  { where: "Incorporated towns such as the Chevy Chase towns, Kensington and Garrett Park", building: "Montgomery County DPS", plumbing: "WSSC Water", extra: "A town permit as well" },
];

const costRows = [
  { project: "Kitchen remodel", range: "$35,000–$75,000 mid-range" },
  { project: "Bathroom remodel", range: "$25,000–$45,000" },
  { project: "Basement finishing", range: "$30–$85 per sq ft" },
  { project: "ADU", range: "$150,000–$300,000 new" },
  { project: "Home addition", range: "$200–$400 per sq ft" },
  { project: "Whole-home renovation", range: "$100–$250 per sq ft" },
];

const reasons: AreaCard[] = [
  { name: "An Office Inside the County", tag: "North Bethesda", text: "Our North Bethesda office puts most county addresses within a short drive, so site visits and inspections are easy to arrange." },
  { name: "Every Permit Office Handled", tag: "DPS, cities, towns", text: "We file with the county, both cities, the incorporated towns and the Historic Preservation Commission, so you never have to work out which one applies." },
  { name: "Trades on Our Own Payroll", tag: "In-house", text: "Architecture, engineering, electrical, plumbing and HVAC are all in-house, which keeps each project on one schedule." },
  { name: "Licensed and Warranted", tag: "MHIC & DLCP", text: <>We hold <strong>MHIC #156178</strong> in Maryland and <strong>DLCP #410526000209</strong> in DC, and every job carries a <strong>1-year workmanship warranty</strong>.</> },
];

const faqs = [
  {
    question: "Which cities do you serve in Montgomery County?",
    answer:
      "Eleven: Rockville, Gaithersburg, Bethesda, North Bethesda, Potomac, Chevy Chase, Kensington, Garrett Park, Cabin John, Wheaton and Silver Spring.",
  },
  {
    question: "Do Rockville and Gaithersburg issue their own permits?",
    answer:
      "Yes. Both cities issue building permits for homes inside their city limits, while Montgomery County DPS covers the rest of the county.",
  },
  {
    question: "Do you handle historic area work permits?",
    answer:
      "Yes. For homes in a designated historic district, we prepare the drawings and apply for the Historic Area Work Permit before exterior work begins.",
  },
  {
    question: "Do you offer a warranty?",
    answer: "Yes, 12 months on all of our workmanship, starting at completion.",
  },
  {
    question: "Will you take on a small job?",
    answer: "Yes. There is no minimum, so a single repair is as welcome as a full renovation.",
  },
];

export default function MontgomeryCountyServiceAreaPage() {
  return (
    <ServiceAreaPage
      areaName="Montgomery County, MD"
      badgeLabel="Service Area · Montgomery County, MD"
      title="Licensed Montgomery County General Contractor:"
      titleAccent="One Team From Permit to Final Inspection"
      intro={
        <>
          Homeowners across the county hire DMV General Contracting Group as their licensed{" "}
          <strong>residential general contractor in Montgomery County, MD</strong>, and our office sits inside the county at
          11810 Grand Park Ave, Suite 500, North Bethesda. We plan, permit and build home remodels in 11 county communities,
          from Bethesda and Potomac to Silver Spring and Gaithersburg, and every finished project is backed by a 1-year
          warranty. Our work is houses, townhomes and condos rather than commercial buildings, and our team brings 35 years of
          experience to it.
        </>
      }
      credentials={[
        "MHIC #156178",
        "Office in North Bethesda",
        "4.9 on Google",
        "1-year workmanship warranty",
      ]}
      heroImage="/images/general-contractor-montgomery-county-md-brick-colonial.webp"
      heroImageAlt="Home addition built by a general contractor in Montgomery County, MD"
      glance={[
        { label: "Maryland license", value: "MHIC #156178" },
        { label: "Communities served", value: "11 across the county" },
        { label: "Permit offices we file with", value: "DPS, Rockville, Gaithersburg" },
        { label: "Warranty", value: "1 year on workmanship" },
      ]}
      glanceLink={{ label: "Get a Free Estimate", href: "/contact-us" }}
      reviewText="Montgomery County homeowners rate our work 4.9 on Google."
    >
      <AreaCards
        id="communities"
        eyebrow="Area We Serve"
        title="Communities We Serve in Montgomery County"
        text="We work in 11 Montgomery County communities, and each one has its own mix of houses and typical projects:"
        items={communities}
        banner={{
          text: "Rockville and Gaithersburg run their own permit offices, so their community pages explain those rules in detail. Mention your address when you call and we confirm coverage.",
          ctaLabel: "Confirm My Address",
        }}
      />

      <HomeServices
        eyebrow="Services"
        title="Home Remodeling Services in Montgomery County"
        showCardEyebrow={false}
        align="center"
        text={
          <>
            Our <strong>home remodeling in Montgomery County, MD</strong> centers on seven core services, each covered in depth on
            its Maryland service page. For smaller trades such as roofing, decks, flooring and junk removal, see{" "}
            <Link href="/services">all of our services</Link>.
          </>
        }
        serviceOrder={[
          "kitchen-remodeling",
          "bathroom-remodeling",
          "basement-remodeling",
          "adu",
          "whole-home-renovation",
          "home-additions",
          "design-build",
        ]}
        serviceOverrides={[
          {
            slug: "kitchen-remodeling",
            title: "Kitchen Remodeling",
            href: "/service/kitchen-remodeling",
            desc: "We handle kitchen remodeling for every budget, from new counters in the same layout to walls removed and plumbing moved.",
          },
          {
            slug: "bathroom-remodeling",
            title: "Bathroom Remodeling",
            href: "/service/bathroom-remodeling",
            desc: "We take on bathroom remodeling for powder rooms, hall baths and primary suites, with waterproofing done to code.",
          },
          {
            slug: "basement-remodeling",
            title: "Basement Remodeling",
            href: "/service/basement-remodeling",
            desc: "We carry out basement remodeling that adds dry, legal living space, including bedrooms with egress windows.",
          },
          {
            slug: "adu",
            title: "ADU Construction",
            href: "/service/adu",
            desc: "We build second homes on county lots, and our ADU builder page covers the zoning limits that apply here.",
          },
          {
            slug: "whole-home-renovation",
            title: "Whole-Home Renovation",
            href: "/service/whole-home-renovation",
            desc: "We take full properties through whole-home renovation when nearly every room and system is due at once.",
          },
          {
            slug: "home-additions",
            title: "Home Additions",
            href: "/service/home-additions",
            desc: "We design home additions, from bump-outs to full second stories, that fit within county setbacks.",
          },
          {
            slug: "design-build",
            title: "Design-Build",
            href: "/service/design-build",
            desc: "We offer design-build remodeling, so one contract covers the drawings, the permits and the construction.",
          },
        ]}
      />

      <AreaTable
        id="permits"
        tone="permits"
        eyebrow="Permits"
        title="Who Issues Building Permits in Montgomery County?"
        text={
          <>
            <strong>It depends on the address: Montgomery County&apos;s Department of Permitting Services (DPS) issues building permits across most of the county, but the cities of Rockville and Gaithersburg run their own permit offices.</strong> Plumbing and gas work usually involves a second agency. The breakdown:
          </>
        }
        columns={["Where the home is", "Building permit", "Plumbing and gas", "Extra review"]}
        rows={permitRows.map((r) => [r.where, r.building, r.plumbing, <Amount key="x">{r.extra}</Amount>])}
        note="Under the county's 2024 permit list, additions, decks, interior alterations, electrical work and enlarged window or door openings need a permit, while new cabinets, floor coverings, painting, siding and roof covering usually do not. We confirm the right office for your address at the first visit."
      >
        <AreaNoteCard title="Do General Contractors Need a License in Maryland?">
          Yes. Home improvement work in Maryland requires a license from the Maryland Home Improvement Commission (MHIC), which is part of the{" "}
          <a href="https://www.labor.maryland.gov/license/mhic/" target="_blank" rel="noopener noreferrer">
            Maryland Department of Labor
          </a>
          . As a licensed contractor in Montgomery County, MD, we hold <strong>MHIC #156178</strong>, and you can confirm it, or any other contractor&apos;s license, on the department&apos;s online license search before you sign anything.
        </AreaNoteCard>
      </AreaTable>

      <HomesMatrix
        eyebrow="County Homes"
        title="Montgomery County Homes and the Remodels They Need"
        intro="Montgomery County's housing runs from Victorians and early-1900s houses in Kensington and Chevy Chase to 1980s and 1990s custom homes in Potomac, and each era brings its own kind of project:"
        columns={["Home type", "Where it's common", "Typical project"]}
        rows={[
          { type: "Victorians and early-1900s homes", find: "Kensington, Garrett Park, Chevy Chase", project: "Kitchens and baths within historic rules, plus systems updates" },
          { type: "1930s–1960s colonials and Cape Cods", find: "Bethesda, Chevy Chase", project: "Opened kitchens, rear additions and primary suites" },
          { type: "Post-war ramblers and Cape Cods", find: "Wheaton, Silver Spring", project: "Basements, additions and dormers" },
          { type: "1950s–1970s split-levels", find: "North Bethesda, Rockville", project: "Reworked floor plans, mechanical upgrades and kitchens" },
          { type: "1980s–1990s custom homes", find: "Potomac", project: "Whole-home updates and high-end kitchens and baths" },
          { type: "Townhomes and condos", find: "Pike District, King Farm, Kentlands, downtown Silver Spring", project: "Kitchens, baths and interiors under HOA or board rules" },
        ]}
        whyTitle="Priced for Each Era"
        whyText="We price each job with the quirks of its era in mind, from plaster and old wiring in prewar houses to builder-grade framing in newer ones."
      />

      <AreaTable
        id="costs"
        tone="costs"
        eyebrow="Cost and Pricing"
        title="What Does a Remodel Cost in Montgomery County?"
        text={
          <strong>
            Most Montgomery County remodels fall within the same 2026 ranges we use across Maryland, with Bethesda, Chevy Chase and Potomac projects often landing toward the top:
          </strong>
        }
        columns={["Project", "Typical range"]}
        rows={costRows.map((r) => [r.project, <Amount key="x">{r.range}</Amount>])}
        note="Tiers within each range are explained on the matching service page; the estimate you receive is specific to your address."
      />

      <InHomeConsultation
        headingId="montgomery-site-visit-title"
        title="Turn the county ranges into an exact price."
        text="After a site visit, you get a written estimate specific to your address, with each part of the job priced."
        ctaLabel="Book a Free Estimate"
      />

      <FiveSteps
        title="Our Process, Timeline and Warranty"
        text="Projects anywhere in the county follow five steps:"
        steps={[
          { number: "01", title: "Consultation", side: "left", text: "A walkthrough of the house to hear what you want, measure the spaces and agree on a budget range." },
          { number: "02", title: "Design", side: "right", text: "Plans, selections and a fixed, itemized price from our in-house designers and engineers." },
          { number: "03", title: "Permits", side: "left", text: "Applications filed with DPS, Rockville or Gaithersburg, plus WSSC Water, a town or the Historic Preservation Commission where needed." },
          { number: "04", title: "Construction", side: "right", text: "Our crews and licensed trades build to the approved drawings under one project lead." },
          { number: "05", title: "Inspection and walkthrough", side: "left", text: "County or city sign-off, a joint review of the finished work, then 12 months of warranty coverage." },
        ]}
        durations={[
          { value: "No minimum", text: "There is no minimum project size, and the timeline depends mostly on scope and on which office reviews the permit." },
          { value: "1 year", text: "Your workmanship warranty starts after the final sign-off and joint walkthrough." },
        ]}
        showContact={false}
      />

      <AreaCards
        id="why-choose"
        icon="check"
        eyebrow="Why Choose Us"
        title="Why Montgomery County Homeowners Choose Us"
        text="Four reasons come up most often:"
        items={reasons}
        note="No matter which corner of the county you live in, one firm stays answerable for the result."
      />

      <AreaProjectsGrid
        badgeLabel="Case Studies & Projects"
        title="Projects Across Montgomery County"
        text="Within the county, a recent example is a Bethesda condominium we renovated from end to end. Browse the remodeling projects gallery for more county and DC work."
        slugs={[
          "bethesda-condo-full-renovation",
          "robert-b-porch-addition-over-garage",
          "michelle-r-dual-bathroom-transformation",
          "teresa-f-modern-bathroom-transformation",
          "gabriella-w-kitchen-bath-renaissance",
          "julia-mike-complete-kitchen-living-renovation-new-hvac",
          "colin-nicole-merging-two-units",
          "dave-bathroom-reimagined",
          "jennifer-a-bathroom-built-comfort",
          "kevin-w-convenient-half-bath",
          "ronnie-r-kitchen-revival-plumbing-crisis",
        ]}
      />

      <ClientReviews id="home-reviews" title="What Montgomery County Homeowners Say" />

      <BethesdaContractorValue />

      <BethesdaNearbyAreas
        eyebrow="Area We Serve"
        title="Also Serving DC and Laurel"
        text="Beyond Montgomery County, we work in two more areas:"
        areas={[
          {
            eyebrow: "Washington, DC",
            name: "DC",
            linkLabel: "General contractor in DC",
            href: "/service-area/washington-dc",
            text: "Rowhouses, condos and historic homes are the core of our work in the District.",
          },
          {
            eyebrow: "Prince George's County",
            name: "Laurel",
            linkLabel: "General contractor in Laurel",
            href: "/service-area/laurel-md",
            text: "Our services cover the city and the communities around it.",
          },
        ]}
        noteText="Wherever the job is, you deal with the same people and the same warranty."
      />

      <BethesdaOfficeLocation
        sectionId="montgomery-location"
        title="Our Office in Montgomery County"
        workNoun="county remodels"
        mapTitle="DMV General Contracting Group LLC | General Contractor in Montgomery County, MD"
        text={
          <>
            Our office sits inside{" "}
            <a target="_blank" rel="noopener noreferrer" href="https://en.wikipedia.org/wiki/Montgomery_County,_Maryland">
              Montgomery County
            </a>{" "}
            in North Bethesda, so most county addresses are a short drive away. Visit us, or use the map to plan the trip.
          </>
        }
        napTitle="Our Montgomery County office"
      />

      <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

      <Estimate
        content={{
          title: "Hire a Licensed General Contractor in Montgomery County",
          text: (
            <>
              A <strong>licensed general contractor based in Montgomery County, MD</strong> can handle every permit office the
              county has, from DPS to the city and town halls. From our North Bethesda office, that is the work we do for
              homeowners across all 11 communities.
            </>
          ),
          intro: (
            <>
              To book a <Link href="/contact-us">free estimate</Link>, fill in the form on our website or phone{" "}
              <a href="tel:+12407301292">(240) 730-1292</a> any morning, afternoon or weekend.
            </>
          ),
          contact: (
            <>
              <a href={GOOGLE_BUSINESS_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                DMV General Contracting Group LLC, 11810 Grand Park Ave, Suite 500, North Bethesda, MD 20852
              </a>
              . Phone <a href="tel:+12407301292">(240) 730-1292</a>. Email{" "}
              <a href="mailto:support@dmv-gc.com">support@dmv-gc.com</a>.
            </>
          ),
        }}
      />

      <PageSchema path={PATH} />
    </ServiceAreaPage>
  );
}
