import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Badge from "@/components/Common/Badge";
import Button from "@/components/Common/Button";
import Container from "@/components/Common/Container";
import NavitemActive from "@/components/Common/NavitemActive";
import SectionHeading from "@/components/Common/SectionHeading";
import ClientReviews from "@/components/Home/ClientReviews/ClientReviews";
import Estimate from "@/components/Home/Estimate/Estimate";
import HomeFaq from "@/components/Home/HomeFaq/HomeFaq";
import InHomeConsultation from "@/components/Home/InHomeConsultation/InHomeConsultation";
import RecentProjects from "@/components/Home/RecentProjects/RecentProjects";
import type { ProjectCardData } from "@/components/Home/RecentProjects/ProjectCard";
import { GOOGLE_BUSINESS_PROFILE_URL } from "@/data/home/homePageMedia";
import styles from "./style.module.scss";

type Faq = {
    question: string;
    answer: string;
};

type CardItem = {
    title: string;
    text: string;
};

const includedItems = [
    {
        number: "01",
        title: "Gut Renovation",
        text: "We strip every interior surface to the framing and rebuild with new insulation, drywall, floors and trim. It is the cleanest fix for an older house hiding outdated wiring, plumbing or damage.",
    },
    {
        number: "02",
        title: "Layout Changes and Wall Removal",
        text: "We open closed floor plans, move doorways and reshape rooms. Our engineers size every beam before a load-bearing wall comes out.",
    },
    {
        number: "03",
        title: "Kitchen and Bathrooms",
        text: "We rebuild the kitchen and every bathroom inside the overall plan, so cabinets, tile and fixtures read as one design.",
    },
    {
        number: "04",
        title: "Systems Replacement",
        text: "We replace electrical service and wiring, supply and drain lines, and heating and cooling while the walls are open. Doing it later through finished surfaces costs far more.",
    },
    {
        number: "05",
        title: "Condo and Townhouse Renovations",
        text: "We renovate condos and townhouses within building rules on work hours, deliveries, noise and shared walls. We also prepare the drawings a condo board asks for before approval.",
    },
    {
        number: "06",
        title: "Merging Two Units",
        text: "We combine two condos or two halves of a house into one home. That means new openings in shared walls, a single kitchen and reworked plumbing, wiring and HVAC.",
    },
];

const costTiers = [
    {
        tier: "Cosmetic update",
        price: "$60–$100",
        text: "Paint, flooring, lighting, fixtures and hardware with the layout and most systems left as they are",
    },
    {
        tier: "Full renovation",
        price: "$100–$250",
        text: "New kitchen and baths, updated electrical, plumbing and HVAC, new floors and finishes throughout",
    },
    {
        tier: "Gut or luxury renovation",
        price: "$250–$700",
        text: "Down to the studs with layout changes and premium finishes",
    },
];

const costFaqs: Faq[] = [
    {
        question: "Is $100,000 Enough to Renovate a House?",
        answer: "Yes for a cosmetic update, and no for a full renovation with new systems. At $60 to $100 per square foot, $100,000 covers paint, floors, lighting, fixtures and hardware across about 1,000 to 1,650 square feet.",
    },
    {
        question: "Is $300,000 Enough to Renovate a House?",
        answer: "Yes, for a full renovation of about 1,200 to 3,000 square feet at $100 to $250 per square foot. It does not cover a luxury gut renovation with layout changes on a large house.",
    },
    {
        question: "How Much Does It Cost to Renovate a 2,000 sq ft House?",
        answer: "About $200,000 to $500,000 for a full renovation, or $120,000 to $200,000 for a cosmetic update. Structural changes or premium finishes push it higher.",
    },
    {
        question: "What Is the 30% Rule in Remodeling?",
        answer: "It is a rule of thumb that a renovation budget should stay under about 30% of the home's value. It guards against spending more than the market repays. In high-value neighborhoods, or a house you will keep for decades, a larger budget can still make sense.",
    },
];

