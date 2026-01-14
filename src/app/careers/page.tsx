"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, DollarSign, Calendar, Users } from "lucide-react";

const benefits = [
  {
    title: "Competitive Pay",
    description: "Earn great wages with opportunities for bonuses and tips.",
    icon: DollarSign,
  },
  {
    title: "Flexible Schedule",
    description: "Choose hours that work for you. Part-time and full-time available.",
    icon: Calendar,
  },
  {
    title: "Supportive Team",
    description: "Join a friendly, professional team that values your contributions.",
    icon: Users,
  },
  {
    title: "Growth Opportunities",
    description: "Advance your career with training and leadership opportunities.",
    icon: CheckCircle,
  },
];

export default function CareersPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    experience: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Application submitted:", formData);
    alert("Thank you for your application! We will review it and get back to you soon.");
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h1>
            <p className="text-lg text-gray-light">
              We&apos;re looking for dedicated, detail-oriented individuals to join
              464 PRO CLEANING CO. If you take pride in your work and want to be
              part of a growing team, we&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-gray-cool">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
              Why Work With Us?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join a team that values quality, integrity, and your success.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="text-center border-gray-light">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-navy mx-auto flex items-center justify-center mb-4">
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-navy text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="border-gray-light">
              <CardHeader>
                <CardTitle className="text-navy text-2xl text-center">
                  Apply Now
                </CardTitle>
                <p className="text-muted-foreground text-center">
                  Fill out the form below and we&apos;ll be in touch.
                </p>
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
                        placeholder="Enter your email"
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

                  <div className="space-y-2">
                    <Label htmlFor="experience">
                      Do you have cleaning experience? (optional)
                    </Label>
                    <Input
                      id="experience"
                      name="experience"
                      placeholder="e.g., 2 years residential cleaning"
                      value={formData.experience}
                      onChange={handleChange}
                      className="border-gray-light focus:border-steel"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Tell us about yourself</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Why do you want to join our team? What makes you a great fit?"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="border-gray-light focus:border-steel"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-navy hover:bg-navy-light text-white"
                  >
                    Submit Application
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
