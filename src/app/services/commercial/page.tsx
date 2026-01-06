import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Phone } from "lucide-react";

const checklist = {
  officeAreas: [
    "Wipe and sanitize furniture",
    "Disinfect all surfaces",
    "Clean windows and glass surfaces",
    "Vacuum carpets and rugs",
    "Sweep and mop floors",
    "Sanitize high-touch areas",
    "Empty and sanitize trash bins",
  ],
  breakAreas: [
    "Clean and disinfect countertops",
    "Sanitize tables and chairs",
    "Refill soap, paper towel, and sanitizer dispensers",
    "Sweep and mop floors",
    "Empty and sanitize trash bins",
  ],
  restrooms: [
    "Disinfect all surfaces",
    "Clean and sanitize toilets",
    "Clean mirrors and fixtures",
    "Refill soap, paper towel, and toilet paper dispensers",
    "Sweep and mop floors",
    "Empty and sanitize trash bins",
  ],
  hallwaysCommon: [
    "Wipe and sanitize furniture",
    "Dust and wipe all surfaces",
    "Vacuum carpets",
    "Sweep and mop floors",
    "Sanitize high-touch areas",
    "Empty and sanitize trash bins",
  ],
};

export default function CommercialPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Commercial Cleaning
            </h1>
            <p className="text-lg text-gray-light mb-8">
              Elevate your business environment with our professional commercial
              cleaning services. We deliver a comprehensive, detail-oriented
              cleaning experience tailored to your workspace and operational
              needs. Choose from weekly, bi-weekly, or monthly service options,
              each customized to ensure every area receives the attention it
              deserves.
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
              Our commercial cleaning service covers all areas of your business
              to maintain a professional, hygienic environment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Office Areas */}
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy">Office Areas</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {checklist.officeAreas.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-steel flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Break Areas */}
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy">Break Areas</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {checklist.breakAreas.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-steel flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Restrooms */}
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy">Restrooms</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {checklist.restrooms.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-steel flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Hallways & Common Areas */}
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy">
                  Hallways &amp; Common Areas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {checklist.hallwaysCommon.map((item) => (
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
              Ready to Elevate Your Workspace?
            </h2>
            <p className="text-gray-light mb-8">
              Contact us today for a personalized quote. Each cleaning plan is
              customized to meet your business&apos;s specific needs.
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
