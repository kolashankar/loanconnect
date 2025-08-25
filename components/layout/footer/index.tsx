import React from 'react';
import Link from 'next/link';
import { ContactInfo } from './contact-info';
import { FooterLinks } from './links';
import { DollarSign } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <DollarSign className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold text-blue-400">LoanPro</span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner for all loan needs. We connect you with the best loan options 
              and provide expert guidance throughout the process.
            </p>
          </div>

          <FooterLinks />
          <ContactInfo />
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} LoanPro. All rights reserved. 
            Licensed loan broker services.
          </p>
        </div>
      </div>
    </footer>
  );
}
