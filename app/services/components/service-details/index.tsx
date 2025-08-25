import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

interface ServiceDetailsProps {
  services: Array<{
    id: string;
    title: string;
    features: string[];
    term: string;
    eligibility: string[];
  }>;
}

export function ServiceDetails({ services }: ServiceDetailsProps) {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Detailed Service Information
        </h2>
        <p className="text-lg text-gray-600">
          Learn more about our loan requirements and terms
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {services.map((service) => (
          <Card key={service.id} id={service.id}>
            <CardHeader>
              <CardTitle className="text-xl text-blue-600">{service.title} Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Loan Terms:</h4>
                <p className="text-gray-600">{service.term}</p>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-3">All Features:</h4>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-3">Eligibility Requirements:</h4>
                <ul className="space-y-2">
                  {service.eligibility.map((requirement, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0" />
                      <span className="text-gray-600">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
