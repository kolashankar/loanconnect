import React from 'react';
import { LoanCalculator } from './components/loan-calculator';

export default function CalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Loan Calculator
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Calculate your monthly payments, compare loan options, and find the best terms for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <LoanCalculator />
        </div>
      </section>
    </div>
  );
}