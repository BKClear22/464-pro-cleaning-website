"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";

const navigation = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
  { name: "Apply Now", href: "/careers" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-navy text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex h-20 sm:h-24 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="464 PRO CLEANING CO"
              width={160}
              height={60}
              className="h-14 sm:h-20 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-white/90 hover:text-silver transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:267-365-7201"
              className="flex items-center gap-2 text-sm text-white/90 hover:text-silver transition-colors"
            >
              <Phone className="h-4 w-4" />
              267-365-7201
            </a>
            <Button
              asChild
              className="bg-navy-light hover:bg-steel text-white"
            >
              <Link href="/contact">Request a Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-white min-h-[44px] min-w-[44px]">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[300px] bg-navy text-white border-navy-light">
              <nav className="flex flex-col gap-2 mt-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-white/90 hover:text-silver active:text-silver transition-colors py-3 min-h-[44px] flex items-center"
                  >
                    {item.name}
                  </Link>
                ))}
                <hr className="border-navy-light my-4" />
                <a
                  href="tel:267-365-7201"
                  className="flex items-center gap-3 text-white/90 hover:text-silver active:text-silver transition-colors py-3 min-h-[44px]"
                >
                  <Phone className="h-5 w-5" />
                  267-365-7201
                </a>
                <Button
                  asChild
                  className="bg-navy-light hover:bg-steel text-white mt-4 min-h-[48px]"
                >
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    Request a Quote
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
