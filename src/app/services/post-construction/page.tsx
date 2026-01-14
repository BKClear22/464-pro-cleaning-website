import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Phone } from "lucide-react";

const checklist = {
  kitchen: [
    "Sweep and mop floors",
    "Wipe down walls",
    "Dust and wipe all surfaces",
    "Clean cabinets and drawers",
    "Clean appliances",
    "Dust light fixtures",
    "Clean and disinfect sink",
  ],
  bathrooms: [
    "Sweep and mop floors",
    "Wipe down walls",
    "Dust and wipe all surfaces",
    "Clean and disinfect fixtures",
    "Clean cabinets and drawers",
    "Scrub and disinfect shower",
    "Clean and disinfect toilet",
  ],
  bedrooms: [
    "Sweep and mop floors",
    "Dust and wipe all surfaces",
    "Wipe down walls",
    "Dust light fixtures",
    "Clean furniture",
    "Vacuum and clean carpets",
  ],
  livingAreas: [
    "Dust and wipe all surfaces",
    "Wipe down walls",
    "Vacuum and/or mop floors",
    "Dust light fixtures",
    "Wipe down furniture",
    "Clean windows and blinds",
  ],
};

export default function PostConstructionPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Post-Construction Cleaning
            </h1>
            <p className="text-lg text-gray-light mb-8">
              Our Post-Construction Cleaning Service transforms newly built or
              renovated spaces into spotless, move-in–ready environments. We
              eliminate construction dust, debris, and residue while paying
              close attention to every detail—leaving your space clean, safe,
              and inviting. With customized cleaning plans tailored to your
              project and preferences, we help ensure a smooth and stress-free
              transition after construction.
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
                  Book Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              What&apos;s Included
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our post-construction cleaning removes all traces of construction
              work, leaving your space ready for occupancy.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Kitchen */}
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy">Kitchen</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {checklist.kitchen.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-steel flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Bathrooms */}
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy">Bathrooms</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {checklist.bathrooms.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-steel flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Bedrooms */}
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy">Bedrooms</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {checklist.bedrooms.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-steel flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Living Areas */}
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy">Living Areas</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {checklist.livingAreas.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-steel flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Finished Construction?
            </h2>
            <p className="text-gray-light mb-8">
              Contact us today for a personalized quote. We&apos;ll make your
              new space move-in ready.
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
