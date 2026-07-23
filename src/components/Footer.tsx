import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { business } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="relative bg-charcoal border-t border-white/5 pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="font-display text-xl font-bold text-white">
            Laptop <span className="text-gradient-amber">House</span>
          </div>
          <div className="font-hindi text-sm text-white/50 mt-1">लैपटॉप हाउस</div>
          <p className="text-sm text-white/50 mt-4 leading-relaxed">
            Kanpur&apos;s most trusted laptop destination since {business.founded}.
            Genuine products, honest service.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Visit Us</h4>
          <div className="flex gap-2 text-sm text-white/60">
            <MapPin size={16} className="shrink-0 mt-0.5 text-amber" />
            <span>
              {business.address.line1}
              <br />
              {business.address.line2}
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Hours</h4>
          <div className="flex gap-2 text-sm text-white/60">
            <Clock size={16} className="shrink-0 mt-0.5 text-amber" />
            <span>
              Mon–Thu, Sat–Sun: 11 AM – 8 PM
              <br />
              Friday: Closed
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white mb-4">Contact</h4>
          <div className="flex flex-col gap-2 text-sm text-white/60">
            <a
              href={`tel:${business.phoneHref}`}
              className="flex items-center gap-2 hover:text-amber transition-colors"
            >
              <Phone size={16} className="text-amber" />
              {business.phoneDisplay}
            </a>
            <a
              href="mailto:info@laptophousekanpur.in"
              className="flex items-center gap-2 hover:text-amber transition-colors"
            >
              <Mail size={16} className="text-amber" />
              info@laptophousekanpur.in
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 text-center text-xs text-white/35">
        © {new Date().getFullYear()} Laptop House · Somdutt Plaza, Civil Lines, Kanpur
      </div>
    </footer>
  );
}
