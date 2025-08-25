import React from 'react';
import { ContactForm } from './components/contact-form';
import { AgentInfo } from './components/agent-info';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Get in Touch
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Ready to start your loan journey? Contact our expert agents today and let us help you 
              find the perfect financing solution for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm />
            <AgentInfo />
          </div>
        </div>
      </section>
    </div>
  );
}
