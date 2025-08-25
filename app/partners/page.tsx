import React from 'react';
import { AffiliateLinksSection } from './components/affiliate-links-section';

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Featured Loan Partners
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Explore our trusted network of loan providers. Compare rates, terms, and features to find the perfect loan for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <AffiliateLinksSection />
        </div>
      </section>
    </div>
  );
}