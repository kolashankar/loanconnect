import React from 'react';
import { ServiceCard } from './components/service-card';
import { ServiceDetails } from './components/service-details';

const loanServices = [
  {
    id: 'personal',
    title: 'Personal Loans',
    description: 'Flexible financing for personal expenses, debt consolidation, or major purchases.',
    features: ['No collateral required', 'Flexible repayment terms', 'Quick approval process', 'Competitive interest rates'],
    interestRate: '3.5% - 15.99%',
    maxAmount: 'Up to $100,000',
    term: '2-7 years',
    eligibility: ['Credit score 600+', 'Stable income', 'US citizen or permanent resident'],
    imageUrl: 'https://pixabay.com/get/gab816f0698afb42f51def4ac67854798704b73eaa14b1ecbae97cc63effeea9a178f547c5b677391f693fa264517eec38cc7474043ea4d5bd1ff9238e030191b_1280.jpg',
  },
  {
    id: 'business',
    title: 'Business Loans',
    description: 'Fund your business growth with our comprehensive business financing solutions.',
    features: ['Equipment financing', 'Working capital loans', 'Business expansion funding', 'Commercial real estate'],
    interestRate: '4.0% - 18.99%',
    maxAmount: 'Up to $2,000,000',
    term: '1-10 years',
    eligibility: ['2+ years in business', 'Annual revenue $100K+', 'Good business credit'],
    imageUrl: 'https://pixabay.com/get/ga4552f13352b00648ebfbbf05a3643d7a10a9897c0fb16dc1fd95f99040ec3e611b81ed8ca6690a954ff7a52432473961e09762dbe830d9b6ea370551399900a_1280.jpg',
  },
  {
    id: 'mortgage',
    title: 'Mortgage Loans',
    description: 'Make your homeownership dreams a reality with our mortgage solutions.',
    features: ['Purchase loans', 'Refinancing options', 'FHA/VA loans', 'Jumbo mortgages'],
    interestRate: '2.75% - 8.99%',
    maxAmount: 'Up to $3,000,000',
    term: '15-30 years',
    eligibility: ['Down payment 3-20%', 'Debt-to-income ratio <43%', 'Stable employment history'],
    imageUrl: 'https://pixabay.com/get/gcb387f70c7e23ac41f1f396ec18917ab3d7b0200e1f68bafc36fed9dd42c9363a345ba3c4bbddac1be308be6aed8f582d4793b504ef196c766435b9e1d0d44c0_1280.jpg',
  },
  {
    id: 'auto',
    title: 'Auto Loans',
    description: 'Get behind the wheel with competitive auto financing for new and used vehicles.',
    features: ['New and used vehicles', 'Refinancing available', 'Flexible terms', 'No prepayment penalties'],
    interestRate: '2.99% - 12.99%',
    maxAmount: 'Up to $150,000',
    term: '2-8 years',
    eligibility: ['Valid driver license', 'Proof of income', 'Auto insurance required'],
    imageUrl: 'https://pixabay.com/get/gdb72bf1916da44a54e9cdc900bfed4bab77a6c21e3066efef62d6276731f17006e70b03365e65c251fb7ffd95bf75e8f26869454eb760e24c993289ff9dc2792_1280.jpg',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Loan Services
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Discover the perfect loan solution for your needs. Our expert agents will guide you 
              through every step of the process to ensure you get the best terms available.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {loanServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <ServiceDetails services={loanServices} />
        </div>
      </section>
    </div>
  );
}
