import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import Container from "@/components/Container";
import FAQItem from "@/components/FAQItem";
import FurtherReading from "@/components/FurtherReading";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, organizationId } from "@/lib/jsonld";
import { pageMetadata, siteUrl } from "@/lib/seo";

// PRESS EMBARGO: the study goes public at 9am on Mon 25 Jan 2027.
// Until then the page only renders in `next dev`. A production build made
// before launch returns a 404, so redeploy on launch morning to switch it on.
const LAUNCH = new Date("2027-01-25T09:00:00Z");
const isLive = process.env.NODE_ENV !== "production" || Date.now() >= LAUNCH.getTime();

const path = "/pub-website-study";
const scoreHref = "/contact?enquiry=website-score";

const title = "UK Pub Website Study 2027: We Checked 100 Pub Websites | BEVV";
const description =
  "We tested 100 independent UK pub websites for speed, opening hours, menus and search basics. Only 6 got all four basics right. See the findings and where your pub lands.";

export const metadata: Metadata = {
  ...pageMetadata({ title, description, path }),
  robots: isLive ? undefined : { index: false, follow: false },
};

const headlineStats = [
  { value: "6", unit: "in 100", label: "got all four basics right" },
  { value: "51", unit: "/ 100", label: "median mobile speed score" },
  { value: "7.6", unit: "secs", label: "for the median site to show its main content" },
  { value: "36", unit: "in 100", label: "don't show opening hours on the homepage" },
  { value: "39+", unit: "in 100", label: "still use a PDF menu" },
  { value: "3", unit: "in 100", label: "give AI tools their opening hours" },
];

const keyFindings = [
  { check: "Opening hours visible on the homepage", result: "64 in 100", note: "36 make you hunt for them" },
  { check: "Menu (or part of it) as a PDF", result: "At least 39 in 100" },
  { check: "Mobile speed rated “good” by Google Lighthouse (90+)", result: "4 in 95" },
  { check: "Mobile speed rated “poor” (under 50)", result: "41 in 95" },
  { check: "Main content showing within 4 seconds (slow mobile)", result: "16 in 95" },
  { check: "Structured data saying what kind of business it is", result: "23 in 100" },
  { check: "Opening hours in structured data", result: "3 in 100" },
  { check: "Tap-to-call phone link", result: "51 in 100" },
  { check: "Meta description written for search results", result: "65 in 100" },
  { check: "All four basics: hours on homepage, no PDF menu, tap-to-call, venue structured data", result: "6 in 100", highlight: true },
];

type Bar = { label: string; value: number; tone: "good" | "mid" | "bad" };

