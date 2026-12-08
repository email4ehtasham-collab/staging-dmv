import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Badge from "@/components/Common/Badge";
import Button from "@/components/Common/Button";
import Container from "@/components/Common/Container";
import NavitemActive from "@/components/Common/NavitemActive";
import SectionHeading from "@/components/Common/SectionHeading";
import Estimate from "@/components/Home/Estimate/Estimate";
import ClientReviews from "@/components/Home/ClientReviews/ClientReviews";
import HomeFaq from "@/components/Home/HomeFaq/HomeFaq";
import InHomeConsultation from "@/components/Home/InHomeConsultation/InHomeConsultation";
import LicensedInsured from "@/components/Home/LicensedInsured/LicensedInsured";
import Permits from "@/components/Home/Permits/Permits";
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
    text: ReactNode;
};

const glanceFacts = [
    { label: "Contract", value: "One agreement covering design and construction" },
    { label: "Price", value: "Fixed, line-item price set at the end of design development" },
    { label: "Permits", value: "Prepared and filed by our in-house team" },
    { label: "Warranty", value: "1 year on workmanship" },
    { label: "Service area", value: "Montgomery County, Laurel and DC" },
];

const jobItems = [
    {
        number: "01",
        title: "Design",
        text: "Our architects and designers draw the floor plans, elevations and 3D renderings.",
    },
    {
        number: "02",
        title: "Pricing",
        text: "We estimate the work while it is designed, so the plan stays inside your budget.",
    },
    {
        number: "03",
        title: "Engineering",
        text: "Our own engineers calculate load paths, beam sizes and footings.",
    },
    {
        number: "04",
        title: "Permits",
        text: "We assemble the permit set and answer every reviewer comment.",
    },
    {
        number: "05",
        title: "Construction",
        text: "Our crews and in-house electrical, plumbing and HVAC trades build what was drawn.",
    },
];

const methodRows = [
    {
        question: "How many contracts?",
        designBuild: "One",
        designBidBuild: "Two or more",
        architectContractor: "Two",
    },
    {
        question: "Who designs?",
        designBuild: "The design-build firm",
        designBidBuild: "An independent architect",
        architectContractor: "An independent architect",
    },
    {
        question: "When is the price known?",
        designBuild: "During design, as each decision is made",
        designBidBuild: "After bids come in on finished drawings",
        architectContractor: "After the contractor prices the drawings",
    },
    {
        question: "Who is accountable for problems?",
        designBuild: "One company",
        designBidBuild: "Split between architect and builder",
        architectContractor: "Split between architect and contractor",
    },
    {
        question: "Typical speed",
        designBuild: "Fastest, because design and pricing overlap",
        designBidBuild: "Slowest, with a separate bidding stage",
        architectContractor: "In between",
    },
    {
        question: "Best for",
        designBuild: "Multi-trade remodels with permits and engineering",
        designBidBuild: "Projects that must be competitively bid",
        architectContractor: "Owners who already have an architect they trust",
    },
];

const costQuestions: CardItem[] = [
    {
        title: "What Does the Design Phase Cost?",
        text: "The design fee depends on the size of the project. A single kitchen or bath costs far less to design than a whole house or addition. We put our fee and what it covers in writing at the first meeting.",
    },
    {
        title: "What Is a Guaranteed Maximum Price?",
        text: "A guaranteed maximum price (GMP) is a ceiling on the contract price, set once design is complete. If the work costs less, the owner keeps the savings when the contract says so. It sits between a fixed price and cost-plus. Our remodels use a fixed, line-item contract once design is final, so you know the number before construction.",
    },
    {
        title: "Are Design-Build Firms Worth It?",
        text: "Yes, for projects that touch several trades or need permits and engineering. Additions, whole-house renovations, kitchens with layout changes, ADUs and older homes all qualify. For a like-for-like swap, such as new cabinets in the same layout, a design phase adds little.",
    },
];

const savingsSources: CardItem[] = [
    {
        title: "Priced while designed",
        text: "Designs are priced before they are final, so nothing is redrawn to fit the budget.",
    },
    {
        title: "Fewer change orders",
        text: "Construction sees fewer change orders.",
    },
    {
        title: "No bidding gap",
        text: "No gap opens between design and construction while drawings go out to bid.",
    },
];

