import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Phone } from "lucide-react";

const checklist = {
  kitchen: [
    "Clean inside microwave",
    "Clean glass surfaces",
    "Clean stovetop",
    "Clean outside of appliances",
    "Empty trash bins",
    "Clean backsplash",
    "Clean exterior of trash can",
    "Clean outside stove hood",
    "Sweep and mop floors",
    "Clean countertops",
    "Clean sink",
    "Clean mirrors",
    "Clean shelves",
    "Clean window blinds",
    "Clean baseboards",
    "Remove cobwebs",
    "Dust ceiling fans",
    "Dust furniture",
    "Polish metal appliances",
  ],
  bathrooms: [
    "Clean and sanitize shower",
    "Clean tub",
    "Polish faucets",
    "Clean mirrors",
    "Empty trash bins",
    "Clean and sanitize toilets",
    "Clean glass surfaces",
    "Sweep floors",
    "Clean countertops",
    "Clean shelves",
    "Mop floors",
    "Clean sink",
    "Clean window blinds",
    "Clean baseboards",
    "Remove cobwebs",
  ],
  bedrooms: [
    "Sweep floors",
    "Make beds",
    "Clean mirrors",
    "Clean shelves",
    "Empty trash bins",
    "Mop floors",
    "Dust furniture",
    "Vacuum floors",
    "Clean window blinds",
    "Clean baseboards",
    "Remove cobwebs",
    "Dust ceiling fans",
  ],
  livingAreas: [
    "Clean glass surfaces",
    "Empty trash bins",
    "Clean mirrors",
    "Clean shelves",
    "Mop floors",
    "Dust furniture",
    "Vacuum floors and rugs",
    "Clean window blinds",
    "Clean baseboards",
    "Remove cobwebs",
    "Dust ceiling fans",
  ],
};

export default function HotelAirbnbPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Hotel &amp; Airbnb Cleaning
            </h1>
            <p className="text-lg text-gray-light mb-8">
              Our Hotel &amp; Airbnb Cleaning Service ensures your property is
              spotless, welcoming, and ready to impress every guest. We simplify
              your hosting experience by offering customized cleaning plans
              tailored to your property&apos;s size, layout, and turnover needs.
              From quick refreshes to detailed cleanings, our team works
              efficiently to deliver consistent, high-quality results.
            </p>
            <p className="text-silver mb-8">
              Sit back while we handle the cleaning and prepare your space for a
              flawless guest experience.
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
              Our turnover cleaning service ensures your rental property is
              guest-ready every time.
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
              Impress Your Guests
            </h2>
            <p className="text-gray-light mb-8">
              Contact us today for a personalized quote. Let us help you deliver
              a five-star guest experience.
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
