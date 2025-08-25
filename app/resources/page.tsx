import React from 'react';
import { EducationalResources } from './components/educational-resources';

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Educational Resources
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Learn everything you need to know about loans, credit, and financial planning with our comprehensive guides.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <EducationalResources />
        </div>
      </section>
    </div>
  );
}