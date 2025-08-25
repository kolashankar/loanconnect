import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PlanCardProps {
  plan: {
    id: string;
    name: string;
    price: string;
    description: string;
    features: string[];
    popular?: boolean;
  };
}

export function PlanCard({ plan }: PlanCardProps) {
  return (
    <Card 
      className={cn(
        "relative overflow-hidden",
        plan.popular ? "border-blue-500 shadow-lg scale-105" : "border-gray-200"
      )}
    >
      {plan.popular && (
        <div className="absolute top-0 left-0 right-0 bg-blue-500 text-white text-center py-2 text-sm font-medium">
          <Star className="inline h-4 w-4 mr-1" />
          Most Popular
        </div>
      )}

      <CardHeader className={cn("text-center", plan.popular ? "pt-12" : "pt-6")}>
        <CardTitle className="text-2xl text-gray-900">{plan.name}</CardTitle>
        <div className="text-4xl font-bold text-blue-600 my-4">
          {plan.price}
          {plan.price !== 'Free' && plan.price !== 'Custom' && (
            <span className="text-base font-normal text-gray-600">/service</span>
          )}
        </div>
        <p className="text-gray-600">{plan.description}</p>
      </CardHeader>

      <CardContent className="space-y-6">
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center space-x-3">
              <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>

        <Link href="/contact" className="block">
          <Button 
            className={cn(
              "w-full",
              plan.popular 
                ? "bg-blue-600 hover:bg-blue-700" 
                : "bg-gray-900 hover:bg-gray-800"
            )}
            size="lg"
          >
            {plan.price === 'Free' ? 'Get Started' : 'Contact Agent'}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
