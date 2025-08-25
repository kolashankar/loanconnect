import React from 'react';
import { PlanCard } from './components/plan-card';
import { PricingTable } from './components/pricing-table';

const pricingPlans = [
  {
    id: 'basic',
    name: 'Basic Consultation',
    price: 'Free',
    description: 'Get started with our basic loan consultation service',
    features: [
      'Initial consultation call',
      'Loan options overview',
      'Basic credit assessment',
      'Email support',
      'Loan calculator access',
    ],
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium Service',
    price: '$99',
    description: 'Comprehensive loan assistance with dedicated agent support',
    features: [
      'Dedicated loan agent',
      'Complete application assistance',
      'Document review & preparation',
      'Rate negotiation support',
      'Priority processing',
      'Phone & email support',
      'Credit improvement guidance',
    ],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise Solutions',
    price: 'Custom',
    description: 'Tailored solutions for businesses and high-value loans',
    features: [
      'Personal loan specialist',
      'Custom loan structuring',
      'Multi-lender comparison',
      'Legal document review',
      'Expedited processing',
      '24/7 dedicated support',
      'Post-approval support',
      'Financial planning consultation',
    ],
    popular: false,
  },
];

export default function PlansPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Choose Your Service Plan
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Select the level of support that best fits your loan needs. From basic guidance 
              to comprehensive assistance, we have a plan for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {pricingPlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <PricingTable />
        </div>
      </section>
    </div>
  );
}