const processSteps = [
    {
        number: "01",
        title: "Discovery",
        text: "A first walkthrough records dimensions, existing conditions, your goals and a target budget.",
    },
    {
        number: "02",
        title: "Concept and budget",
        text: "You see early layout options, each with a budget range.",
    },
    {
        number: "03",
        title: "Design development",
        text: "We refine the chosen plan in 3D and help you pick finishes and fixtures; the fixed price is set here.",
    },
    {
        number: "04",
        title: "Drawings and permits",
        text: "Our engineers finish the structural details and we file the permit set.",
    },
    {
        number: "05",
        title: "Construction",
        text: "One project lead runs the job with our crews, following the approved drawings.",
    },
    {
        number: "06",
        title: "Walkthrough",
        text: "Inspector sign-off is followed by punch-list touch-ups, and then your 1-year workmanship warranty runs.",
    },
];

const inHouseItems: CardItem[] = [
    {
        title: "Architectural Design",
        text: "Our designers measure the existing house and draw plans and details that reflect how it was actually built.",
    },
    {
        title: "3D Renderings",
        text: "You see the new kitchen, suite or addition in 3D before you commit, including cabinet runs, windows and ceiling heights.",
    },
    {
        title: "Structural Engineering",
        text: "Our staff engineers handle bearing-wall removals, second stories and new openings in party walls. Their drawings are prepared for permit review.",
    },
    {
        title: "Permit Expediting",
        text: "Permit packages go out to the county, both cities, the Chevy Chase towns or DC, depending on the address. Each review is tracked and every comment answered quickly.",
    },
];

const projectTypes: CardItem[] = [
    {
        title: "Whole houses",
        text: (
            <>
                A <Link href="/service/whole-home-renovation">whole-home renovation</Link> involves every trade at
                once, where one team saves the most time.
            </>
        ),
    },
    {
        title: "Additions",
        text: (
            <>
                <Link href="/service/home-additions">Home additions</Link> need zoning checks, engineering and a
                roof tie-in, all kept in one place.
            </>
        ),
    },
    {
        title: "Kitchens with layout changes",
        text: (
            <>
                Moving walls, pipes or gas lines makes a{" "}
                <Link href="/service/kitchen-remodeling">kitchen remodel</Link> a design problem.
            </>
        ),
    },
    {
        title: "Accessory dwelling units",
        text: (
            <>
                An <Link href="/service/adu">ADU</Link> needs zoning research, utility planning and its own license
                and permits.
            </>
        ),
    },
    {
        title: "Basements",
        text: (
            <>
                Ceiling height, moisture and egress shape every{" "}
                <Link href="/service/basement-remodeling">basement</Link> plan before framing.
            </>
        ),
    },
    {
        title: "Older and historic homes",
        text: "Plaster, old wiring and historic review call for design and construction decisions made together.",
    },
];

const whyItems: CardItem[] = [
    {
        title: "Architects and Engineers on Staff",
        text: "Design and structural work happen inside our company, so drawings are revised in days.",
    },
    {
        title: "Licensed Trades In-House",
        text: "Our electricians, plumbers and HVAC technicians review the plans before they are final, catching conflicts on paper.",
    },
    {
        title: "A Fixed Price Before Construction",
        text: "You approve a line-item price at the end of design development, and the build is measured against it.",
    },
    {
        title: "Licensed in Maryland and DC",
        text: "Maryland homeowners can verify MHIC #156178; District clients can verify DLCP #410526000209.",
    },
    {
        title: "Experience Measured in Decades",
        text: "Thirty-five years of residential design and construction inform each drawing, and a 1-year workmanship warranty covers each job.",
    },
];

const chooseChecks: CardItem[] = [
    {
        title: "MHIC license",
        text: "The state labor department's online lookup confirms a Maryland home improvement license in seconds.",
    },
    {
        title: "DC license",
        text: "District work also needs a separate DLCP license, so check both for cross-border firms.",
    },
    {
        title: "In-house design",
        text: "Ask whether the architects and engineers are employees or outside consultants.",
    },
    {
        title: "Contract type",
        text: "Find out whether the price is fixed, a guaranteed maximum or cost-plus, and when it is set.",
    },
    {
        title: "Permit experience",
        text: "Ask how many projects the firm has permitted in your county or city.",
    },
    {
        title: "Real projects",
        text: "Visit finished work if you can, and read reviews from several sources.",
    },
];

