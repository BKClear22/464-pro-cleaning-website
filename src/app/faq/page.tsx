import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Phone } from "lucide-react";

const faqs = [
  {
    question: "What cleaning services do you offer?",
    answer:
      "We provide a full range of cleaning services, including residential cleaning, commercial cleaning, deep cleaning, move-in/move-out cleaning, and more to fit your needs.",
  },
  {
    question: "Do you provide your own cleaning supplies?",
    answer:
      "Yes. Our team arrives fully equipped with high-quality, eco-friendly cleaning products and professional tools. If you have preferred products, we're happy to use them upon request.",
  },
  {
    question: "How much does a cleaning service cost?",
    answer:
      "Pricing varies based on factors such as the size of your space, the level of cleaning required, and any additional services. We offer customized quotes tailored to your specific needs.",
  },
  {
    question: "Are your cleaners insured and bonded?",
    answer:
      "Absolutely. All of our cleaning professionals are fully insured and bonded for your peace of mind.",
  },
  {
    question: "Do I need to be home during the cleaning?",
    answer:
      "That's entirely up to you. Many clients provide access to their home or business, while others choose to be present during the service.",
  },
  {
    question: "How long does a cleaning typically take?",
    answer:
      "The time needed depends on the size of the space and the scope of work. We're happy to provide an estimated timeframe when scheduling your service.",
  },
  {
    question: "Do you offer evening or weekend appointments?",
    answer:
      "Yes. We offer flexible scheduling, including evenings and weekends, to accommodate your busy lifestyle.",
  },
  {
    question: "Do you offer recurring cleaning services?",
    answer:
      "Yes. We offer weekly, bi-weekly, and monthly cleaning plans to keep your space consistently clean and well-maintained.",
  },
  {
    question: "What safety measures do you follow?",
    answer:
      "We follow strict health and safety protocols to protect both our clients and staff, including the use of approved disinfectants and adherence to current health guidelines.",
  },
  {
    question: "What if I'm not satisfied with my cleaning?",
    answer:
      "Your satisfaction is our priority. If you're not completely happy, please contact us within 24 hours, and we'll return to address any concerns at no additional cost.",
  },
];

export default function FAQPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-light">
              Find answers to common questions about our cleaning services.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-gray-light rounded-lg px-6 data-[state=open]:border-steel"
                >
                  <AccordionTrigger className="text-left text-navy font-semibold hover:text-steel hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
              Can&apos;t find the answer you&apos;re looking for?
            </h2>
            <p className="text-muted-foreground mb-8">
              Contact us—we&apos;re happy to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-navy hover:bg-navy-light text-white"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="border-2 border-navy bg-transparent text-navy hover:bg-navy hover:text-white"
              >
                <a href="tel:925-393-0520">
                  <Phone className="mr-2 h-5 w-5" />
                  925-393-0520
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
