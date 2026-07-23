import { MapPin, Clock, Navigation, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { business } from "@/lib/site-data";

export default function Location() {
  return (
    <section id="visit" className="relative bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-10 items-stretch">
        <Reveal className="flex flex-col justify-between glass rounded-3xl p-8 md:p-10">
          <div>
            <span className="label-mono text-amber text-sm font-semibold uppercase">
              Visit Us
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3">
              Walk in. Compare. Decide.
            </h2>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <MapPin size={20} className="shrink-0 text-amber mt-0.5" />
                <div>
                  <div className="text-white font-medium">Address</div>
                  <div className="text-white/55 text-sm mt-1">
                    {business.address.line1}
                    <br />
                    {business.address.line2}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock size={20} className="shrink-0 text-amber mt-0.5" />
                <div>
                  <div className="text-white font-medium">Opening Hours</div>
                  <div className="text-white/55 text-sm mt-1 space-y-0.5">
                    <div>Mon – Thu: 11:00 AM – 8:00 PM</div>
                    <div>Friday: Closed</div>
                    <div>Sat – Sun: 11:00 AM – 8:00 PM</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone size={20} className="shrink-0 text-amber mt-0.5" />
                <div>
                  <div className="text-white font-medium">Phone</div>
                  <a
                    href={`tel:${business.phoneHref}`}
                    className="text-white/55 text-sm mt-1 hover:text-amber transition-colors"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a
            href={business.address.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center justify-center gap-2 rounded-full bg-amber px-7 py-3.5 text-sm font-semibold text-charcoal hover:bg-amber-2 transition-colors"
          >
            <Navigation size={16} />
            Get Directions
          </a>
        </Reveal>

        <Reveal className="h-full min-h-[360px]">
          <div className="relative h-full min-h-[360px] rounded-3xl overflow-hidden glass">
            <iframe
              title="Laptop House location map"
              src={business.address.mapsEmbedSrc}
              loading="lazy"
              className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.1] invert-0"
              style={{ border: 0, filter: "invert(0.92) hue-rotate(180deg) contrast(0.9)" }}
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
