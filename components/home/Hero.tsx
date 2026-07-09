"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, PhoneCall, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { staggerContainer, staggerItem } from "@/lib/motion/variants";
import { Badge, Button, Container } from "@/components/ui";
import { GlowOrbs } from "@/components/ui";
import { HeroVisual } from "./HeroVisual";

const trustPoints = [
  "GST • Income Tax • ROC",
  "Transparent fixed pricing",
  "Zero missed deadlines",
];

/** Above-the-fold hero — the primary lead-capture surface. */
export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-24">
      <GlowOrbs />

      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-6"
          >
            <motion.div variants={staggerItem}>
              <Badge tone="royal" icon={<ShieldCheck size={14} aria-hidden />}>
                Trusted by 1,200+ businesses in Andhra Pradesh
              </Badge>
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="text-display-2xl font-semibold text-white"
            >
              Tax &amp; compliance,{" "}
              <span className="text-gradient">engineered simple.</span>
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="max-w-xl text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg"
            >
              From GST and income tax to company registration and ongoing
              compliance — Siri Tax Consultancy handles it all with the speed,
              transparency and precision your business deserves.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button
                href="/contact"
                size="lg"
                trailingIcon={<ArrowRight size={18} aria-hidden />}
              >
                Book a Free Consultation
              </Button>
              <Button
                href={siteConfig.contact.phoneHref}
                external
                size="lg"
                variant="outline"
                leadingIcon={<PhoneCall size={18} aria-hidden />}
              >
                {siteConfig.contact.phone}
              </Button>
            </motion.div>

            <motion.ul
              variants={staggerItem}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2"
            >
              {trustPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm text-foreground-muted"
                >
                  <CheckCircle2 size={16} className="text-accent-400" aria-hidden />
                  {point}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
