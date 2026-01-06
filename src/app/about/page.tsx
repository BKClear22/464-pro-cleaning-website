import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, MapPin, Shield, Clock, Heart } from "lucide-react";

const commitments = [
  {
    title: "Locally Owned & Community Focused",
    description:
      "464 PRO CLEANING CO is proudly locally owned and operated. We believe in supporting our community by helping homes and businesses stay clean, comfortable, and stress-free.",
    icon: MapPin,
  },
  {
    title: "Satisfaction Guaranteed",
    description:
      "If you're ever unsatisfied with your cleaning, we'll make it right. We'll gladly return and re-clean to ensure you're completely happy with the results.",
    icon: Shield,
  },
  {
    title: "Respect & Care",
    description:
      "We treat every home and workspace with the utmost respect—handling your space as if it were our own.",
    icon: Heart,
  },
  {
    title: "Reliable & On Time",
    description:
      "Your time matters to us. When you schedule a service, you can count on our team to arrive on time and ready to work.",
    icon: Clock,
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Who We Are</h1>
            <p className="text-lg text-gray-light">
              Professional cleaning services you can trust.
            </p>
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-6">
                At 464 PRO CLEANING CO, we understand the demands of
                today&apos;s busy lifestyles and the importance of maintaining a
                clean, healthy, and welcoming environment. With hands-on
                industry experience, we proudly provide high-quality cleaning
                services for residential, office, and commercial spaces.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our skilled and dependable cleaning professionals are trained to
                deliver efficient, detail-focused, and honest service every
                time.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                We offer a full range of cleaning solutions, including standard
                cleaning, deep cleaning, commercial cleaning, move-in/move-out
                cleaning, and post-construction cleanups. Every service is
                customized to meet your specific needs, with competitive pricing
                and a strong commitment to customer satisfaction.
              </p>
              <p className="text-xl font-semibold text-navy">
                Our mission is simple: deliver exceptional results and exceed
                expectations with every visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 md:py-24 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Our Commitment
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We&apos;re dedicated to providing the highest level of service to
              our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {commitments.map((item) => (
              <Card key={item.title} className="border-gray-light bg-white">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-navy flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-navy">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join Our Satisfied Clients
            </h2>
            <p className="text-gray-light mb-8">
              Join the many satisfied clients who trust 464 PRO CLEANING CO for
              their cleaning needs. Let us take care of the cleaning so you can
              focus on what matters most. Contact us today to learn how we can
              refresh your space and elevate your everyday environment.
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