const findings: {
  number: string;
  title: string;
  stat: string;
  statLabel: string;
  bars?: { caption: string; total: number; items: Bar[] };
  points: string[];
  why: string;
  fix: string;
  link?: { href: string; label: string };
}[] = [
  {
    number: "01",
    title: "Most pub websites are slow on a phone",
    stat: "4 in 95",
    statLabel: "scored “good” for mobile speed",
    bars: {
      caption: "Google Lighthouse mobile performance scores (95 sites)",
      total: 95,
      items: [
        { label: "Good (90+)", value: 4, tone: "good" },
        { label: "Needs work (50–89)", value: 50, tone: "mid" },
        { label: "Poor (under 50)", value: 41, tone: "bad" },
      ],
    },
    points: [
      "The median mobile performance score was 51 out of 100.",
      "On the median site, the main content took 7.6 seconds to appear. 79 of 95 took longer than 4 seconds; just 7 managed 2.5 seconds or less.",
      "The median homepage weighed 2.7 MB, and more than 1 in 5 was over 5 MB. That’s a lot to download on one bar of signal in a beer garden.",
    ],
    why: "Most people look up a pub on their phone, often outside and often in a hurry. Every extra second is a chance for them to give up and go next door.",
    fix: "Compress and resize photos (the usual culprit), drop autoplaying background videos on mobile, remove plugins and widgets you don’t use, and load booking widgets only where they’re needed.",
  },
  {
    number: "02",
    title: "More than a third hide their opening hours",
    stat: "36 in 100",
    statLabel: "don’t show hours on the homepage",
    bars: {
      caption: "Opening hours on the homepage (100 sites)",
      total: 100,
      items: [
        { label: "Shown", value: 64, tone: "good" },
        { label: "Not shown", value: 36, tone: "bad" },
      ],
    },
    points: [
      "Some had hours on a separate page, some only on Google, and a few not at all.",
      "“Are you open?” is the single most common question anyone has about a pub. If it takes more than one tap to answer, you lose people, especially on bank holidays and Sundays.",
    ],
    why: "Hours that are hard to find look like hours that can’t be trusted, and people pick the pub that answers straight away.",
    fix: "Put this week’s hours on the homepage, day by day, with kitchen times. Add holiday hours in advance. Better still, show whether you’re open right now.",
  },
  {
    number: "03",
    title: "The PDF menu is alive and well",
    stat: "39+ in 100",
    statLabel: "offer the menu as a PDF",
    points: [
      "At least 39 of the 100 offered their menu, or part of it, as a PDF download.",
      "Among pubs with a menu link we could find, that was more than half.",
    ],
    why: "PDFs are slow to open on a phone, awkward to read, hard for search engines and AI tools to use, and a pain to keep up to date.",
    fix: "Put the menu on a normal web page with real text, prices and dietary labels. Keep the PDF as an optional download for people who want to print it.",
    link: { href: "/blog/pdf-menu-costing-you-customers", label: "Why your PDF menu is costing you customers" },
  },
  {
    number: "04",
    title: "Three-quarters are invisible to the machines",
    stat: "3 in 100",
    statLabel: "include opening hours in structured data",
    bars: {
      caption: "Structured data on pub homepages (100 sites)",
      total: 100,
      items: [
        { label: "Any structured data", value: 71, tone: "mid" },
        { label: "Says what kind of business", value: 23, tone: "mid" },
        { label: "Uses BarOrPub", value: 8, tone: "good" },
        { label: "Includes opening hours", value: 3, tone: "good" },
      ],
    },
    points: [
      "Structured data (often called schema) is code that tells search engines and AI tools exactly what a business is: a pub, at this address, open these hours.",
      "71 in 100 had some, but mostly the generic kind that website builders add automatically (“this is a website”).",
    ],
    why: "As more people ask ChatGPT, Gemini or Google’s AI where to drink, those tools need to be confident about who you are, where you are and when you’re open.",
    fix: "Add LocalBusiness structured data using the BarOrPub type, with your address, phone number, opening hours and menu link. It’s a one-off job.",
    link: { href: "/blog/will-chatgpt-recommend-your-pub", label: "Will ChatGPT recommend your pub?" },
  },
  {
    number: "05",
    title: "The small things add up",
    stat: "49 in 100",
    statLabel: "have no tap-to-call link",
    points: [
      "49 in 100 had no tap-to-call link, so customers on a phone have to copy the number by hand.",
      "35 in 100 had no meta description, the short summary Google often shows under your name.",
      "64 in 100 had no Google Maps or directions link.",
      "Of the sites showing a copyright year, around 1 in 4 still showed 2024 or earlier. It’s small, but it makes a site look neglected.",
    ],
    why: "None of these lose you a customer on their own. Together they make a pub harder to choose than the one down the road.",
    fix: "Most of these are ten-minute jobs: a tel: link, a written meta description, a directions link and an up-to-date footer.",
  },
  {
    number: "06",
    title: "A cautionary tale about domain names",
    stat: "3",
    statLabel: "old pub web addresses now lead to gambling sites",
    points: [
      "When a domain name expires, anyone can buy it, and spammers snap up ones that still have links pointing at them.",
    ],
    why: "Old links from guides, Google listings and local press keep sending people to that address for years.",
    fix: "If you change your website or close a venue, keep renewing the old domain for a few years, or at least redirect it somewhere sensible.",
  },
];

const selfCheck = [
  { check: "This week’s opening hours are on your homepage", how: "Open your site on your phone. Can you see today’s hours without tapping anything?" },
  { check: "Your menu is a web page, not a PDF", how: "Tap your menu link. If a file downloads or a PDF viewer opens, that’s a no." },
  { check: "Your phone number is tap-to-call", how: "Tap the number on your phone. It should offer to ring straight away." },
  { check: "Google knows you’re a pub", how: "Paste your homepage into Google’s Rich Results Test and look for LocalBusiness or BarOrPub." },
  { check: "Your site loads fast on mobile", how: "Run it through Google PageSpeed Insights on mobile. Under 50 is poor; 90+ is good." },
  { check: "Your old domains still point home", how: "Type in any old web address you’ve used. It should land on your current site." },
];

