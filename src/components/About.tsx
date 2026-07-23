import Reveal from "./Reveal";
import { business } from "@/lib/site-data";
import { ShieldCheck, Store, Users } from "lucide-react";

const stats = [
  { icon: Store, label: `Since ${business.founded}`, value: `${business.yearsTrusted}+ Years` },
  { icon: Users, label: "Happy Customers", value: "1,533+ Reviews" },
  { icon: ShieldCheck, label: "Genuine Products", value: "100% Authentic" },
];

export default function About() {
  return (
    <section id="about" className="relative bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden glass">
            <div className="absolute inset-0 bg-gradient-to-br from-amber/15 via-transparent to-blue/10" />
            <div className="absolute inset-0 bg-circuit opacity-40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
              <span className="font-display text-2xl font-bold text-white">
                Somdutt Plaza
              </span>
              <span className="text-white/50 text-sm mt-2">
                Civil Lines, Kanpur — our flagship showroom floor
              </span>
              <span className="mt-6 text-xs uppercase tracking-[0.2em] text-amber/80">
                Store photography coming soon
              </span>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="label-mono text-amber text-sm font-semibold uppercase">
              About Laptop House
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mt-3 leading-tight">
              A Civil Lines landmark for laptops,
              <br className="hidden md:block" /> built on trust since {business.founded}
            </h2>
            <p className="font-hindi text-white/50 mt-2">
              {business.taglineHi}
            </p>
            <p className="text-white/60 mt-5 leading-relaxed">
              For {business.yearsTrusted}+ years, Laptop House at Somdutt Plaza has
              been Kanpur&apos;s go-to address for an abundant range of laptops —
              from student essentials to gaming rigs to business fleets. Every
              unit that leaves our counter is genuine, backed by warranty, and
              followed up with real service — not just a sale.
            </p>
            <p className="text-white/60 mt-4 leading-relaxed">
              Walk in, compare models side by side, and talk to people who
              actually know the hardware. That&apos;s the difference {business.yearsTrusted}
              {" "}years in one location makes.
            </p>
          </Reveal>

          <Reveal className="mt-10 grid grid-cols-3 gap-4" stagger={0.1}>
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <s.icon size={20} className="mx-auto text-amber" />
                <div className="label-mono text-base font-bold text-white mt-2">
                  {s.value}
                </div>
                <div className="text-[11px] text-white/45 mt-0.5">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
