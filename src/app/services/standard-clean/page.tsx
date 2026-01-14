import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Phone, ArrowRight } from "lucide-react";

const checklist = {
  kitchen: [
    "Clean backsplash",
    "Wipe countertops",
    "Clean glass surfaces",
    "Wipe mirrors",
    "Wipe sink",
    "Clean stovetop",
    "Wipe shelves",
    "Clean exterior of trash can",
    "Clean outside of appliances",
    "Sweep floors",
  ],
  bathrooms: [
    "Wipe cabinets",
    "Clean countertops",
    "Wipe mirrors",
    "Clean sink",
    "Wipe shower",
    "Clean toilet",
    "Wipe tub",
    "Mop floors",
  ],
  bedrooms: [
    "Dust and wipe all surfaces",
    "Light dusting of furniture",
    "Clean shelves",
    "Wipe mirrors",
    "Sweep floors",
    "Vacuum floors",
  ],
  livingAreas: [
    "Dust and wipe all surfaces",
    "Light dusting of furniture",
    "Clean shelves",
    "Wipe mirrors",
    "Sweep floors",
    "Vacuum floors",
  ],
};

export default function StandardCleanPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Standard Clean
            </h1>
            <p className="text-lg text-gray-light mb-8">
              Our Standard Clean covers all the essential services needed to
              maintain a fresh, tidy home. It&apos;s ideal for routine upkeep
              and is most commonly scheduled weekly or bi-weekly to manage
              everyday messes and keep your space consistently clean.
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

      {/* Checklist Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              What&apos;s Included
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our standard cleaning covers all essential areas of your home.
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

      {/* Upgrade CTA */}
      <section className="py-16 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-navy mb-4">
              Want a more detailed service?
            </h3>
            <p className="text-muted-foreground mb-6">
              Check out our Deep Clean for a more thorough cleaning experience.
            </p>
            <Button
              asChild
              className="border-2 border-navy bg-transparent text-navy hover:bg-navy hover:text-white"
            >
              <Link href="/services/deep-clean">
                View Deep Clean
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Schedule?
            </h2>
            <p className="text-gray-light mb-8">
              Contact us today for a personalized quote. Our team is ready to
              help keep your space consistently clean.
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