const projectCards: ProjectCardData[] = [
    {
        title: "Bethesda, MD: Full Condo Renovation",
        location: "Bethesda, MD",
        text: "Every room of this Bethesda condo was designed and renovated in a single project.",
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
        imageAlt: "Design-build team reviewing remodel plans with the owners of a brick colonial in Montgomery County, MD",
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

const serviceAreas: { label: string; href?: string }[] = [
    { label: "Design-build remodeling in DC" },
    { label: "Design-build remodeling in Bethesda" },
    { label: "Design-build remodeling in North Bethesda", href: "/service/design-build/north-bethesda-md" },
    { label: "Design-build remodeling in Rockville", href: "/service/design-build/rockville-md" },
    { label: "Design-build remodeling in Kensington", href: "/service/design-build/kensington-md" },
    { label: "Design-build remodeling in Potomac", href: "/service/design-build/potomac-md" },
    { label: "Design-build remodeling in Wheaton", href: "/service/design-build/wheaton-md" },
    { label: "Design-build remodeling in Silver Spring", href: "/service/design-build/silver-spring-md" },
    { label: "Design-build remodeling in Gaithersburg", href: "/service/design-build/gaithersburg-md" },
    { label: "Design-build remodeling in Garrett Park" },
    { label: "Design-build remodeling in Chevy Chase", href: "/service/design-build/chevy-chase-md" },
    { label: "Design-build remodeling in Cabin John", href: "/service/design-build/cabin-john-md" },
    { label: "Design-build remodeling in Laurel", href: "/service/design-build/laurel-md" },
];

const faqs: Faq[] = [
    {
        question: "Does design-build require a large project?",
        answer: "No. We take on single rooms as well as whole houses, and there is no minimum project size. Design-build pays off most on projects with several trades, permits or structural changes. For a simple like-for-like swap, we can install without a full design phase.",
    },
    {
        question: "What if I already have an architect?",
        answer: "We can build from your architect's drawings as the general contractor, or work alongside that architect during design. Our engineers still check the structure before we file permits. Pricing starts once the drawings are complete enough to estimate.",
    },
    {
        question: "Who owns the design drawings?",
        answer: "Ownership and use of the drawings are set out in our design agreement. We review that clause with you before you sign, so you know what you can do with the plans. Ask about it at the first meeting if it matters to you.",
    },
    {
        question: "Can I change the design after the price is set?",
        answer: "Yes. Post-pricing edits get their own written change order and price, a step Maryland home improvement law makes mandatory. Changes are cheapest during concept and design, before drawings go to permit. We show you the cost and schedule effect before you approve.",
    },
    {
        question: "How long does a design-build remodel take?",
        answer: "It depends on scope. Expect 2 to 4 months of drawings and approvals for a kitchen, then 6 to 14 weeks on site. A whole-house project or addition can take 8 to 15 months. Overlapping design and pricing saves the weeks a separate bidding stage would add.",
    },
];

const GOOGLE_REVIEWS_URL =
    "https://www.google.com/maps/place/DMV+General+Contracting+Group+LLC/@39.0493761,-77.1200241,17z/data=!3m1!4b1!4m6!3m5!1s0x158dd0ef2148a11:0xceda33050d2dcdfb!8m2!3d39.049372!4d-77.1174492!16s%2Fg%2F11v3gbzc44?hl=en&entry=ttu&g_ep=EgoyMDI2MTEwMS4wIKXMDSoASAFQAw%3D%3D";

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

function StarIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
                d="m10 1.8 2.47 5 5.53.8-4 3.9.94 5.5L10 14.4 5.06 17l.94-5.5-4-3.9 5.53-.8L10 1.8Z"
                fill="currentColor"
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

function NumberedCards({ items, three = false }: { items: CardItem[]; three?: boolean }) {
    return (
        <div className={`${styles.relatedWorkGrid}${three ? ` ${styles.gridThree}` : ""}`}>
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

export default function DesignBuild(_props: { data?: unknown }) {
    return (
        <main className={`page-wrapper ${styles.page}`}>
            <NavitemActive nav="service" />

            {/* ---------- Hero ---------- */}
            <section className={styles.hero}>
                <Container>
                    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
                        <Link href="/">Home</Link>
                        <span aria-hidden="true">/</span>
                        <Link href="/services">Services</Link>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">Design-Build</span>
                    </nav>

                    <div className={styles.heroGrid}>
                        <div className={styles.heroContent}>
                            <Badge className="nostars">Design-Build · Maryland &amp; DC</Badge>

                            <h1 className={styles.heroTitle}>
                                Design-Build Remodeling in <span>Maryland &amp; DC</span>
                            </h1>

                            <p className={styles.heroText}>
                                Under design-build, a single firm owns both the drawings and the construction. DMV
                                General Contracting Group works that way across Maryland and DC. Architects, engineers
                                and licensed trades on our own payroll take a remodel from sketch to sign-off.
                            </p>

                            <div className={styles.heroActions}>
                                <Button href="/contact-us" icon={<ArrowIcon />}>
                                    Start Your Design-Build Project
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
                                    src="/images/design-build-maryland-brick-colonial.webp"
                                    alt="Design-build team reviewing remodel plans with the owners of a brick colonial in Montgomery County, MD"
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
                                        DC: Townhome Kitchen and First-Floor Renovation
                                    </p>
                                    <p className={styles.heroFeaturedMeta}>
                                        Designed, permitted and built by one team under one contract.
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

                    <p className={styles.heroGlanceNote}>
                        These five facts frame a design-build project with us in Maryland or DC:
                    </p>
                    <div className={`${styles.heroGlance} ${styles.heroGlanceFive}`}>
                        {glanceFacts.map((fact) => (
                            <div className={styles.glanceItem} key={fact.label}>
                                <span>{fact.label}</span>
                                <strong>{fact.value}</strong>
                            </div>
                        ))}
                    </div>
                    <p className={styles.heroGlanceNote}>
                        <Link href="/contact-us">Start your design-build project</Link> with a no-cost sit-down in the
                        space itself; phone <a href="tel:+12407301292">(240) 730-1292</a> to set it up.
                    </p>
                </Container>
            </section>

            {/* ---------- What is design-build ---------- */}
            <section className={`${styles.section} ${styles.sectionSoft}`} aria-labelledby="what-is-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="what-is-title"
                            align="center"
                            eyebrow={<Badge>Overview</Badge>}
                            title="What Is Design-Build?"
                            text={
                                <>
                                    Design-build is a remodeling method where one company handles design and
                                    construction under a single contract. That company answers for cost, schedule and
                                    quality. You skip hiring an architect and then bidding the drawings out to builders.
                                    Five jobs sit with us, a{" "}
                                    <Link href="/">licensed general contractor in Maryland</Link>:
                                </>
                            }
                        />
                    </div>

                    <div className={styles.includedGrid}>
                        <div className={styles.includedAside}>
                            <div className={styles.includedFeature}>
                                <Image
                                    src="/images/design-build-remodeling-montgomery-county-3d-rendering.webp"
                                    alt="3D rendering beside the finished design-build remodel of a split-level, Montgomery County, MD"
                                    fill
                                    sizes="(max-width: 900px) 100vw, 38vw"
                                    className={styles.featureImage}
                                />
                            </div>
                            <div className={styles.remodelOptions}>
                                <article className={styles.remodelCard}>
                                    <h3>One contract</h3>
                                    <p>Design and construction sit with one company that answers for cost, schedule and quality.</p>
                                </article>
                                <article className={`${styles.remodelCard} ${styles.remodelCardDark}`}>
                                    <h3>One team on site</h3>
                                    <p>A question on site goes straight back to the people who drew the plan.</p>
                                </article>
                            </div>
                        </div>

                        <div className={styles.includedCards}>
                            {jobItems.map((item) => (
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

            {/* ---------- Method comparison ---------- */}
            <section className={styles.section} aria-labelledby="compare-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="compare-title"
                            align="center"
                            eyebrow={<Badge>Compare</Badge>}
                            title="Design-Build vs Design-Bid-Build vs Architect + Contractor"
                            text="Design-build uses one contract; design-bid-build uses two or more. In design-bid-build, an architect finishes the drawings first and builders then bid on them. Hiring an architect and a contractor you choose yourself sits in between. The three methods compare like this for a Maryland or DC remodel:"
                        />
                    </div>

                    <div className={styles.priceTableWrap}>
                        <table className={`${styles.priceTable} ${styles.compareTable}`}>
                            <caption className="visually-hidden">
                                Design-build compared with design-bid-build and hiring an architect plus a separate
                                contractor
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">Question</th>
                                    <th scope="col">Design-build</th>
                                    <th scope="col">Design-bid-build</th>
                                    <th scope="col">Architect + separate contractor</th>
                                </tr>
                            </thead>
                            <tbody>
                                {methodRows.map((row) => (
                                    <tr key={row.question}>
                                        <th scope="row" data-label="Question">
                                            <span className={styles.priceTableTag}>{row.question}</span>
                                        </th>
                                        <td data-label="Design-build">
                                            <strong>{row.designBuild}</strong>
                                        </td>
                                        <td data-label="Design-bid-build">{row.designBidBuild}</td>
                                        <td data-label="Architect + separate contractor">{row.architectContractor}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className={styles.costNote}>
                        For most home remodels, one point of responsibility decides the choice.
                    </p>
                </Container>
            </section>

            {/* ---------- Cost and pricing ---------- */}
            <section id="pricing" className={`${styles.section} ${styles.sectionSoft}`} aria-labelledby="cost-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="cost-title"
                            align="center"
                            eyebrow={<Badge>Cost and Pricing</Badge>}
                            title="Is Design-Build More Expensive?"
                            text={
                                <>
                                    No, not usually. You pay for design up front, but the price is set while plans are
                                    drawn, so change orders drop later. A{" "}
                                    <a
                                        href="https://achrnews.com/articles/95589-comparing-the-design-build-processes"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Penn State study led by Victor Sanvido
                                    </a>{" "}
                                    found design-build averaged about 6% lower unit cost than design-bid-build. Total
                                    delivery was at least 33.5% faster. Those figures cover building projects in
                                    general, so treat them as a direction for home remodels.
                                </>
                            }
                        />
                    </div>

                    <p className={styles.costNote}>In a home remodel, savings come from three places:</p>

                    <NumberedCards items={savingsSources} three />

                    <NumberedCards items={costQuestions} three />
                </Container>
            </section>

            {/* ---------- Mid-page estimate CTA ---------- */}
            <InHomeConsultation
                id="design-build-estimate-cta"
                headingId="design-build-estimate-cta-title"
                title="Get one fixed price for design and construction."
                text="After the free consultation, you get a written, line-item price set at the end of design development, so the budget is clear before construction starts."
                ctaLabel="Book a Free Design-Build Consultation"
            />

            {/* ---------- Process ---------- */}
            <section id="process" className={styles.section} aria-labelledby="process-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="process-title"
                            align="center"
                            eyebrow={<Badge>Process</Badge>}
                            title="Our Design-Build Process"
                            text="Our design-build process has six stages, and you know when the price is fixed:"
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
                        Changes happen on paper in the first three stages, where they cost the least.
                    </p>
                </Container>
            </section>

            {/* ---------- In-house capabilities ---------- */}
            <section className={`${styles.section} ${styles.sectionSoft}`} aria-labelledby="in-house-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="in-house-title"
                            align="center"
                            title="In-House Design, Engineering and Permits"
                            text="Many remodelers call themselves design-build but send drawings and engineering to outside offices. We keep four capabilities inside the company:"
                        />
                    </div>

                    <NumberedCards items={inHouseItems} />

                    <p className={styles.costNote}>
                        These four under one roof let the price be fixed before a wall comes down.
                    </p>
                </Container>
            </section>

            {/* ---------- Projects that suit design-build ---------- */}
            <section className={styles.section} aria-labelledby="services-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="services-title"
                            align="center"
                            eyebrow={<Badge>Services</Badge>}
                            title="Projects That Suit Design-Build"
                            text="Design-build fits six kinds of Maryland and DC projects best:"
                        />
                    </div>

                    <NumberedCards items={projectTypes} three />

                    <p className={styles.costNote}>
                        <Link href="/contact-us">Ask us</Link> whether design-build fits a project that is not on this
                        list.
                    </p>
                </Container>
            </section>

            {/* ---------- Why choose us ---------- */}
            <section className={`${styles.section} ${styles.sectionSoft}`} aria-labelledby="why-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="why-title"
                            align="center"
                            eyebrow={<Badge>Why Choose Us</Badge>}
                            title="Why Choose Our Design-Build Team"
                            text="Homeowners pick our design-build team for five reasons:"
                        />
                    </div>

                    <NumberedCards items={whyItems} three />

                    <p className={styles.costNote}>One team answers for the drawings and the build alike.</p>
                </Container>
            </section>

            {/* ---------- Permits, Google reviews, licenses ---------- */}
            <Permits variant="home" />

            <ClientReviews id="home-reviews" />

            <LicensedInsured variant="home" />

            {/* ---------- Case studies ---------- */}
            <RecentProjects
                projects={projectCards}
                eyebrow="Case Studies & Projects"
                title="Design-Build Projects"
                text="Our remodeling projects page shows finished work, from condo renovations to townhome kitchens."
                ctaLabel="View Our Remodeling Projects"
            />

            {/* ---------- Testimonials ---------- */}
            <section id="reviews" className={styles.section} aria-labelledby="db-reviews-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="db-reviews-title"
                            align="center"
                            eyebrow={<Badge>Testimonials</Badge>}
                            title="What Homeowners Say"
                        />
                    </div>

                    <div className={styles.reviewPanel}>
                        <div className={styles.reviewScore}>
                            <strong>4.9</strong>
                            <span>Google review average</span>
                            <div className={styles.reviewStars} aria-label="4.9 out of 5 stars">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <StarIcon key={index} />
                                ))}
                            </div>
                        </div>

                        <div className={styles.reviewCopy}>
                            <p>
                                Our Google listing shows a 4.9-star average. Look for comments on communication and
                                budget control, and read longer accounts on our{" "}
                                <Link href="/testimonials">client reviews</Link> page.
                            </p>
                            <div className={styles.reviewActions}>
                                <Button href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" variant="primary">
                                    Read Every Review on Google
                                </Button>
                                <Button href="/testimonials" className="fw-bold" variant="white">
                                    Client Stories
                                    <ArrowIcon />
                                </Button>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* ---------- How to choose a firm ---------- */}
            <section className={`${styles.section} ${styles.sectionSoft}`} aria-labelledby="choose-title">
                <Container>
                    <div className={styles.sectionHeader}>
                        <SectionHeading
                            id="choose-title"
                            align="center"
                            eyebrow={<Badge>Checklist</Badge>}
                            title="How to Choose a Design-Build Firm in Maryland"
                            text="Firms that call themselves design-build work in different ways. Check these six points before you sign:"
                        />
                    </div>

                    <NumberedCards items={chooseChecks} three />

                    <p className={styles.costNote}>
                        A firm that answers all six clearly can be compared fairly on price.
                    </p>
                </Container>
            </section>

            {/* ---------- Areas we serve ---------- */}
            <section className={styles.section} aria-labelledby="areas-title">
                <Container>
                    <div className={styles.areasLayout}>
                        <div className={styles.areasHeader}>
                            <Badge>Areas We Serve</Badge>
                            <h2 id="areas-title">Design-Build in DC and Montgomery County</h2>
                            <p>
                                We offer design-build remodeling in DC, across Montgomery County and in Laurel. Every
                                town below has, or will have, its own design-build page:
                            </p>
                            <span className={styles.areasCount}>{serviceAreas.length} service areas</span>
                        </div>

                        <div className={styles.areasGrid}>
                            {serviceAreas.map((area, index) => {
                                const number = (
                                    <span className={styles.areaNumber}>{String(index + 1).padStart(2, "0")}</span>
                                );
                                const text = (
                                    <span className={styles.areaText}>
                                        <span className={styles.areaLabel}>{area.label}</span>
                                    </span>
                                );

                                const isLastOdd = index === serviceAreas.length - 1 && serviceAreas.length % 2 === 1;
                                const wide = isLastOdd ? ` ${styles.areaCardWide}` : "";

                                return area.href ? (
                                    <Link href={area.href} className={`${styles.areaCard}${wide}`} key={area.label}>
                                        {number}
                                        {text}
                                        <ArrowIcon className={styles.areaArrow} />
                                    </Link>
                                ) : (
                                    <div className={`${styles.areaCard} ${styles.areaCardStatic}${wide}`} key={area.label}>
                                        {number}
                                        {text}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className={styles.areasNote}>
                        <p>Each area page covers the projects and permit office for that community.</p>
                    </div>

                    <div className={styles.areasMap}>
                        <iframe
                            src={SERVICE_AREA_MAP_EMBED_URL}
                            title="DMV General Contracting Group LLC | Design-Build Remodeling in Montgomery County, Maryland"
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
                            <Button href="/contact-us" icon={<ArrowIcon />}>
                                Start Your Design-Build Project
                            </Button>
                        </div>
                    </div>
                </Container>
            </section>

            {/* ---------- FAQ ---------- */}
            <HomeFaq variant="home" eyebrow="FAQ" title="Frequently Asked Questions" text="" faqs={faqs} />

            {/* ---------- Final CTA ---------- */}
            <div className={styles.ctaWrap}>
                <InHomeConsultation
                    id="final-cta"
                    headingId="final-cta-title"
                    title="Start a Design-Build Project in Maryland"
                    text="Design-build in Maryland and DC gives you one licensed company, one contract and one team from the first sketch to the final inspection. That single line of accountability is how DMV General Contracting Group handles each job from Laurel to the District. To start your design-build project, request a consultation through the site or ring (240) 730-1292 on any day."
                    ctaLabel="Start Your Design-Build Project"
                />
            </div>

            <Estimate variant="home" />
        </main>
    );
}