const goodBasics = [
  { title: "Hours on the homepage", text: "This week’s opening and kitchen hours, day by day, where nobody has to look for them." },
  { title: "A menu as a web page", text: "Real text, prices and dietary labels that load fast and read well on a phone." },
  { title: "Tap-to-call (and a booking link)", text: "One tap to ring or book, right where people are already looking." },
  { title: "Structured data that says “pub”", text: "Your address, hours and type of business, in code Google and AI tools can read." },
];

const services = [
  {
    title: "Pub websites that get the basics right",
    text: "Fast custom sites with hours, menus and booking where customers look for them, and an editor your team can actually use.",
    link: { href: "/services/web-development/pub-website-design", label: "Pub website design" },
  },
  {
    title: "Being found for “pub near me”",
    text: "Google Business Profile, local SEO and the small fixes from this study, done properly and kept up to date.",
    link: { href: "/services/digital-marketing/pub-marketing", label: "Pub marketing" },
  },
  {
    title: "Getting recommended by AI",
    text: "Structured data, consistent listings and clear content, so ChatGPT and Google’s AI can confidently recommend you.",
    link: { href: "/services/geo-for-hospitality/ai-search-for-pubs", label: "AI search for pubs" },
  },
];

const faqs = [
  {
    question: "How fast should a pub website be?",
    answer:
      "In Google’s terms, a page’s main content should appear within 2.5 seconds for a good experience. In our test, only 7 of 95 pub websites managed that on a simulated slow mobile connection.",
  },
  {
    question: "Should a pub put its opening hours on the homepage?",
    answer:
      "Yes. “Are you open?” is the most common question people have about a pub. Put this week’s hours on the homepage, including food times and any holiday changes.",
  },
  {
    question: "Is a PDF menu bad for a pub website?",
    answer:
      "It’s not ideal. PDF menus are slow on phones, hard to read, and harder for search engines and AI tools to use. A normal web page is better, with the PDF as an optional extra.",
  },
  {
    question: "Does the study name any pubs?",
    answer:
      "No. The study is anonymous and we won’t share which pubs were included. It’s about the state of pub websites in general, not about naming and shaming.",
  },
  {
    question: "How can I check my own pub website?",
    answer:
      "Use the six checks on this page: hours on the homepage, a web-page menu, tap-to-call, structured data, mobile speed and old domains. Or ask us for a free website score and we’ll do it for you.",
  },
  {
    question: "Can journalists use the findings?",
    answer:
      "Yes. Please credit BEVV and link to this page. For the full anonymised data summary, comment or a practical piece for licensees, email hello@bevv.co.uk.",
  },
];

const toneClass: Record<Bar["tone"], string> = {
  good: "bg-ink",
  mid: "bg-ink/30",
  bad: "bg-accent",
};