const timelineRows = [
    {
        location: "Montgomery County (DPS)",
        design: "2–3 months",
        permit: "Weeks for a full-house permit; 1–2 days under Residential Fast Track for small qualifying alterations",
        construction: "4–9 months",
    },
    {
        location: "City of Rockville",
        design: "2–3 months",
        permit: "28 calendar days per review for residential alterations and additions",
        construction: "4–9 months",
    },
    {
        location: "DC (DOB)",
        design: "2–3 months",
        permit: "About 1–2 months for many renovations, longer with zoning or historic review",
        construction: "4–9 months",
    },
];

const comparisonRows = [
    {
        label: "Cost",
        renovate: "Lower when the shell and foundation are reused",
        rebuild: "Higher, with demolition and a new foundation",
    },
    {
        label: "Timeline",
        renovate: "Months",
        rebuild: "Often more than a year, including design and permits",
    },
    {
        label: "Zoning",
        renovate: "An existing house that predates current setbacks can often keep its footprint",
        rebuild: "A new house must meet today's setbacks, height and lot coverage limits",
    },
    {
        label: "What you keep",
        renovate: "The character, framing and footprint of the original",
        rebuild: "Nothing but the lot",
    },
];

const olderHomeIssues = [
    {
        title: "Lead Paint",
        text: "Under the RRP rule, paid work disturbing 6 square feet or more of interior paint, or 20 square feet outside, needs certified renovators. Lead-safe practices include dust containment and a cleaning check before you move back in.",
    },
    {
        title: "Outdated Wiring",
        text: "Knob-and-tube wiring, ungrounded outlets and undersized panels are common in prewar and mid-century houses. Our electrical services replace the panel and wiring and pull the permits.",
    },
    {
        title: "Old Plumbing",
        text: "Galvanized supply lines corrode from the inside, and cast iron drains crack with age. Our plumbing services replace them during the renovation and file the WSSC Water or DC permit.",
    },
    {
        title: "Structure and Settling",
        text: "Sagging floors, cracked plaster and out-of-level doors can point to undersized joists or foundation movement. Our engineers evaluate them before the design is final.",
    },
];

const livingOptions = [
    {
        title: "Phasing",
        text: "We renovate one floor or wing at a time behind dust barriers.",
    },
    {
        title: "Temporary housing",
        text: "A nearby short-term rental lets the crew work the whole house at once and shortens the schedule.",
    },
    {
        title: "Storage",
        text: "Furniture goes to a storage unit or a room outside the work zone.",
    },
];

const processSteps = [
    {
        number: "01",
        title: "House assessment",
        text: "We inspect the structure, systems and finishes and give you a written condition summary.",
    },
    {
        number: "02",
        title: "Priorities and budget",
        text: "Together we rank what matters most and match the scope to a budget range.",
    },
    {
        number: "03",
        title: "Room-by-room design",
        text: "You receive floor plans, selections and a fixed, line-item price for the whole house.",
    },
    {
        number: "04",
        title: "Permits",
        text: "Drawings go to the office with jurisdiction, and we answer review comments until approval.",
    },
    {
        number: "05",
        title: "Phased construction",
        text: "Each phase has a set start and finish, and you get a written progress report each week.",
    },
    {
        number: "06",
        title: "Handover",
        text: "Final inspection triggers a room-by-room walkthrough and starts your 1-year workmanship warranty.",
    },
];

const whyItems = [
    {
        title: "One Schedule for Every Trade",
        text: "A single calendar governs framing, electrical, plumbing, mechanical and finish work, so crews never wait on each other.",
    },
    {
        title: "Design, Engineering and Permits In-House",
        text: "The people who draw the plan also size the beams and file the permits, which removes the hand-offs where large projects stall.",
    },
    {
        title: "Experience With Condos and Townhouses",
        text: "We have renovated full condos, merged two units into one and rebuilt townhouse first floors.",
    },
    {
        title: "Licensed in Two Jurisdictions",
        text: "MHIC license #156178 covers Maryland work and DLCP license #410526000209 covers DC, backed by 35 years of residential building.",
    },
];

