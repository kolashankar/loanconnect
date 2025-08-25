import React from 'react';
import { LiveChatSupport } from './components/live-chat-support';

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Live Support Center
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Get instant help from our loan experts. Chat with us in real-time or browse our help resources.
            </p>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <LiveChatSupport />
        </div>
      </section>
    </div>
  );
}