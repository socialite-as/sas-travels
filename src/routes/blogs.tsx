import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/blogs")({
  head: () => ({ meta: [
    { title: "Journal — SAS Travels" },
    { name: "description", content: "Travel journal: field notes, city guides, and quiet corners from the road." },
    { property: "og:title", content: "SAS Travels Journal — field notes & city guides" },
    { property: "og:description", content: "Slow reads, destination guides and travel tips from our specialists across India, Egypt and Southeast Asia." },
    { property: "og:url", content: "https://www.sastoursandtravels.com/blogs" },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1600&q=80&auto=format&fit=crop" },
    { name: "twitter:image", content: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1600&q=80&auto=format&fit=crop" },
  ], links: [{ rel: "canonical", href: "https://www.sastoursandtravels.com/blogs" }] }),
  component: Blogs,
});

const posts = [
  { slug: "cairo-in-a-weekend", title: "Cairo in a weekend — the specialist's edit", excerpt: "Two days, five neighborhoods, and where to eat between them.", img: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=900&q=80&auto=format&fit=crop", date: "May 2026" },
  { slug: "sailing-the-cyclades", title: "Sailing the hidden Cyclades", excerpt: "Beyond Santorini: the quiet islands worth sailing to.", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=900&q=80&auto=format&fit=crop", date: "Apr 2026" },
  { slug: "kyoto-off-the-map", title: "Kyoto, off the map", excerpt: "Where to find the city's oldest teahouses and quietest gardens.", img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=900&q=80&auto=format&fit=crop", date: "Mar 2026" },
];

function Blogs() {
  return (
    <div className="container-x py-16 md:py-20">
      <header className="max-w-2xl">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Journal</span>
        <h1 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Field notes from the road.</h1>
        <p className="mt-4 text-muted-foreground md:text-lg">
          Slow reads, city guides, and the odd love letter to a place we can't forget.
        </p>
      </header>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Link
          to="/blog/coastal-karnataka-tour-guide"
          className="group overflow-hidden rounded-2xl border bg-card hover-lift md:col-span-3"
        >
          <div className="p-6 md:p-8">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">From our Udupi home</span>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-snug group-hover:text-primary md:text-3xl">
              Coastal Karnataka in 4 days: Udupi, Mangalore &amp; Gokarna
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Temples, St. Mary's Island, Murudeshwar and the best beaches of the Karavali coast — the route we plan most.
            </p>
          </div>
        </Link>
        <Link
          to="/blog/south-canara-temple-guide"
          className="group overflow-hidden rounded-2xl border bg-card hover-lift md:col-span-3"
        >
          <div className="p-6 md:p-8">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Temple guide</span>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-snug group-hover:text-primary md:text-3xl">
              South Canara temple tour: Kateel, Dharmasthala, Kukke &amp; Kollur
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">Route, timings and dress code for the region's great temples.</p>
          </div>
        </Link>
        <Link
          to="/blog/nile-cruise-comparison"
          className="group relative overflow-hidden rounded-2xl border bg-card hover-lift md:col-span-2"
        >
          <div className="aspect-[16/9] overflow-hidden md:aspect-[21/9]">
            <img
              src="https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&q=80&auto=format&fit=crop"
              alt="Luxury Nile cruise ship sailing past Karnak Temple at golden hour"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="p-6 md:p-8">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Featured guide</span>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-snug group-hover:text-primary md:text-3xl">
              Luxury Nile Cruise Comparison Guide 2026
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Compare ships, routes, Egyptologist guides and prices for the most important booking decision in any Egypt
              tour package.
            </p>
          </div>
        </Link>
        {posts.map((p) => (
          <Link key={p.slug} to="/blogs/$slug" params={{ slug: p.slug }} className="group overflow-hidden rounded-2xl border bg-card hover-lift">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={p.img} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <div className="text-xs text-muted-foreground">{p.date}</div>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug group-hover:text-primary">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
      <PageShellExit />
    </div>
  );
}

function PageShellExit() { return null; }
// Keep import to avoid removing existing helper elsewhere.
void PageShell; void Button;
