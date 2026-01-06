import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Phone } from "lucide-react";

const checklist = {
  kitchen: [
    "Clean inside oven",
    "Clean inside refrigerator",
    "Clean backsplash",
    "Clean baseboards",
    "Dust ceiling fans",
    "Clean and disinfect countertops",
    "Clean glass surfaces",
    "Sanitize handles and light switches",
    "Clean inside microwave",
    "Clean exterior of trash can",
    "Clean outside of appliances",
    "Polish metal appliances",
    "Scrub sink",
    "Clean shelves",
    "Clean stovetop",
    "Sweep and mop floors",
    "Clean under appliances",
    "Clean under furniture",
    "Clean window blinds",
    "Wipe mirrors",
  ],
  bathrooms: [
    "Clean baseboards",
    "Disinfect countertops",
    "Disinfect toilets",
    "Empty trash bins",
    "Sanitize handles and light switches",
    "Clean inside cabinets",
    "Mop floors",
    "Organize loose items",
    "Polish faucets",
    "Polish mirrors",
    "Scrub shower",
    "Scrub sink",
    "Scrub tub",
    "Clean under appliances",
    "Clean window blinds",
    "Clean window sills",
  ],
  bedrooms: [
    "Clean baseboards",
    "Dust ceiling fans",
    "Dust and clean furniture",
    "Empty trash bins",
    "Sanitize handles and light switches",
    "Mop floors",
    "Polish mirrors",
    "Clean shelves",
    "Sweep floors",
    "Clean under appliances",
    "Vacuum floors",
    "Clean window blinds",
    "Clean window sills",
  ],
  livingAreas: [
    "Clean baseboards",
    "Dust ceiling fans",
    "Dust and wipe all surfaces",
    "Empty trash bins",
    "Clean entertainment systems",
    "Clean inside cabinets",
    "Light dusting of furniture",
    "Mop floors",
    "Clean shelves",
    "Sweep floors",
    "Clean under appliances",
    "Clean under furniture",
    "Vacuum floors",
    "Polish mirrors",
    "Clean window blinds",
    "Clean window sills",
  ],
};

export default function MoveInOutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Move-In / Move-Out Clean
            </h1>
            <p className="text-lg text-gray-light mb-4">
              Our Move-In / Move-Out Cleaning is our most comprehensive service,
              designed to deliver a full-home deep clean with all the detailed
              extras you expect. From cleaning inside appliances, cabinets, and
              drawers to addressing every overlooked corner, this service
              ensures the home is left spotless, sanitized, and move-in ready.
            </p>
            <p className="text-silver mb-8">
              This service includes everything in our Standard and Deep Clean
              packages, plus additional services.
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
      <section className="py-16 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-6">
              Why Choose Move-In/Move-Out Cleaning?
            </h2>
            <p className="text-muted-foreground">
              Whether you&apos;re selling a home, preparing for showings, or
              moving out of a rental, a professionally cleaned space makes all
              the difference. A spotless home increases market appeal, helps
              maximize resale value, and gives renters the best chance of
              securing their full security deposit. Our goal is to leave the
              property in pristine, move-in–ready condition.
            </p>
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
              Our most comprehensive cleaning package covers every detail of
              your home.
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
              Moving Soon?
            </h2>
            <p className="text-gray-light mb-8">
              Contact us today for a personalized quote. Let us handle the
              cleaning so you can focus on your move.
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
