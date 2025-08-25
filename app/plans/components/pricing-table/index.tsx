import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';

const features = [
  {
    name: 'Initial Consultation',
    basic: true,
    premium: true,
    enterprise: true,
  },
  {
    name: 'Loan Options Overview',
    basic: true,
    premium: true,
    enterprise: true,
  },
  {
    name: 'Credit Assessment',
    basic: 'Basic',
    premium: 'Comprehensive',
    enterprise: 'Complete Analysis',
  },
  {
    name: 'Application Assistance',
    basic: false,
    premium: true,
    enterprise: true,
  },
  {
    name: 'Document Preparation',
    basic: false,
    premium: true,
    enterprise: true,
  },
  {
    name: 'Rate Negotiation',
    basic: false,
    premium: true,
    enterprise: true,
  },
  {
    name: 'Dedicated Agent',
    basic: false,
    premium: true,
    enterprise: true,
  },
  {
    name: 'Priority Processing',
    basic: false,
    premium: true,
    enterprise: true,
  },
  {
    name: 'Multi-lender Comparison',
    basic: false,
    premium: false,
    enterprise: true,
  },
  {
    name: 'Legal Document Review',
    basic: false,
    premium: false,
    enterprise: true,
  },
  {
    name: '24/7 Support',
    basic: false,
    premium: false,
    enterprise: true,
  },
  {
    name: 'Financial Planning',
    basic: false,
    premium: false,
    enterprise: true,
  },
];

export function PricingTable() {
  const renderFeatureValue = (value: boolean | string) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="h-5 w-5 text-green-600 mx-auto" />
      ) : (
        <X className="h-5 w-5 text-gray-400 mx-auto" />
      );
    }
    return <span className="text-sm text-gray-700">{value}</span>;
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Detailed Feature Comparison
        </h2>
        <p className="text-lg text-gray-600">
          Compare all features across our service plans to find the perfect fit
        </p>
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Feature Comparison</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left p-4 font-medium text-gray-900">Feature</th>
                  <th className="text-center p-4 font-medium text-gray-900">Basic</th>
                  <th className="text-center p-4 font-medium text-gray-900 bg-blue-50">Premium</th>
                  <th className="text-center p-4 font-medium text-gray-900">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr key={feature.name} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-4 font-medium text-gray-900">{feature.name}</td>
                    <td className="p-4 text-center">{renderFeatureValue(feature.basic)}</td>
                    <td className="p-4 text-center bg-blue-50">{renderFeatureValue(feature.premium)}</td>
                    <td className="p-4 text-center">{renderFeatureValue(feature.enterprise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="bg-blue-50 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-bold text-blue-900 mb-4">
          Not Sure Which Plan Is Right for You?
        </h3>
        <p className="text-blue-700 mb-6 max-w-2xl mx-auto">
          Our loan experts are here to help you choose the service level that best matches your needs and budget. 
          Contact us for a free consultation to discuss your options.
        </p>
        <div className="space-x-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Schedule Free Consultation
          </button>
          <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Call (555) 123-4567
          </button>
        </div>
      </div>
    </div>
  );
}
