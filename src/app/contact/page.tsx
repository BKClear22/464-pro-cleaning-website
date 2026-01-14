"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const services = [
  "Standard Clean",
  "Deep Clean",
  "Move-In/Move-Out Clean",
  "Commercial Clean",
  "Hotel & Airbnb Clean",
  "Post-Construction Clean",
  "Carpet Shampoo",
  "Tile & Grout Cleaning",
  "Upholstery Steam Cleaning",
  "Other",
];

const referralSources = [
  "Google Search",
  "Social Media",
  "Referral from Friend/Family",
  "Yelp",
  "Nextdoor",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    referralSource: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-lg text-gray-light">
              We&apos;d love to hear from you! Please fill out the form below,
              and a member of our team will get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-gray-light">
                <CardHeader>
                  <CardTitle className="text-navy flex items-center gap-3">
                    <Phone className="h-5 w-5 text-steel" />
                    Phone
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a
                    href="tel:267-365-7201"
                    className="text-muted-foreground hover:text-navy transition-colors"
                  >
                    267-365-7201
                  </a>
                </CardContent>
              </Card>

              <Card className="border-gray-light">
                <CardHeader>
                  <CardTitle className="text-navy flex items-center gap-3">
                    <Mail className="h-5 w-5 text-steel" />
                    Email
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a
                    href="mailto:464procleaningco@gmail.com"
                    className="text-muted-foreground hover:text-navy transition-colors"
                  >
                    464procleaningco@gmail.com
                  </a>
                </CardContent>
              </Card>

              <Card className="border-gray-light">
                <CardHeader>
                  <CardTitle className="text-navy flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-steel" />
                    Service Areas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Bucks County, Philadelphia &amp; Surrounding Areas
                  </p>
                </CardContent>
              </Card>

              <Card className="border-gray-light">
                <CardHeader>
                  <CardTitle className="text-navy flex items-center gap-3">
                    <Clock className="h-5 w-5 text-steel" />
                    Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Flexible scheduling available
                    <br />
                    Including evenings &amp; weekends
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-gray-light">
                <CardHeader>
                  <CardTitle className="text-navy text-2xl">
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          placeholder="Enter your first name"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="border-gray-light focus:border-steel"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          placeholder="Enter your last name"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="border-gray-light focus:border-steel"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Enter your email address"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="border-gray-light focus:border-steel"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="border-gray-light focus:border-steel"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="referralSource">
                          How did you hear about us?
                        </Label>
                        <Select
                          value={formData.referralSource}
                          onValueChange={(value) =>
                            setFormData((prev) => ({
                              ...prev,
                              referralSource: value,
                            }))
                          }
                        >
                          <SelectTrigger className="border-gray-light focus:border-steel">
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                          <SelectContent>
                            {referralSources.map((source) => (
                              <SelectItem key={source} value={source}>
                                {source}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service">
                          Select Your Cleaning Service (optional)
                        </Label>
                        <Select
                          value={formData.service}
                          onValueChange={(value) =>
                            setFormData((prev) => ({ ...prev, service: value }))
                          }
                        >
                          <SelectTrigger className="border-gray-light focus:border-steel">
                            <SelectValue placeholder="Choose a service" />
                          </SelectTrigger>
                          <SelectContent>
                            {services.map((service) => (
                              <SelectItem key={service} value={service}>
                                {service}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">How can we help you?</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Questions, comments, or special requests"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className="border-gray-light focus:border-steel"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-navy hover:bg-navy-light text-white"
                    >
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
