import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { HomeCTA } from "@/components/home/HomeCTA";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Mission } from "@/components/home/Mission";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Mission />
      <Features />
      <HowItWorks />
      <HomeCTA />

    </div>
  );
}
