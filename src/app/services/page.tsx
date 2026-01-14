import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sparkles,
  Home,
  Building2,
  Truck,
  Hotel,
  HardHat,
  SprayCan,
  Grid3X3,
  Sofa,
  ArrowRight,
  Phone,
} from "lucide-react";

const mainServices = [
  {
    title: "Standard Clean",
    description: "A reliable option for routine upkeep and a quick, efficient clean that keeps your space fresh.",
    icon: Home,
    href: "/services/standard-clean",
  },
  {
    title: "Deep Clean",
    description: "Targets hard-to-reach and often overlooked areas, delivering a detailed top-to-bottom clean.",
    icon: Sparkles,
    href: "/services/deep-clean",
  },
  {
    title: "Move-In/Move-Out Clean",
    description: "Take the stress out of moving. We handle the mess so you can focus on settling in or moving on.",
    icon: Truck,
    href: "/services/move-in-out",
  },
  {
    title: "Commercial Clean",
    description: "Maintain a clean, professional, and hygienic workspace that meets health and safety standards.",
    icon: Building2,
    href: "/services/commercial",
  },
  {
    title: "Hotel & Airbnb Clean",
    description: "Create a spotless, welcoming space that leaves guests with a great first impression.",
    icon: Hotel,
    href: "/services/hotel-airbnb",
  },
  {
    title: "Post-Construction Clean",
    description: "We remove dust, debris, and leftover materials to make your space move-in ready after construction.",
    icon: HardHat,
    href: "/services/post-construction",
  },
];

const specialtyServices = [
  {
    title: "Carpet Shampoo",
    description: "Deeply removes stains, dirt, and odors—leaving carpets fresh and revitalized.",
    icon: SprayCan,
    href: "/services/carpet-shampoo",
  },
  {
    title: "Tile & Grout Cleaning",
    description: "Eliminates built-up grime and grease, followed by a professional sealant for long-lasting results.",
    icon: Grid3X3,
    href: "/services/tile-grout",
  },
  {
    title: "Upholstery Steam Cleaning",
    description: "Restores and sanitizes furniture by removing stains, odors, and embedded dirt.",
    icon: Sofa,
    href: "/services/upholstery",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Home, Office, or Business?{" "}
              <span className="text-steel">Let&apos;s Clean It.</span>
            </h1>
            <p className="text-lg text-gray-light mb-8">
              Proudly serving the Bucks County, Philadelphia, and surrounding areas.
              Book your professional cleaning in just 60 seconds.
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
                  267-365-7201
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Our Cleaning Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From routine upkeep to comprehensive deep cleaning, we have the
              perfect solution for your space.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainServices.map((service) => (
              <Card
                key={service.title}
                className="group hover:shadow-lg transition-all duration-300 border-gray-light hover:border-steel"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gray-cool flex items-center justify-center mb-4 group-hover:bg-navy transition-colors">
                    <service.icon className="h-6 w-6 text-navy group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-navy">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-steel hover:text-navy font-medium transition-colors"
                  >
                    More Info
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Services */}
      <section className="py-16 md:py-24 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Specialty Cleaning Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional treatments for carpets, tile, and upholstery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {specialtyServices.map((service) => (
              <Card
                key={service.title}
                className="group hover:shadow-lg transition-all duration-300 border-gray-light hover:border-steel bg-white"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gray-cool flex items-center justify-center mb-4 group-hover:bg-navy transition-colors">
                    <service.icon className="h-6 w-6 text-navy group-hover:text-white transition-colors" />
                  </div>
                  <CardTitle className="text-navy">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={service.href}
                    className="inline-flex items-center text-steel hover:text-navy font-medium transition-colors"
                  >
                    More Info
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              A Simple 3-Step Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy text-white text-2xl font-bold mb-4">
                01
              </div>
              <h3 className="text-xl font-semibold text-navy mb-2">
                Get Started
              </h3>
              <p className="text-muted-foreground">
                Reach out to us today or select the cleaning service above that
                best fits your needs.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy text-white text-2xl font-bold mb-4">
                02
              </div>
              <h3 className="text-xl font-semibold text-navy mb-2">
                Customize Your Cleaning
              </h3>
              <p className="text-muted-foreground">
                Choose a one-time, weekly, bi-weekly, or monthly service and
                share any important details, notes, or preferences.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy text-white text-2xl font-bold mb-4">
                03
              </div>
              <h3 className="text-xl font-semibold text-navy mb-2">
                Relax & Enjoy
              </h3>
              <p className="text-muted-foreground">
                Sit back while our fully equipped, professional cleaners take
                care of everything—delivering a smooth, stress-free cleaning
                experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
