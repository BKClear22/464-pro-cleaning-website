import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Check } from "lucide-react";

const benefits = [
  "Removes stains, odors, and embedded dirt",
  "Restores and sanitizes furniture",
  "Extends the life of your upholstery",
  "Safe for all fabric types",
  "Eliminates allergens and bacteria",
  "Professional-grade steam cleaning",
];

export default function UpholsteryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Upholstery Steam Cleaning
            </h1>
            <p className="text-lg text-gray-light mb-8">
              Restore and sanitize your furniture with our professional
              upholstery steam cleaning service. We remove stains, odors, and
              embedded dirt to bring new life to your sofas, chairs, and other
              upholstered furniture.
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
                <a href="tel:925-393-0520">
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
                Why Choose Professional Upholstery Cleaning?
              </h2>
              <p className="text-muted-foreground">
                Our professional steam cleaning deeply cleans and sanitizes your
                furniture, removing dirt and allergens that regular cleaning
                misses.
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
              Ready to Refresh Your Furniture?
            </h2>
            <p className="text-gray-light mb-8">
              Contact us today for a personalized quote. Our team will restore
              your upholstery to its former glory.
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
                <a href="tel:925-393-0520">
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