const projectCards: ProjectCardData[] = [
    {
        title: "Bethesda, MD: Full Condo Renovation",
        location: "Bethesda, MD",
        text: "Every room of this Bethesda condo was renovated in a single project.",
        href: "/project/bethesda-condo-full-renovation",
        image: "/images/whole-home-remodeling-maryland-gut.webp",
        imageAlt: "Interior gutted to the studs during a full home renovation in a split-level, Montgomery County, MD",
    },
    {
        title: "DC: Townhome Kitchen and First-Floor Renovation",
        location: "Washington, DC",
        text: "The main level of this District townhome got a new kitchen and fully updated living areas.",
        href: "/project/dc-townhome-kitchen-first-floor-renovation",
        image: "/images/design-build-maryland-brick-colonial.webp",
        imageAlt: "Townhome kitchen and first-floor renovation in Washington, DC",
    },
    {
        title: "Kitchen and Living Spaces Plus a New HVAC System",
        location: "Washington, DC",
        text: "We remodeled a home's kitchen and living spaces and installed new heating and cooling in the same job.",
        href: "/project/julia-mike-complete-kitchen-living-renovation-new-hvac",
        image: "/images/projects-galary/julia-mike/1.webp",
        imageAlt: "Kitchen and living renovation with a new HVAC system",
    },
    {
        title: "Condo Unit Combination",
        location: "Washington, DC",
        text: "We merged two condominium units into one larger home, reworking walls, layout and systems.",
        href: "/project/colin-nicole-merging-two-units",
        image: "/images/projects-galary/chaplain-st-nw/1.webp",
        imageAlt: "Two condo units combined into one home in Washington, DC",
    },
];

const relatedWorkItems: { title: string; text: ReactNode }[] = [
    {
        title: "More room",
        text: (
            <>
                When the problem is space rather than condition,{" "}
                <Link href="/service/home-additions">home additions</Link> build out or up.
            </>
        ),
    },
    {
        title: "Design included",
        text: (
            <>
                <Link href="/service/design-build">Design-build remodeling</Link> suits a single kitchen or primary
                suite that needs drawings and permits.
            </>
        ),
    },
    {
        title: "Floors or walls only",
        text: (
            <>
                <Link href="/service/flooring-remodeling">Flooring remodeling</Link> and{" "}
                <Link href="/service/drywall">drywall installation</Link> refresh a house without a full renovation.
            </>
        ),
    },
    {
        title: "A cleared-out house",
        text: (
            <>
                Our <Link href="/service/junk-removal">junk removal service</Link> empties attics, basements and
                garages before any project.
            </>
        ),
    },
];

const serviceAreas = [
    "Whole-home renovation in DC",
    "Whole-home renovation in Bethesda",
    "Whole-home renovation in North Bethesda",
    "Whole-home renovation in Rockville",
    "Whole-home renovation in Kensington",
    "Whole-home renovation in Potomac",
    "Whole-home renovation in Wheaton",
    "Whole-home renovation in Silver Spring",
    "Whole-home renovation in Gaithersburg",
    "Whole-home renovation in Garrett Park",
    "Whole-home renovation in Chevy Chase",
    "Whole-home renovation in Cabin John",
    "Whole-home renovation in Laurel",
    "Condo renovation in DC",
];

