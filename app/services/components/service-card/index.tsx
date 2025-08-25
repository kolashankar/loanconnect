import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  service: {
    id: string;
    title: string;
    description: string;
    features: string[];
    interestRate: string;
    maxAmount: string;
    imageUrl: string;
  };
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48">
        <img
          src={service.imageUrl}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <div className="text-sm font-medium">Starting from</div>
          <div className="text-xl font-bold">{service.interestRate.split(' - ')[0]} APR</div>
        </div>
      </div>

      <CardHeader>
        <CardTitle className="text-2xl text-blue-600">{service.title}</CardTitle>
        <p className="text-gray-600">{service.description}</p>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-700">Max Amount:</span>
            <div className="text-gray-900">{service.maxAmount}</div>
          </div>
          <div>
            <span className="font-medium text-gray-700">Interest Rate:</span>
            <div className="text-gray-900">{service.interestRate}</div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-700 mb-3">Key Features:</h4>
          <ul className="space-y-2">
            {service.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-center space-x-2 text-sm">
                <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                <span className="text-gray-600">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link href="/contact" className="block">
          <Button className="w-full">
            Apply Now
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
