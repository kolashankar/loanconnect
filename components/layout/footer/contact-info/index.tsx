import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export function ContactInfo() {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <Phone className="h-4 w-4 text-blue-400" />
          <span className="text-sm text-gray-300">(555) 123-4567</span>
        </div>
        <div className="flex items-center space-x-3">
          <Mail className="h-4 w-4 text-blue-400" />
          <span className="text-sm text-gray-300">info@loanpro.com</span>
        </div>
        <div className="flex items-center space-x-3">
          <MapPin className="h-4 w-4 text-blue-400" />
          <span className="text-sm text-gray-300">123 Finance St, Suite 100<br />New York, NY 10001</span>
        </div>
        <div className="flex items-center space-x-3">
          <Clock className="h-4 w-4 text-blue-400" />
          <span className="text-sm text-gray-300">Mon-Fri: 9AM-6PM EST</span>
        </div>
      </div>
    </div>
  );
}