const faqs: Faq[] = [
    {
        question: "How much does a whole-home renovation cost?",
        answer: "Most cost $100 to $250 per square foot in Maryland and DC, or about $120,000 to $400,000. A cosmetic update runs $60 to $100 per square foot. Gut renovations with layout changes and premium finishes reach $250 per square foot or more. Your fixed, line-item price arrives before construction.",
    },
    {
        question: "Can you renovate in phases?",
        answer: "Yes. We renovate one floor or group of rooms at a time, so you can stay in the house or spread the cost. Phasing adds time, because each stage needs its own setup and inspections. We compare a phased and a single-pass schedule during design.",
    },
    {
        question: "Do you handle condo board approvals?",
        answer: "Yes. We prepare the drawings and schedules a condo board or management company typically requests. Crews then follow the building's quiet hours, freight elevator slots and delivery windows. Shared plumbing stacks and party walls are mapped before demolition.",
    },
    {
        question: "Who manages the project day to day?",
        answer: "A dedicated project lead schedules the trades, checks the work and answers your calls until handover. Weekly written reports keep you current on progress. The same lead walks the house with you at the final inspection.",
    },
    {
        question: "Do older homes need lead-safe work?",
        answer: "Yes, for houses built before 1978. The EPA RRP rule requires certified renovators and lead-safe practices when paid work disturbs 6 square feet of interior paint or 20 square feet outside. A lead test before demolition shows whether the rule applies to your house.",
    },
];

const SERVICE_AREA_MAP_EMBED_URL =
    "https://www.google.com/maps/d/u/0/embed?mid=18yZmZjXwVotzSHlIUaeEYMgoXUZnUI0&ehbc=2E312F&noprof=1";

function ArrowIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
                d="M4 10h12M11 5l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function ClockIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
            <path
                d="M12 7v5l3 2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function Stars() {
    return (
        <span className={styles.stars} aria-label="5 out of 5 stars">
            ★★★★★
        </span>
    );
}

function NumberedCards({ items, className }: { items: CardItem[]; className?: string }) {
    return (
        <div className={`${styles.relatedWorkGrid}${className ? ` ${className}` : ""}`}>
            {items.map((item, index) => (
                <article className={styles.relatedWorkCard} key={item.title}>
                    <span className={styles.relatedWorkNumber}>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                </article>
            ))}
        </div>
    );
}

