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
  Shield,
  Leaf,
  Clock,
  MapPin,
  ArrowRight,
  Phone,
} from "lucide-react";

const services = [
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
    title: "Move-In/Move-Out",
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
    title: "Hotel & Airbnb",
    description: "Create a spotless, welcoming space that leaves guests with a great first impression.",
    icon: Hotel,
    href: "/services/hotel-airbnb",
  },
  {
    title: "Post-Construction",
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

const steps = [
  {
    number: "01",
    title: "Get Started",
    description: "Reach out to us today or select the cleaning service that best fits your needs.",
  },
  {
    number: "02",
    title: "Customize Your Cleaning",
    description: "Choose a one-time, weekly, bi-weekly, or monthly service and share any important details or preferences.",
  },
  {
    number: "03",
    title: "Relax & Enjoy",
    description: "Sit back while our fully equipped, professional cleaners take care of everything—delivering a smooth, stress-free experience.",
  },
];

const features = [
  {
    title: "High Standards",
    description: "We hold our cleaners to the highest standards, including comprehensive background checks, careful vetting, and full insurance coverage.",
    icon: Shield,
  },
  {
    title: "Safe & Sanitary",
    description: "Your health and safety come first. We use only eco-friendly cleaning products that are safe for your family, guests, and pets.",
    icon: Leaf,
  },
  {
    title: "Fully Insured",
    description: "We're fully licensed and insured for your peace of mind. Our cleaners are carefully vetted and covered.",
    icon: Clock,
  },
  {
    title: "Proudly Local",
    description: "As a local business, we're continually improving our services. Choosing us means supporting your community.",
    icon: MapPin,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy opacity-90" />
        <div className="container mx-auto px-4 py-12 sm:py-16 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              Home, Office, or Business?{" "}
              <span className="text-steel">Let&apos;s Clean It.</span>
            </h1>
            <p className="text-steel text-lg sm:text-xl md:text-2xl font-medium mb-2 sm:mb-3">
              Your reset, our routine.
            </p>
            <p className="text-base sm:text-lg md:text-xl text-gray-light mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Proudly serving Bucks County, Philadelphia, and surrounding areas.
              Licensed &amp; Insured. Book your professional cleaning in just 60 seconds.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
              <Button
                asChild
                size="lg"
                className="bg-navy-light hover:bg-steel text-white text-base sm:text-lg px-6 sm:px-8 min-h-[48px] w-full sm:w-auto"
              >
                <Link href="/contact">Request a Quote</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="border-2 border-white bg-transparent text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 min-h-[48px] w-full sm:w-auto"
              >
                <Link href="/services">View Services</Link>
              </Button>
            </div>
            <div className="mt-6 sm:mt-8">
              <a
                href="tel:267-365-7201"
                className="inline-flex items-center gap-2 text-silver hover:text-white active:text-white transition-colors min-h-[44px] px-4"
              >
                <Phone className="h-5 w-5" />
                <span className="text-base sm:text-lg">267-365-7201</span>
              </a>
            </div>
          </div>
        </div>
        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-3 sm:mb-4">
              Our Cleaning Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
              From routine upkeep to deep cleaning, we offer comprehensive
              solutions for homes and businesses.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service) => (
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
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Services Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-3 sm:mb-4">
              Specialty Cleaning Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
              Professional treatments for carpets, tile, and upholstery.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {specialtyServices.map((service) => (
              <Card
                key={service.title}
                className="group hover:shadow-lg transition-all duration-300 border-gray-light hover:border-steel"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center mb-4 group-hover:bg-navy transition-colors">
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
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-3 sm:mb-4">
              A Simple 3-Step Process
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-2">
              Getting your space professionally cleaned has never been easier.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center px-4 sm:px-0">
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-navy text-white text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gray-light" />
                )}
                <h3 className="text-lg sm:text-xl font-semibold text-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              What Sets Us Apart?
            </h2>
            <p className="text-gray-light max-w-2xl mx-auto text-sm sm:text-base px-2">
              We&apos;re committed to making the entire experience effortless
              and convenient for you.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center px-2">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-navy-light mb-3 sm:mb-4">
                  <feature.icon className="h-6 w-6 sm:h-7 sm:w-7 text-steel" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-light text-xs sm:text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-3 sm:mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground mb-6 sm:mb-8 text-sm sm:text-base px-2">
              Contact us today for a personalized quote. Our team is ready to
              help you achieve a cleaner, healthier space.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
              <Button
                asChild
                size="lg"
                className="bg-navy hover:bg-navy-light text-white text-base sm:text-lg px-6 sm:px-8 min-h-[48px] w-full sm:w-auto"
              >
                <Link href="/contact">Request a Quote</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="border-2 border-navy bg-transparent text-navy hover:bg-navy hover:text-white text-base sm:text-lg px-6 sm:px-8 min-h-[48px] w-full sm:w-auto"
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
