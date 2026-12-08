// Homepage-only images. These files are copies made for the homepage, so no
// photo appears twice on the page and none is shared with another page.
// Geotags (EXIF GPS) point to the Google Business Profile pin in North Bethesda, MD.
import ProjectsData from "@/data/projects/ProjectsData";
import type { ServiceCardOverride } from "@/components/Home/Services/Services";
import type { ProjectCardData } from "@/components/Home/RecentProjects/ProjectCard";

export const GOOGLE_BUSINESS_PROFILE_URL =
  "https://www.google.com/maps/place/DMV+General+Contracting+Group+LLC/@39.0493761,-77.1200241,17z/data=!3m1!4b1!4m6!3m5!1s0x158dd0ef2148a11:0xceda33050d2dcdfb!8m2!3d39.049372!4d-77.1174492!16s%2Fg%2F11v3gbzc44?hl=en";

export const homeServiceOverrides: ServiceCardOverride[] = [
  {
    slug: "kitchen-remodeling",
    image: "/images/home/kitchen-remodeling-galley-kitchen-dc.webp",
    imageAlt: "Kitchen remodeling: galley kitchen with blue lower cabinets and white uppers in DC",
  },
  {
    slug: "bathroom-remodeling",
    image: "/images/home/bathroom-remodeling-marble-double-vanity.webp",
    imageAlt: "Bathroom remodeling: marble bathroom with a double vanity and a frameless glass shower",
  },
  {
    slug: "basement-remodeling",
    image: "/images/general-contractor-wheaton-md-glenmont-cape-cod.webp",
    imageAlt: "Finished remodel of a Wheaton-Glenmont Cape Cod in Wheaton, MD by a licensed general contractor",
  },
  {
    slug: "adu",
    image: "/images/home/adu-builder-accessory-dwelling-unit.webp",
    imageAlt: "Accessory dwelling unit (ADU) project built by DMV General Contracting Group",
  },
  {
    slug: "whole-home-renovation",
    image: "/images/whole-home-renovation-maryland-brick-colonial.webp",
    imageAlt: "Whole-home renovation: new oak staircase with black iron balusters in a Silver Spring, MD townhouse",
  },
  {
    slug: "home-additions",
    image: "/images/services/home-addition.webp",
    imageAlt: "Home addition with folding wood-and-glass doors opening to the yard",
  },
  {
    slug: "design-build",
    image: "/images/design-build-remodeling-montgomery-county-3d-rendering.webp",
    imageAlt: "3D rendering beside the finished design-build remodel of a split-level, Montgomery County, MD",
  },
];

const homeProjectImages: Record<string, { image: string; imageAlt: string }> = {
  "dc-townhome-kitchen-first-floor-renovation": {
    image: "/images/home/townhome-kitchen-renovation-dc.webp",
    imageAlt: "Townhome kitchen with white cabinets and a wood island after a first-floor renovation in DC",
  },
  "primary-bathroom-powder-room-renovation-glover-park": {
    image: "/images/home/primary-bathroom-renovation-glover-park-dc.webp",
    imageAlt: "Primary bathroom with a double vanity and glass shower in Glover Park, DC",
  },
  "townhouse-renovation-silver-spring": {
    image: "/images/home/townhouse-renovation-silver-spring-md.webp",
    imageAlt: "Open first floor and new kitchen after a complete townhouse renovation in Silver Spring, MD",
  },
  "nw-dc-adu-construction": {
    image: "/images/home/adu-construction-northwest-dc.webp",
    imageAlt: "Two-story ADU built behind a rowhouse in Northwest DC",
  },
  "bethesda-condo-full-renovation": {
    image: "/images/general-contractor-north-bethesda-md-luxmanor-rambler.webp",
    imageAlt: "Finished remodel of a Luxmanor rambler in North Bethesda, MD by a licensed general contractor",
  },
  "robert-b-porch-addition-over-garage": {
    image: "/images/home/screened-porch-addition-chevy-chase-md.webp",
    imageAlt: "Screened porch addition built above a garage in Chevy Chase, MD",
  },
};

type ProjectSource = {
  slug: string;
  category: string;
  titles?: string[];
  client?: string;
  description?: string;
  topdesc?: string;
};

// Homepage copy says "DC", never "Washington, DC": /service-area/washington-dc owns that keyword.
// The shared project data is left as is; only the homepage cards are rewritten.
function toDC(text = "") {
  return text.replace(/Washington,?\s*D\.?C(?![A-Za-z])/g, "DC");
}

// Same card text as the RecentProjects default; only the image and alt differ.
function createSummary(text = "", maxLength = 155) {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }
  const shortened = normalized.slice(0, maxLength);
  const lastSpace = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, lastSpace > 0 ? lastSpace : maxLength).trim()}...`;
}

export const homeRecentProjects: ProjectCardData[] = Object.keys(homeProjectImages)
  .map((slug) => (ProjectsData as ProjectSource[]).find((project) => project.slug === slug))
  .filter((project): project is ProjectSource => Boolean(project))
  .map((project) => {
    const [categoryTitle, categoryLocation] = project.category.split("|").map((part) => part.trim());
    return {
      title: toDC(categoryTitle || project.titles?.[0] || project.client || "Recent Project"),
      location: toDC(categoryLocation) || "Maryland & DC",
      text: toDC(createSummary(project.description || project.topdesc)),
      href: `/project/${project.slug}`,
      ...homeProjectImages[project.slug],
    };
  });
