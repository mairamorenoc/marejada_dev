import { Calendar, Clock, MapPin, Waves } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

type HeroInfoItem = {
  label: string;
  value: string;
  icon: "calendar" | "clock" | "map";
};

type HeroSectionProps = {
  eyebrow: string;
  title: string;
  highlightedTitle?: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  primaryButtonLabel: string;
  primaryButtonHref: string;
  secondaryButtonLabel: string;
  secondaryButtonHref: string;
  infoItems: HeroInfoItem[];
};

const icons = {
  calendar: Calendar,
  clock: Clock,
  map: MapPin,
};

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export function HeroSection({
  eyebrow,
  title,
  highlightedTitle,
  description,
  imageSrc,
  /*imageAlt,*/ /*Use only when using img tag */
  primaryButtonLabel,
  primaryButtonHref,
  secondaryButtonLabel,
  secondaryButtonHref,
  infoItems,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-[85vh] w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed" /* DONT FORGET: md:bg-fixed apply parallax efx ONLY on Desktop! */
            /* Backgrund img style */
            style={{
            backgroundImage: `url(${imageSrc})`,
            }}
            aria-hidden="true" /* Mark as decorative - cause' NO ariaAlt when using div + bkg img! */
        />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-32 text-white">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-orange-500/25 px-4 py-2 text-xs uppercase tracking-[0.2em] backdrop-blur">
            <Waves className="h-4 w-4" />
            {eyebrow}
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            {title}{" "}
            {highlightedTitle && (
              <span className="text-white-300">{highlightedTitle}</span>
            )}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={primaryButtonHref}
              className="rounded-lg bg-[#c83406] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#a82c05]"
            >
              {primaryButtonLabel}
            </a>

            <a
              href={secondaryButtonHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1c6c78] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#155a63]"
            >
              <FaInstagram className="h-4 w-4" />
              {secondaryButtonLabel}
            </a>
          </div>

          <motion.div 
          className="mt-10 grid gap-3 sm:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {infoItems.map((item) => {
              const Icon = icons[item.icon];

              return (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur"
                >
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/70">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </div>

                  <div className="mt-1 font-medium">{item.value}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}