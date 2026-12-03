import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const URL = "https://www.sastoursandtravels.com/blog/south-canara-temple-guide";
const TITLE = "South Canara Temple Tour Guide: Kateel, Dharmasthala, Kukke & Kollur — SAS Travels";
const DESC =
  "Plan a South Canara temple tour from Mangalore or Udupi: Kateel Durgaparameshwari, Dharmasthala Manjunatha, Kukke Subramanya, Kollur Mookambika and Udupi Sri Krishna Matha — timings, dress code and route tips.";

const temples = [
  { name: "Udupi Sri Krishna Matha", body: "Darshan through the Kanakana Kindi window. Visit early morning; the matha serves free prasada (anna prasada) at lunch. Car Street also has the Anantheshwara and Chandreshwara temples." },
  { name: "Kateel Sri Durgaparameshwari", body: "About 30 km from Mangaluru, built on an islet in the Nandini river. Famous for Yakshagana performances in the season. Easy to combine with Mangaluru city temples on day one." },
  { name: "Dharmasthala Sri Manjunatha", body: "Roughly 75 km from Mangaluru. Men remove shirts inside; traditional dress is expected. Queues are long on weekends and holidays — arrive early. Free meals are served to all visitors." },
  { name: "Kukke Subramanya", body: "In the Western Ghats about 50 km from Dharmasthala. Known for Sarpa Samskara and Ashlesha Bali sevas, which must be booked in advance. Stay overnight to attend early sevas." },
  { name: "Kollur Mookambika", body: "Around 80 km north of Udupi at the foot of Kodachadri. Popular with devotees from Kerala; visit with a stop at Maravanthe beach on the way." },
];

export const Route = createFileRoute("/blog/south-canara-temple-guide")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "South Canara Temple Tour Guide",
            description: DESC,
            datePublished: "2026-12-03",
            dateModified: "2026-12-03",
            mainEntityOfPage: { "@type": "WebPage", "@id": URL },
            author: { "@type": "Organization", name: "SAS Travels" },
            publisher: { "@type": "Organization", name: "SAS Travels" },
          },
          {
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: "South Canara Temple Circuit",
            touristType: ["Pilgrims", "Families"],
            itinerary: {
              "@type": "ItemList",
              itemListElement: temples.map((t, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: { "@type": "TouristAttraction", name: t.name },
              })),
            },
            provider: { "@type": "TravelAgency", name: "SAS Travels", url: "https://www.sastoursandtravels.com" },
          },
        ]),
      },
    ],
  }),
  component: Guide,
});

function Guide() {
  return (
    <article className="container-x max-w-3xl py-16 md:py-20">
      <Link to="/blogs" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to Journal
      </Link>
      <span className="mt-6 block text-xs font-medium uppercase tracking-[0.2em] text-gold">Temple guide</span>
      <h1 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-5xl">
        South Canara temple tour: Kateel, Dharmasthala, Kukke &amp; Kollur
      </h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Dakshina Kannada and Udupi hold some of Karnataka's most visited temples. Here is how our Udupi team plans the
        circuit for families and pilgrims starting from Mangaluru or Udupi.
      </p>

      <h2 className="mt-12 font-display text-2xl font-semibold">The temples</h2>
      <div className="mt-6 space-y-6">
        {temples.map((t) => (
          <section key={t.name} className="rounded-2xl border bg-card p-6">
            <h3 className="flex items-start gap-2 font-display text-xl font-semibold">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" /> {t.name}
            </h3>
            <p className="mt-3 text-muted-foreground">{t.body}</p>
          </section>
        ))}
      </div>

      <h2 className="mt-12 font-display text-2xl font-semibold">Suggested route</h2>
      <p className="mt-3 text-muted-foreground">
        Day 1: Mangaluru → Kateel → Dharmasthala, overnight near Dharmasthala or Kukke. Day 2: early sevas at Kukke
        Subramanya, then return to Mangaluru or continue to Udupi. Add a third day for Udupi Sri Krishna Matha and Kollur
        Mookambika.
      </p>

      <h2 className="mt-12 font-display text-2xl font-semibold">Practical tips</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
        <li>Wear traditional dress; men may be asked to remove shirts at some temples.</li>
        <li>Darshan and seva timings change on festival days — check before you travel.</li>
        <li>Ghat roads to Kukke and Kollur are slow in the monsoon; allow extra time.</li>
        <li>Book special sevas like Sarpa Samskara well ahead.</li>
      </ul>

      <div className="mt-12 rounded-2xl bg-primary p-8 text-primary-foreground">
        <h2 className="font-display text-2xl font-semibold">Let us plan your temple trip</h2>
        <p className="mt-2 opacity-90">Private car, local driver and stays near the temples — priced in INR.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button asChild variant="secondary">
            <Link to="/tours-from-mangalore/$tripSlug" params={{ tripSlug: "south-canara-temple-tour-from-mangalore" }}>View the 2-day temple tour</Link>
          </Button>
          <Button asChild variant="secondary"><Link to="/travel-agency-udupi">Our Udupi office</Link></Button>
          <Button asChild variant="outline" className="bg-transparent"><Link to="/custom-itinerary">Plan a custom trip</Link></Button>
        </div>
      </div>
    </article>
  );
}
