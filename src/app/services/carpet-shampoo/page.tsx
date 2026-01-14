import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Check } from "lucide-react";

const benefits = [
  "Deeply removes embedded dirt and stains",
  "Eliminates odors and allergens",
  "Restores carpet appearance and texture",
  "Extends the lifespan of your carpets",
  "Safe for families and pets",
  "Professional-grade equipment and solutions",
];

export default function CarpetShampooPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Carpet Shampoo
            </h1>
            <p className="text-lg text-gray-light mb-8">
              Refresh and revive your carpets with our professional carpet
              shampoo service. Designed to deeply clean carpet fibers, this
              service removes embedded dirt, stains, and odors—restoring your
              carpets&apos; appearance and extending their lifespan. Ideal for
              high-traffic areas, homes with pets, or routine carpet
              maintenance, our carpet shampoo leaves your space feeling cleaner
              and healthier.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-navy-light hover:bg-steel text-white"
              >
                <Link href="/contact">Get a Quote</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="border-2 border-white bg-transparent text-white hover:bg-white/10"
              >
                <a href="tel:267-365-7201">
                  <Phone className="mr-2 h-5 w-5" />
                  Book Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
                Why Choose Professional Carpet Cleaning?
              </h2>
              <p className="text-muted-foreground">
                Our professional carpet shampoo service delivers results that
                regular vacuuming simply can&apos;t achieve.
              </p>
            </div>
            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-4">
                  <Check className="h-6 w-6 text-steel flex-shrink-0 mt-0.5" />
                  <span className="text-lg text-navy">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Revive Your Carpets?
            </h2>
            <p className="text-gray-light mb-8">
              Contact us today for a personalized quote. Our team is ready to
              bring new life to your carpets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-navy-light hover:bg-steel text-white"
              >
                <Link href="/contact">Request a Quote</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="border-2 border-white bg-transparent text-white hover:bg-white/10"
              >
                <a href="tel:267-365-7201">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
