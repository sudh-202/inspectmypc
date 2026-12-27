import Link from "@/components/Link";

const USES = [
  { img: "use-game", alt: "A game controller leaning on a graphics card", title: "Before buying a game", text: "Check your card against the publisher's list first.", href: "/can-my-gpu-run/", cta: "Can my GPU run it?", wide: true },
  { img: "use-used", alt: "A second-hand laptop with a price tag and a magnifying glass", title: "Buying used", text: "Test pixels, keys and battery before you pay.", href: "/dead-pixel-test/", cta: "Dead pixel test", wide: false },
  { img: "use-call", alt: "A webcam and microphone in front of an amber ring light", title: "Before a call or exam", text: "Webcam, microphone and connection in a minute.", href: "/webcam-test/", cta: "Webcam test", wide: false },
  { img: "use-remote", alt: "Two laptops joined by one glowing cord", title: "Helping someone far away", text: "They open one page, press Copy report and send it to you.", href: "/check-my-pc/", cta: "Open the report", wide: true },
];

/** Four moments when people reach for the site, each a picture that links to the tool for it. */
export default function UsedFor() {
  return (
    <>
      <h2 className="text-3xl sm:text-4xl">Who uses a browser-based PC check</h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {USES.map((u) => (
          <li key={u.img} className={u.wide ? "lg:col-span-3" : "lg:col-span-2"}>
            <Link href={u.href} className="stage group relative block h-80 overflow-hidden rounded-xl sm:h-96">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/home/${u.img}.webp`} alt={u.alt} width={900} height={675} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <span className="shade shade-card" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 block p-5 sm:p-6">
                <span role="heading" aria-level={3} className="block font-display text-2xl font-extrabold leading-tight">{u.title}</span>
                <span className="mt-1.5 block max-w-sm text-muted">{u.text}</span>
                <span className="mt-3 inline-block font-semibold text-accent underline-offset-4 group-hover:underline">{u.cta}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
