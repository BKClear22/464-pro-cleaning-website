import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, X, Phone, ArrowRight } from "lucide-react";

const checklist = {
  kitchen: [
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
    "Dust and wipe furniture",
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
    "Wipe mirrors",
    "Clean window blinds",
    "Clean window sills",
  ],
};

const comparisonTable = [
  { task: "Clean Backsplash", standard: true, deep: true },
  { task: "Clean Baseboards", standard: false, deep: true },
  { task: "Clean Ceiling Fans", standard: false, deep: true },
  { task: "Remove Cobwebs", standard: true, deep: true },
  { task: "Clean Countertops", standard: true, deep: true },
  { task: "Disinfect Shower", standard: false, deep: true },
  { task: "Disinfect Toilet", standard: false, deep: true },
  { task: "Dust Furniture", standard: true, deep: true },
  { task: "Clean Entertainment System", standard: false, deep: true },
  { task: "Empty Trash Bins", standard: false, deep: true },
  { task: "Clean Exterior of Trash Bins", standard: true, deep: true },
  { task: "Clean Glass Surfaces", standard: true, deep: true },
  { task: "Sanitize High-Touch Areas", standard: false, deep: true },
  { task: "Clean Inside Cabinets", standard: false, deep: true },
  { task: "Clean Outside Cabinets", standard: true, deep: true },
  { task: "Clean Inside Microwave", standard: false, deep: true },
  { task: "Clean Mirrors", standard: true, deep: true },
  { task: "Mop Floors", standard: true, deep: true },
  { task: "Organize Loose Items", standard: false, deep: true },
  { task: "Clean Outside of Appliances", standard: true, deep: true },
  { task: "Clean Inside Appliances", standard: false, deep: true },
  { task: "Polish Faucets", standard: false, deep: true },
  { task: "Polish Metal Surfaces", standard: false, deep: true },
  { task: "Clean Shelves", standard: true, deep: true },
  { task: "Clean Sink", standard: true, deep: true },
  { task: "Clean Stovetop", standard: true, deep: true },
  { task: "Sweep Floors", standard: true, deep: true },
  { task: "Clean Tub", standard: true, deep: true },
  { task: "Clean Under Appliances", standard: false, deep: true },
  { task: "Clean Under Furniture", standard: false, deep: true },
  { task: "Vacuum Floors & Rugs", standard: true, deep: true },
  { task: "Clean Window Blinds", standard: false, deep: true },
  { task: "Clean Window Sills", standard: false, deep: true },
];

export default function DeepCleanPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Deep Clean</h1>
            <p className="text-lg text-gray-light mb-4">
              Experience a higher standard of cleanliness with our Deep Cleaning
              Service. This detailed, top-to-bottom cleaning targets built-up
              dirt, grime, and often-overlooked areas to leave your home
              refreshed, sanitized, and inviting.
            </p>
            <p className="text-silver mb-8">
              Our Deep Clean includes everything in our Standard Clean, plus
              additional services.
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

      {/* Checklist Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              What&apos;s Included
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our deep cleaning service covers every corner of your home with
              meticulous attention to detail.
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

      {/* Comparison Table */}
      <section className="py-16 md:py-24 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Standard Clean vs. Deep Clean
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A Standard Clean is ideal for regular maintenance. A Deep Clean
              includes everything in a Standard Clean but goes much further,
              targeting hidden dirt and buildup in hard-to-reach areas.
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-navy text-white">
                      <th className="text-left py-4 px-6 font-semibold">
                        Cleaning Task
                      </th>
                      <th className="text-center py-4 px-4 font-semibold">
                        Standard
                      </th>
                      <th className="text-center py-4 px-4 font-semibold">
                        Deep
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonTable.map((row, index) => (
                      <tr
                        key={row.task}
                        className={index % 2 === 0 ? "bg-white" : "bg-gray-cool"}
                      >
                        <td className="py-3 px-6 text-navy">{row.task}</td>
                        <td className="py-3 px-4 text-center">
                          {row.standard ? (
                            <Check className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-gray-400 mx-auto" />
                          )}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {row.deep ? (
                            <Check className="h-5 w-5 text-green-600 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-gray-400 mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternative CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-navy mb-4">
              Looking for routine upkeep instead?
            </h3>
            <p className="text-muted-foreground mb-6">
              Check out our Standard Clean for regular maintenance.
            </p>
            <Button
              asChild
              className="border-2 border-navy bg-transparent text-navy hover:bg-navy hover:text-white"
            >
              <Link href="/services/standard-clean">
                View Standard Clean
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
              Ready for a Deep Clean?
            </h2>
            <p className="text-gray-light mb-8">
              Contact us today for a personalized quote. Our team is ready to
              deliver a thorough, top-to-bottom clean.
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