function Bars({ caption, total, items }: { caption: string; total: number; items: Bar[] }) {
  return (
    <figure className="mt-8">
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="text-ink">{item.label}</span>
              <span className="font-semibold tabular-nums text-ink">{item.value}</span>
            </div>
            <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-line">
              <div
                className={`h-full rounded-full ${toneClass[item.tone]}`}
                style={{ width: `${(item.value / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-xs text-muted">{caption}</figcaption>
    </figure>
  );
}

export default function PubWebsiteStudyPage() {
  if (!isLive) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Report",
          "@id": `${siteUrl}${path}#report`,
          headline: "We checked 100 UK pub websites",
          name: "UK Pub Website Study 2027",
          description,
          url: `${siteUrl}${path}`,
          datePublished: "2027-01-25",
          inLanguage: "en-GB",
          author: { "@id": organizationId },
          publisher: { "@id": organizationId },
          about: ["Pub websites", "Website speed", "Local SEO", "Structured data"],
          spatialCoverage: { "@type": "Country", name: "United Kingdom" },
        }}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "UK Pub Website Study", path },
        ])}
      />

      {/* Hero */}
      <section className="w-full bg-paper">
        <Container className="grid grid-cols-1 gap-10 py-20 lg:grid-cols-2 lg:items-end lg:gap-16 lg:py-28">
          <div>
            <p className="font-sans text-sm font-semibold uppercase tracking-wide text-accent">
              The UK Pub Website Study 2027
            </p>
            <h1 className="mt-4 font-display text-[min(120px,max(9vw,min(18vw,4.5rem)))] leading-[0.85] tracking-wide text-ink">
              We checked 100 UK pub websites
            </h1>
            <p className="mt-6 max-w-xl font-display text-3xl leading-tight tracking-wide text-ink sm:text-4xl">
              Only 6 got the basics right. Where does yours land?
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={scoreHref} size="sm" sizeSm="md">
                Score my pub&rsquo;s website
              </Button>
              <Button href="#findings" variant="secondary" size="sm" sizeSm="md">
                See the findings
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted">
              Free, no obligation. The first pint&rsquo;s on us.
            </p>
          </div>
          <div className="max-w-xl space-y-5 text-ink/70">
            <p>
              We tested 100 independent pub websites from 40 towns and cities across the UK, checking
              the things customers and search engines care about most: speed on a phone, opening hours,
              menus, a way to get in touch, and whether Google and AI tools can tell it&rsquo;s a pub.
            </p>
            <p>
              Most are slow on a phone, more than a third hide their opening hours, and three-quarters
              give search engines and AI tools no clear signal that they&rsquo;re a pub at all.
            </p>
            <p>
              None of this is about naming and shaming. Running a pub is hard enough. But every one of
              these problems costs customers, and almost all of them are cheap to fix.
            </p>
          </div>
        </Container>
      </section>

      {/* Headline stats */}
      <section className="bg-ink">
        <Container className="py-20 lg:py-24">
          <h2 className="font-display text-5xl leading-none tracking-wide text-paper md:text-7xl">
            The headline numbers
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-3">
            {headlineStats.map((stat) => (
              <div key={stat.label} className="border-t border-paper/20 pt-6">
                <p className="font-display tracking-wide text-accent">
                  <span className="text-7xl leading-none md:text-8xl">{stat.value}</span>
                  <span className="ml-2 text-3xl text-paper/60">{stat.unit}</span>
                </p>
                <p className="mt-3 max-w-xs text-paper/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Key findings table */}
      <section className="border-t border-line bg-paper">
        <Container className="grid grid-cols-1 gap-10 py-20 lg:grid-cols-[3fr_7fr] lg:gap-16">
          <div>
            <h2 className="font-display text-4xl tracking-wide text-ink md:text-5xl">
              The key findings
            </h2>
            <p className="mt-5 text-muted">
              Speed results are out of 95 because 5 sites wouldn&rsquo;t complete Google&rsquo;s test.
              &ldquo;At least&rdquo; figures are minimums: where in doubt, we counted in the pub&rsquo;s favour.
            </p>
          </div>
          <table className="w-full border-t border-line text-left">
            <thead className="sr-only">
              <tr>
                <th>What we checked</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              {keyFindings.map((row) => (
                <tr
                  key={row.check}
                  className={row.highlight ? "bg-accent" : "border-b border-line"}
                >
                  <td
                    className={`px-4 py-4 pr-6 ${
                      row.highlight ? "rounded-l-xl font-semibold text-paper" : "text-ink"
                    }`}
                  >
                    {row.check}
                    {row.note && <span className="block text-sm text-muted">{row.note}</span>}
                  </td>
                  <td
                    className={`whitespace-nowrap px-4 py-4 text-right font-display tracking-wide ${
                      row.highlight ? "rounded-r-xl text-3xl text-paper" : "text-2xl text-ink"
                    }`}
                  >
                    {row.result}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Container>
      </section>

      {/* Findings */}
      <div id="findings" className="scroll-mt-24">
        {findings.map((finding, index) => (
          <section
            key={finding.number}
            className={`border-t border-line ${index % 2 === 0 ? "bg-mist" : "bg-paper"}`}
          >
            <Container className="grid grid-cols-1 gap-10 py-20 lg:grid-cols-[3fr_7fr] lg:gap-16">
              <div>
                <p className="font-display text-4xl tracking-wide text-accent">{finding.number}</p>
                <h2 className="mt-2 font-display text-4xl tracking-wide text-ink md:text-5xl">
                  {finding.title}
                </h2>
                <p className="mt-8 font-display text-6xl leading-none tracking-wide text-ink">
                  {finding.stat}
                </p>
                <p className="mt-2 text-muted">{finding.statLabel}</p>
                {finding.bars && <Bars {...finding.bars} />}
              </div>
              <div className="max-w-2xl space-y-6">
                <ul className="space-y-4">
                  {finding.points.map((point) => (
                    <li key={point} className="border-t border-line pt-4 text-ink/80">
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-line pt-6">
                  <h3 className="font-display text-2xl tracking-wide text-ink">Why it matters</h3>
                  <p className="mt-2 text-ink/80">{finding.why}</p>
                </div>
                <div className="rounded-2xl bg-ink p-6">
                  <h3 className="font-display text-2xl tracking-wide text-accent">The fix</h3>
                  <p className="mt-2 text-paper/80">{finding.fix}</p>
                </div>
                {finding.link && (
                  <Link
                    href={finding.link.href}
                    className="inline-block font-sans text-sm font-semibold uppercase tracking-wide text-ink underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                  >
                    {finding.link.label} &rarr;
                  </Link>
                )}
              </div>
            </Container>
          </section>
        ))}
      </div>

      {/* Platforms */}
      <section className="border-t border-line bg-paper">
        <Container className="grid grid-cols-1 gap-10 py-20 lg:grid-cols-[3fr_7fr] lg:gap-16">
          <h2 className="font-display text-4xl tracking-wide text-ink md:text-5xl">
            Is it the platform?
          </h2>
          <div className="max-w-2xl space-y-5 text-ink/80">
            <p>
              The pubs we tested used a wide mix: WordPress (50), Squarespace (15), Wix (10), Shopify
              (4) and a range of others.
            </p>
            <p>
              Fast and slow sites turned up on every platform. Speed comes down to how a site is built
              and looked after, not just which platform it uses.
            </p>
          </div>
        </Container>
      </section>

      {/* Where does your pub land? */}
      <section className="bg-ink">
        <Container className="grid grid-cols-1 gap-12 py-20 lg:grid-cols-[4fr_6fr] lg:gap-16 lg:py-28">
          <div>
            <h2 className="font-display text-5xl leading-none tracking-wide text-paper md:text-7xl">
              Where does your pub land?
            </h2>
            <p className="mt-6 max-w-md text-paper/70">
              Run these six checks on your own website. It takes about ten minutes. Or let us do it:
              we&rsquo;ll score your site against the study and send you the three fixes that would make
              the biggest difference.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={scoreHref} size="sm" sizeSm="md">
                Get my free website score
              </Button>
            </div>
            <p className="mt-4 text-sm text-paper/50">Only 6 in 100 pubs pass all of the first four.</p>
          </div>
          <ol className="space-y-0">
            {selfCheck.map((item, index) => (
              <li key={item.check} className="flex gap-6 border-t border-paper/20 py-5">
                <span className="font-display text-3xl tracking-wide text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-display text-2xl tracking-wide text-paper">{item.check}</p>
                  <p className="mt-1 text-sm text-paper/70">{item.how}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What good looks like */}
      <section className="border-t border-line bg-paper">
        <Container className="py-20">
          <h2 className="font-display text-4xl tracking-wide text-ink md:text-5xl">
            What good looks like
          </h2>
          <p className="mt-5 max-w-2xl text-muted">
            The 6 pubs that got all four basics right weren&rsquo;t the fanciest websites. They simply
            had these. None is expensive, and most could be done in an afternoon.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4 xl:gap-8">
            {goodBasics.map((item, index) => (
              <div key={item.title} className="border-t border-line pt-6">
                <p className="font-display text-4xl tracking-wide text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-3xl tracking-wide text-ink">{item.title}</h3>
                <p className="mt-3 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-ink/80">
            Want some inspiration?{" "}
            <Link
              href="/best-pub-websites"
              className="font-semibold underline decoration-accent underline-offset-4 hover:text-accent"
            >
              See the best pub websites in the UK
            </Link>
            .
          </p>
        </Container>
      </section>

      {/* How BEVV helps */}
      <section className="border-t border-line bg-mist">
        <Container className="grid grid-cols-1 gap-10 py-20 lg:grid-cols-[3fr_7fr] lg:gap-16">
          <div>
            <h2 className="font-display text-4xl tracking-wide text-ink md:text-5xl">
              Rather we fixed it?
            </h2>
            <p className="mt-5 text-muted">
              BEVV only works with pubs, taprooms and breweries. Everything in this study is something
              we fix for a living.
            </p>
          </div>
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {services.map((service) => (
                <div key={service.title} className="border-t border-line pt-6">
                  <h3 className="font-display text-2xl tracking-wide text-ink">{service.title}</h3>
                  <p className="mt-3 text-muted">{service.text}</p>
                  <Link
                    href={service.link.href}
                    className="mt-4 inline-block font-sans text-sm font-semibold uppercase tracking-wide text-ink underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                  >
                    {service.link.label} &rarr;
                  </Link>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-paper p-8">
              <p className="font-display text-2xl tracking-wide text-ink">
                The Bell &amp; Bear, Emberton
              </p>
              <p className="mt-3 text-ink/80">
                A community-owned village pub we rebuilt from a slow, plugin-heavy WordPress site. Mobile
                performance went from 61 to 97 on Google Lighthouse, with live opening hours in the header
                and a What&rsquo;s On diary the team runs themselves.
              </p>
              <Link
                href="/work/the-bell-and-bear"
                className="mt-4 inline-block font-sans text-sm font-semibold uppercase tracking-wide text-ink underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                See the case study &rarr;
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Method */}
      <section className="border-t border-line bg-paper">
        <Container className="py-20">
          <h2 className="font-display text-4xl tracking-wide text-ink md:text-5xl">
            How we did the study
          </h2>
          <dl className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 text-ink/80 md:grid-cols-3">
            {[
              [
                "Sample",
                "Pubs with a website on OpenStreetMap across 50 UK towns and cities. National pub companies, brewery estates and shared chain sites were excluded, and every site was checked for pub company ownership.",
              ],
              [
                "Exclusions",
                "Sites that didn\u2019t load, parked domains and listings pointing to the wrong business. We kept going until we had 100 working independent pub websites from 40 towns and cities.",
              ],
              [
                "Checks",
                "Each homepage and the first menu page we found were checked automatically for hours, PDF menus, booking and phone links, structured data and search basics, then spot-checked by hand.",
              ],
              [
                "Speed",
                "One Google Lighthouse test per site (mobile, simulated slow 4G), with one retry. 95 of 100 completed it. Lab scores vary, so treat them as a guide.",
              ],
              ["Date", "All checks were run in November 2026."],
              [
                "Limitations",
                "Automated checks can miss hours shown only in an image or an unlinked menu. Where in doubt, we counted in the pub\u2019s favour, so \u201cat least\u201d figures are minimums.",
              ],
            ].map(([term, detail]) => (
              <div key={term} className="border-t border-line pt-4">
                <dt className="font-display text-2xl tracking-wide text-ink">{term}</dt>
                <dd className="mt-1 text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-muted">
            Map data &copy; OpenStreetMap contributors, available under the Open Database Licence.
          </p>
        </Container>
      </section>

      {/* FAQs + press */}
      <section className="border-t border-line bg-mist">
        <Container className="grid grid-cols-1 gap-10 py-20 lg:grid-cols-[60fr_40fr] lg:gap-16">
          <div>
            <h2 className="mb-6 font-display text-4xl tracking-wide text-ink md:text-5xl">FAQs</h2>
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
          <div className="space-y-6 self-start">
          <div className="rounded-2xl bg-ink p-8">
            <h2 className="font-display text-4xl leading-none tracking-wide text-paper">
              Are you one of the 6?
            </h2>
            <p className="mt-4 text-paper/70">
              Send us your website and we&rsquo;ll score it against the study for free, with the
              three fixes that would win you the most customers. The first pint&rsquo;s on us.
            </p>
            <div className="mt-6">
              <Button href={scoreHref} size="sm" sizeSm="md">
                Score my pub&rsquo;s website
              </Button>
            </div>
          </div>
          <div className="rounded-2xl bg-paper p-8">
            <h2 className="font-display text-3xl tracking-wide text-ink">For journalists</h2>
            <p className="mt-3 text-muted">
              You&rsquo;re welcome to use the findings with credit to BEVV and a link to this page. For
              the anonymised data summary, comment from founder Joe Shipton, or a practical piece for
              licensees, get in touch.
            </p>
            <a
              href="mailto:hello@bevv.co.uk?subject=UK%20Pub%20Website%20Study"
              className="mt-5 inline-block font-sans text-sm font-semibold uppercase tracking-wide text-ink underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              hello@bevv.co.uk &rarr;
            </a>
          </div>
          </div>
        </Container>
      </section>

      {/* Further reading */}
      <section className="border-t border-line bg-paper">
        <Container className="py-20">
          <FurtherReading
            slugs={[
              "pdf-menu-costing-you-customers",
              "will-chatgpt-recommend-your-pub",
              "pub-near-me-local-seo-guide",
              "what-should-a-pub-website-cost",
            ]}
            bare
          />
        </Container>
      </section>
    </>
  );
}
