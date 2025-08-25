'use client';

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const carouselData = [
  {
    id: '1',
    title: 'Personal Loans Made Simple',
    description: 'Get the funds you need for any personal expense with competitive rates and flexible terms.',
    imageUrl: 'https://pixabay.com/get/gbd8f2a0ffdf1d438bb6aee3d2b5b8e65c78568eaa303d4143f86298814989c28c20bf5e0e98c8cbd949d3e43e2eac492ae77aafb6abdc2c9574aa1905039b339_1280.jpg',
    ctaText: 'Apply Now',
    ctaLink: '/contact',
  },
  {
    id: '2',
    title: 'Business Growth Financing',
    description: 'Expand your business with our comprehensive business loan solutions tailored to your needs.',
    imageUrl: 'https://pixabay.com/get/ga4552f13352b00648ebfbbf05a3643d7a10a9897c0fb16dc1fd95f99040ec3e611b81ed8ca6690a954ff7a52432473961e09762dbe830d9b6ea370551399900a_1280.jpg',
    ctaText: 'Learn More',
    ctaLink: '/services',
  },
  {
    id: '3',
    title: 'Smart Financial Planning',
    description: 'Work with our expert agents to create a financial plan that works for your future.',
    imageUrl: 'https://pixabay.com/get/gc3037246c956994bf058d97084c70ebd38ef9515c7654e58a404a15683b03eee7ba45e42445dfbc4b1efae632cc8a32360f35c25ad5a0e23e7e51b59185481de_1280.jpg',
    ctaText: 'Get Started',
    ctaLink: '/contact',
  },
];

export function CarouselSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Discover Our Loan Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From personal loans to business financing, we have the right solution for every financial need.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {carouselData.map((slide) => (
                <CarouselItem key={slide.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden h-full">
                      <div className="relative h-48">
                        <img
                          src={slide.imageUrl}
                          alt={slide.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-20" />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {slide.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">
                          {slide.description}
                        </p>
                        <Link href={slide.ctaLink}>
                          <Button className="w-full">
                            {slide.ctaText}
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