export default function WholeHomeRenovation() {
    return (
        <main className={`page-wrapper ${styles.page}`}>
            <NavitemActive nav="service" />

            <section className={styles.hero}>
                <Container>
                    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
                        <Link href="/">Home</Link>
                        <span aria-hidden="true">/</span>
                        <Link href="/services">Services</Link>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">Whole-Home Renovation</span>
                    </nav>

                    <div className={styles.heroGrid}>
                        <div className={styles.heroContent}>
                            <Badge className="nostars">Whole-Home Renovation · Maryland &amp; DC</Badge>

                            <h1 className={styles.heroTitle}>
                                Whole-Home Renovation in <span>Maryland &amp; DC</span>
                            </h1>

                            <p className={styles.heroText}>
                                DMV General Contracting Group handles <strong>whole-home renovation in Maryland and DC</strong> for
                                owners who want most or all of a house redone at once. One team designs the layout,
                                files the permits and rebuilds the kitchen, baths, finishes and systems on one
                                schedule. <strong>Expect $100 to $250 per square foot for most of these projects.</strong>
                            </p>

                            <div className={styles.heroActions}>
                                <Button href="#estimate" icon={<ArrowIcon />}>
                                    Plan a Free Walkthrough
                                </Button>
                                <Button href="tel:+12407301292" variant="secondary">
                                    +1 240-730-1292
                                </Button>
                            </div>

                            <div className={styles.trustRow}>
                                <span className={styles.trustItem}>
                                    <strong>MHIC #156178</strong>
                                </span>
                                <span className={styles.trustDivider} aria-hidden="true">·</span>
                                <span className={styles.trustItem}>
                                    <strong>DC DLCP #410526000209</strong>
                                </span>
                                <span className={styles.trustDivider} aria-hidden="true">·</span>
                                <span className={styles.trustItem}>
                                    <strong>4.9 out of 5</strong> on Google
                                </span>
                                <span className={styles.trustDivider} aria-hidden="true">·</span>
                                <span className={styles.trustItem}>
                                    <strong>1-year</strong> workmanship warranty
                                </span>
                            </div>
                        </div>

                        <div className={styles.heroMedia}>
                            <div className={styles.heroImageWrap}>
                                <Image
                                    src="/images/whole-home-renovation-maryland-brick-colonial.webp"
                                    alt="Open-plan main floor after a whole-home renovation of a brick colonial in Montgomery County, MD"
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 699px"
                                    className={styles.image}
                                />
                                <div className={styles.mediaOverlay} />
                                <div className={styles.heroFeatured}>
                                    <Badge variant="accent" className="nostars">
                                        Featured project
                                    </Badge>
                                    <p className={styles.heroFeaturedTitle}>
                                        Bethesda, MD: Full Condo Renovation
                                    </p>
                                    <p className={styles.heroFeaturedMeta}>
                                        Every room of this Bethesda condo was renovated in a single project.
                                    </p>
                                </div>
                            </div>

                            <aside className={styles.heroReview} aria-label="Google review rating">
                                <div className={styles.heroReviewTop}>
                                    <strong>4.9</strong>
                                    <Stars />
                                </div>
                                <p className={styles.heroReviewText}>4.9 out of 5 on Google</p>
                                <span className={styles.heroReviewMeta}>1-year workmanship warranty</span>
                            </aside>
                        </div>
                    </div>

                    <div className={styles.heroGlance}>
                        <div className={styles.glanceItem}>
                            <span>Typical cost</span>
                            <strong>$100–$250 / sq ft</strong>
                        </div>
                        <div className={styles.glanceItem}>
                            <span>Timeline</span>
                            <strong>8–15 months</strong>
                        </div>
                        <div className={styles.glanceItem}>
                            <span>Permits</span>
                            <strong>Every application</strong>
                        </div>
                        <div className={styles.glanceItem}>
                            <span>Workmanship warranty</span>
                            <strong>1 year</strong>
                        </div>
                        <Link href="#pricing" className={styles.glanceLink}>
                            See Whole-Home Pricing
                            <ArrowIcon />
                        </Link>
                    </div>
                    <p className={styles.heroGlanceNote}>
                        Plan your whole-home renovation during a no-cost walkthrough of the house; our number is{" "}
                        <a href="tel:+12407301292">(240) 730-1292</a>.
                    </p>
                </Container>
            </section>

            <section className={styles.section} aria-labelledby="what-is-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="what-is-title"
                            align="center"
                            eyebrow={<Badge>Overview</Badge>}
                            title="What Is a Whole-Home Renovation?"
                        />
                    </div>
                    <div className={styles.overviewProse}>
                        <p>
                            A whole-home renovation updates most or all of a house under one design and one
                            construction schedule. It usually covers the layout, kitchen, bathrooms, finishes and
                            building systems. A single-room remodel changes one space and leaves the rest alone.
                            Planned together, walls open once, pipes and wiring are replaced in one pass and finishes
                            match room to room. A single agreement with a licensed general contractor in Maryland, our
                            company, governs every trade.
                        </p>
                    </div>
                </Container>
            </section>

            <section
                className={`${styles.section} ${styles.sectionSoft}`}
                aria-labelledby="included-title"
            >
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="included-title"
                            align="center"
                            eyebrow={<Badge>Services</Badge>}
                            title={
                                <>
                                    Whole Home Remodeling in Maryland: <span>What&apos;s Included</span>
                                </>
                            }
                            text="Whole home remodeling in Maryland combines six kinds of work, and most projects use three or four:"
                        />
                    </div>

                    <div className={styles.includedGrid}>
                        <div className={styles.includedAside}>
                            <div className={styles.includedFeature}>
                                <Image
                                    src="/images/whole-home-remodeling-maryland-gut.webp"
                                    alt="Interior gutted to the studs during a full home renovation in a split-level, Montgomery County, MD"
                                    fill
                                    sizes="(max-width: 900px) 100vw, 38vw"
                                    className={styles.featureImage}
                                />
                            </div>
                            <div className={styles.remodelOptions}>
                                <article className={styles.remodelCard}>
                                    <h2 className="h3">Six kinds of work</h2>
                                    <p>Most whole-home projects use three or four.</p>
                                </article>
                                <article className={`${styles.remodelCard} ${styles.remodelCardDark}`}>
                                    <h3>One design and schedule</h3>
                                    <p>Walls open once, pipes and wiring go in together, and finishes match room to room.</p>
                                </article>
                            </div>
                        </div>

                        <div className={styles.includedCards}>
                            {includedItems.map((item) => (
                                <article className={styles.includeCard} key={item.number}>
                                    <span className={styles.number}>{item.number}</span>
                                    <h3 className={styles.cardTitle}>{item.title}</h3>
                                    <p className={styles.cardText}>{item.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            <section id="pricing" className={styles.section} aria-labelledby="cost-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="cost-title"
                            align="center"
                            eyebrow={<Badge>Cost and Pricing</Badge>}
                            title="How Much Does a Whole-Home Renovation Cost in Maryland?"
                            text={<><strong>Most whole-home renovations in Maryland cost $100 to $250 per square foot.</strong> For an average house that totals about $120,000 to $400,000. Scope matters more than size, as this Maryland tier table shows:</>}
                        />
                    </div>

                    <div className={styles.budgetBand}>
                        <span>Typical Maryland whole-home renovation</span>
                        <strong>$120,000–$400,000</strong>
                    </div>

                    <div className={styles.priceTableWrap}>
                        <table className={styles.priceTable}>
                            <caption className="visually-hidden">
                                Whole-home renovation cost by budget tier in Maryland
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">Tier</th>
                                    <th scope="col">Cost per sq ft</th>
                                    <th scope="col">What&apos;s included</th>
                                </tr>
                            </thead>
                            <tbody>
                                {costTiers.map((tier) => (
                                    <tr key={tier.tier}>
                                        <th scope="row" data-label="Tier">
                                            <span className={styles.priceTableTag}>{tier.tier}</span>
                                        </th>
                                        <td data-label="Cost per sq ft" className={styles.priceTableCost}>
                                            <strong>{tier.price}</strong>
                                        </td>
                                        <td data-label="What's included">{tier.text}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className={styles.costNote}>
                        Older houses with hidden problems, structural work or high-end selections land higher in
                        their tier. Your fixed, line-item price arrives before construction starts.
                    </p>

                    <NumberedCards items={costFaqs.map((faq) => ({ title: faq.question, text: faq.answer }))} />
                </Container>
            </section>

            <section
                className={`${styles.section} ${styles.sectionSoft}`}
                aria-labelledby="timeline-title"
            >
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="timeline-title"
                            align="center"
                            eyebrow={<Badge icon={<ClockIcon />}>Timeline</Badge>}
                            title="How Long Does a Whole-Home Renovation Take?"
                            text="Most whole-home renovations take about 8 to 15 months from the first design meeting to move-in. The permit office changes that number more than anything else. Typical durations for Maryland and DC jurisdictions:"
                        />
                    </div>

                    <div className={styles.priceTableWrap}>
                        <table className={styles.priceTable}>
                            <caption className="visually-hidden">
                                Whole-home renovation timeline by Maryland and DC jurisdiction
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">Location</th>
                                    <th scope="col">Design and selections</th>
                                    <th scope="col">Permit review</th>
                                    <th scope="col">Construction</th>
                                </tr>
                            </thead>
                            <tbody>
                                {timelineRows.map((row) => (
                                    <tr key={row.location}>
                                        <th scope="row" data-label="Location">
                                            <span className={styles.priceTableTag}>{row.location}</span>
                                        </th>
                                        <td data-label="Design and selections">{row.design}</td>
                                        <td data-label="Permit review">{row.permit}</td>
                                        <td data-label="Construction">{row.construction}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className={styles.costNote}>
                        Rockville&apos;s 28-day target comes from its published review timeframes, and the Fast Track
                        figure from Montgomery County DPS. A gut renovation of a large house or a two-unit merger can
                        run past a year.
                    </p>

                </Container>
            </section>

            <section className={styles.section} aria-labelledby="rebuild-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="rebuild-title"
                            align="center"
                            title="Should You Renovate or Rebuild?"
                            text="Renovate when the structure and foundation are sound. Consider rebuilding when most of the structure and every system would need replacing anyway. The two paths compare like this:"
                        />
                    </div>

                    <div className={styles.priceTableWrap}>
                        <table className={styles.priceTable}>
                            <caption className="visually-hidden">
                                Renovate versus rebuild comparison
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">Factor</th>
                                    <th scope="col">Renovate</th>
                                    <th scope="col">Rebuild</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonRows.map((row) => (
                                    <tr key={row.label}>
                                        <th scope="row" data-label="Factor">
                                            <span className={styles.priceTableTag}>{row.label}</span>
                                        </th>
                                        <td data-label="Renovate">{row.renovate}</td>
                                        <td data-label="Rebuild">{row.rebuild}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className={styles.costNote}>
                        We assess the structure, foundation and systems at the first visit, so the choice rests on
                        facts.
                    </p>
                </Container>
            </section>

            <section className={styles.section} aria-labelledby="older-homes-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="older-homes-title"
                            align="center"
                            title="Renovating an Older Maryland Home"
                            text="Houses built before 1978 may contain lead paint, so renovation there must follow the EPA Renovation, Repair and Painting (RRP) rule. Older Montgomery County and DC homes share four common issues:"
                        />
                    </div>

                    <NumberedCards items={olderHomeIssues} />

                    <p className={styles.costNote}>
                        Budgeting for these four from the start keeps them out of change orders.
                    </p>
                </Container>
            </section>

            <section
                className={`${styles.section} ${styles.sectionSoft}`}
                aria-labelledby="living-title"
            >
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="living-title"
                            align="center"
                            title="Can You Live in the House During the Renovation?"
                            text="Yes, when the work is phased so a kitchen and one bathroom stay in service. For a full gut renovation, moving out is usually safer and faster. Families choose among three options:"
                        />
                    </div>

                    <NumberedCards items={livingOptions} />

                    <p className={styles.costNote}>
                        We compare the cost of temporary housing with the extra months phasing adds.
                    </p>
                </Container>
            </section>

            <section id="process" className={styles.section} aria-labelledby="process-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="process-title"
                            align="center"
                            eyebrow={<Badge>Process</Badge>}
                            title="Our Whole-Home Renovation Process"
                            text="Our whole-home projects follow six steps, and each ends with something concrete in your hands:"
                        />
                    </div>

                    <div className={styles.processTimeline}>
                        {processSteps.map((step, index) => {
                            const isRight = index % 2 === 1;
                            const marker = (
                                <span className={styles.processMarker} aria-hidden="true">
                                    {step.number}
                                </span>
                            );
                            const card = (
                                <article className={styles.processCard}>
                                    <h3 className={styles.processCardTitle}>{step.title}</h3>
                                    <p className={styles.processCardText}>{step.text}</p>
                                </article>
                            );

                            return (
                                <div
                                    key={step.number}
                                    className={`${styles.processRow} ${isRight ? styles.processRowRight : ""}`}
                                >
                                    {isRight ? (
                                        <>
                                            {marker}
                                            {card}
                                        </>
                                    ) : (
                                        <>
                                            {card}
                                            {marker}
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <p className={styles.costNote}>
                        Every decision is made before construction begins, which keeps a large project on budget.
                    </p>
                </Container>
            </section>

            <section
                className={`${styles.section} ${styles.sectionSoft}`}
                aria-labelledby="why-title"
            >
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="why-title"
                            align="center"
                            eyebrow={<Badge>Why Choose Us</Badge>}
                            title="Why Owners of Older Homes Hire Us"
                            text="Four strengths matter most on a whole-house job:"
                        />
                    </div>

                    <NumberedCards items={whyItems} />

                    <p className={styles.costNote}>
                        One company in charge means one number to call for every question.
                    </p>
                </Container>
            </section>

            <RecentProjects
                projects={projectCards}
                eyebrow="Case Studies & Projects"
                title="Whole-Home Renovation Projects"
                text="These four projects show the range of whole-home work we take on:"
                ctaLabel="View the Remodeling Projects Gallery"
            />
            <ClientReviews id="home-reviews" />

            <section className={styles.section} aria-labelledby="related-work-title">
                <Container>
                    <div className={styles.relatedWorkHeader}>
                        <Badge>Related Work</Badge>
                        <h2 id="related-work-title">Planning a Smaller Project Instead?</h2>
                        <p>When only part of the house needs work, one of these four services may fit better:</p>
                    </div>

                    <div className={styles.relatedWorkGrid}>
                        {relatedWorkItems.map((item, index) => (
                            <article className={styles.relatedWorkCard} key={item.title}>
                                <span className={styles.relatedWorkNumber}>
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </article>
                        ))}
                    </div>

                    <p className={styles.relatedWorkNote}>
                        The first visit tells you which category your project falls into.
                    </p>
                </Container>
            </section>

            <section
                className={`${styles.section} ${styles.sectionSoft}`}
                aria-labelledby="areas-title"
            >
                <Container>
                    <div className={styles.areasLayout}>
                        <div className={styles.areasHeader}>
                            <Badge>Areas We Serve</Badge>
                            <h2 id="areas-title">
                                Whole-Home Renovation in Montgomery County, Laurel and DC
                            </h2>
                            <p>
                                We renovate houses, townhouses and condos across Montgomery County, in Laurel and in
                                DC. These 13 areas, plus DC condo work, each get their own page as they launch:
                            </p>
                            <span className={styles.areasCount}>14 service areas</span>
                        </div>

                        <div className={styles.areasGrid}>
                            {serviceAreas.map((area, index) => (
                                <div
                                    className={`${styles.areaCard} ${styles.areaCardStatic}`}
                                    key={area}
                                >
                                    <span className={styles.areaNumber}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className={styles.areaText}>
                                        <span className={styles.areaLabel}>{area}</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.areasNote}>
                        <p>Each community page explains the permit office and the housing types common there.</p>
                    </div>

                    <div className={styles.areasMap}>
                        <iframe
                            src={SERVICE_AREA_MAP_EMBED_URL}
                            title="DMV General Contracting Group LLC | Whole-Home Renovation in Montgomery County, Maryland"
                            className={styles.areasMapFrame}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                        <div className={styles.areasNap}>
                            <h3>Our North Bethesda Office</h3>
                            <Link href={GOOGLE_BUSINESS_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                                <strong>DMV General Contracting Group LLC</strong>
                            </Link>
                            <address>
                                <Link href={GOOGLE_BUSINESS_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                                    11810 Grand Park Ave #500, North Bethesda, MD 20852
                                </Link>
                            </address>
                            <span>
                                <strong>Phone: </strong>
                                <a href="tel:+12407301292">+1 240-730-1292</a>
                            </span>
                            <span>Open 7 days a week</span>
                            <Button href="#estimate" icon={<ArrowIcon />}>
                                Book a Free Walkthrough
                            </Button>
                        </div>
                    </div>
                </Container>
            </section>

            <HomeFaq
                variant="home"
                eyebrow="FAQ"
                title="Frequently Asked Questions"
                text=""
                faqs={faqs}
            />

            <div className={styles.ctaWrap}>
                <InHomeConsultation
                    id="final-cta"
                    headingId="final-cta-title"
                    title="Plan Your Whole-Home Renovation in Maryland"
                    text="A whole-home renovation in Maryland or DC goes best with one licensed team running design, permits and every trade on one schedule. Detached houses, rowhouses and condos all get that approach from DMV General Contracting Group. Call (240) 730-1292 or go online to plan your whole-home renovation with a free consultation, any day of the week."
                    ctaLabel="Book a Free Consultation"
                />
            </div>

            <Estimate variant="home" />
        </main>
    );
}
