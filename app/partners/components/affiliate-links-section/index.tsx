'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Star, 
  ExternalLink, 
  Filter,
  DollarSign,
  Percent,
  Clock,
  Shield,
  Users,
  Award
} from 'lucide-react';

interface AffiliateLink {
  id: number;
  name: string;
  description: string;
  logoUrl?: string;
  website: string;
  affiliateUrl: string;
  category: string;
  features?: string;
  rating?: string;
  minAmount?: string;
  maxAmount?: string;
  interestRate?: string;
  isActive: boolean;
  sortOrder: number;
  clickCount: number;
}

export function AffiliateLinksSection() {
  const [affiliateLinks, setAffiliateLinks] = useState<AffiliateLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'personal', label: 'Personal Loans' },
    { value: 'business', label: 'Business Loans' },
    { value: 'mortgage', label: 'Mortgages' },
    { value: 'auto', label: 'Auto Loans' },
    { value: 'student', label: 'Student Loans' },
  ];

  useEffect(() => {
    fetchAffiliateLinks();
  }, []);

  const fetchAffiliateLinks = async () => {
    try {
      const response = await fetch('/api/affiliate-links');
      if (response.ok) {
        const data = await response.json();
        setAffiliateLinks(data.links || []);
      }
    } catch (error) {
      console.error('Failed to fetch affiliate links:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAffiliateClick = async (link: AffiliateLink) => {
    try {
      // Track click
      await fetch(`/api/affiliate-links/${link.id}/click`, {
        method: 'POST',
      });
      
      // Redirect to affiliate URL
      window.open(link.affiliateUrl, '_blank');
    } catch (error) {
      console.error('Failed to track click:', error);
      // Still redirect even if tracking fails
      window.open(link.affiliateUrl, '_blank');
    }
  };

  const filteredLinks = affiliateLinks.filter(link => {
    const matchesSearch = link.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         link.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || link.category === selectedCategory;
    
    return link.isActive && matchesSearch && matchesCategory;
  });

  const formatFeatures = (features?: string) => {
    if (!features) return [];
    try {
      return JSON.parse(features);
    } catch {
      return features.split(',').map(f => f.trim());
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-32 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search loan providers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Filter className="h-4 w-4" />
              <span>{filteredLinks.length} providers found</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Affiliate Links Grid */}
      {filteredLinks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLinks
            .sort((a, b) => b.sortOrder - a.sortOrder)
            .map((link) => (
            <Card key={link.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    {link.logoUrl ? (
                      <img 
                        src={link.logoUrl} 
                        alt={`${link.name} logo`}
                        className="w-12 h-12 object-contain rounded"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-blue-600" />
                      </div>
                    )}
                    <div>
                      <CardTitle className="text-lg">{link.name}</CardTitle>
                      <Badge className="mt-1 capitalize">
                        {link.category}
                      </Badge>
                    </div>
                  </div>
                  {link.rating && (
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium">{link.rating}</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {link.description && (
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {link.description}
                  </p>
                )}
                
                {/* Key Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {link.minAmount && (
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="text-gray-600">Min: {link.minAmount}</span>
                    </div>
                  )}
                  {link.maxAmount && (
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-blue-600" />
                      <span className="text-gray-600">Max: {link.maxAmount}</span>
                    </div>
                  )}
                  {link.interestRate && (
                    <div className="flex items-center space-x-2">
                      <Percent className="h-4 w-4 text-purple-600" />
                      <span className="text-gray-600">From {link.interestRate}</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-gray-600" />
                    <span className="text-gray-600">{link.clickCount} visits</span>
                  </div>
                </div>
                
                {/* Features */}
                {link.features && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-700">Key Features:</h4>
                    <div className="flex flex-wrap gap-1">
                      {formatFeatures(link.features).slice(0, 3).map((feature: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex space-x-2 pt-4">
                  <Button 
                    onClick={() => handleAffiliateClick(link)}
                    className="flex-1"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Apply Now
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => window.open(link.website, '_blank')}
                    className="px-3"
                  >
                    <Shield className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Trust Indicators */}
                <div className="flex items-center justify-center space-x-4 pt-2 text-xs text-gray-500 border-t">
                  <div className="flex items-center space-x-1">
                    <Shield className="h-3 w-3" />
                    <span>Secure</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>Fast Approval</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="h-3 w-3" />
                    <span>Trusted Partner</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-gray-500">
              <Search className="h-12 w-12 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No loan providers found</h3>
              <p>Try adjusting your search terms or category filters.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}