import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Mail, Clock, MapPin, MessageCircle } from 'lucide-react';

export function AgentInfo() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-blue-600">Speak with Our Experts</CardTitle>
          <p className="text-gray-600">
            Our experienced loan agents are here to help you navigate the loan process and find the best solution for your needs.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-blue-600" />
              <div>
                <div className="font-medium text-gray-900">(555) 123-4567</div>
                <div className="text-sm text-gray-600">Speak directly with a loan agent</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-blue-600" />
              <div>
                <div className="font-medium text-gray-900">info@loanpro.com</div>
                <div className="text-sm text-gray-600">Email us your questions</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Clock className="h-5 w-5 text-blue-600" />
              <div>
                <div className="font-medium text-gray-900">Mon-Fri: 9AM-6PM EST</div>
                <div className="text-sm text-gray-600">Business hours</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-blue-600" />
              <div>
                <div className="font-medium text-gray-900">123 Finance St, Suite 100</div>
                <div className="text-sm text-gray-600">New York, NY 10001</div>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <Button className="w-full" size="lg">
              <Phone className="mr-2 h-4 w-4" />
              Call Now: (555) 123-4567
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">What to Expect</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-2">
              <MessageCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-600">
                Initial consultation to understand your loan needs and financial situation
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <MessageCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-600">
                Personalized loan recommendations based on your profile
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <MessageCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-600">
                Guidance through the application and approval process
              </span>
            </li>
            <li className="flex items-start space-x-2">
              <MessageCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-600">
                Ongoing support until your loan is funded
              </span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              Emergency Loan Services
            </h3>
            <p className="text-blue-700 text-sm mb-4">
              Need funding urgently? We offer expedited processing for qualifying applications.
            </p>
            <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
              Learn About Fast Track
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
