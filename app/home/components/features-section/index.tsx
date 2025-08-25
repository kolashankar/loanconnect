import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Shield, Users, Calculator, Phone, FileText } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Quick Approval',
    description: 'Get pre-approved in minutes with our streamlined application process.',
  },
  {
    icon: Shield,
    title: 'Secure & Safe',
    description: 'Your information is protected with bank-level security and encryption.',
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    description: 'Work with experienced loan agents who understand your unique needs.',
  },
  {
    icon: Calculator,
    title: 'Competitive Rates',
    description: 'Access the best loan rates and terms available in the market.',
  },
  {
    icon: Phone,
    title: '24/7 Support',
    description: 'Get help when you need it with our dedicated customer support team.',
  },
  {
    icon: FileText,
    title: 'Simple Process',
    description: 'Easy documentation and transparent terms with no hidden fees.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose LoanPro?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We make getting a loan simple, secure, and stress-free with our professional approach and expert guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <feature.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
