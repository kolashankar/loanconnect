'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Search, 
  Clock, 
  Star,
  Play,
  Download,
  TrendingUp,
  DollarSign,
  CreditCard,
  Home,
  Building,
  User,
  Calculator
} from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'article' | 'video' | 'calculator' | 'guide';
  readTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  rating: number;
  views: number;
  thumbnail?: string;
}

export function EducationalResources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories', icon: BookOpen },
    { value: 'personal_loans', label: 'Personal Loans', icon: User },
    { value: 'business_loans', label: 'Business Loans', icon: Building },
    { value: 'mortgages', label: 'Mortgages', icon: Home },
    { value: 'credit_building', label: 'Credit Building', icon: CreditCard },
    { value: 'financial_planning', label: 'Financial Planning', icon: TrendingUp },
  ];

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Complete Guide to Personal Loans',
      description: 'Everything you need to know about getting your first personal loan, from application to approval.',
      category: 'personal_loans',
      type: 'guide',
      readTime: '15 min read',
      difficulty: 'beginner',
      rating: 4.8,
      views: 12500
    },
    {
      id: '2',
      title: 'How to Improve Your Credit Score in 90 Days',
      description: 'Proven strategies and actionable tips to boost your credit score quickly and effectively.',
      category: 'credit_building',
      type: 'article',
      readTime: '8 min read',
      difficulty: 'beginner',
      rating: 4.9,
      views: 8750
    },
    {
      id: '3',
      title: 'Small Business Loan Requirements Explained',
      description: 'Learn what lenders look for when evaluating business loan applications and how to prepare.',
      category: 'business_loans',
      type: 'video',
      readTime: '12 min watch',
      difficulty: 'intermediate',
      rating: 4.7,
      views: 6200
    },
    {
      id: '4',
      title: 'Mortgage Pre-approval Calculator',
      description: 'Find out how much house you can afford with our interactive mortgage calculator.',
      category: 'mortgages',
      type: 'calculator',
      readTime: '5 min use',
      difficulty: 'beginner',
      rating: 4.6,
      views: 15300
    },
    {
      id: '5',
      title: 'Understanding Interest Rates and APR',
      description: 'Learn the difference between interest rates and APR, and how they affect your loan costs.',
      category: 'financial_planning',
      type: 'article',
      readTime: '6 min read',
      difficulty: 'intermediate',
      rating: 4.8,
      views: 9800
    },
    {
      id: '6',
      title: 'Debt Consolidation: Is It Right for You?',
      description: 'Explore the pros and cons of debt consolidation and alternative solutions for managing debt.',
      category: 'personal_loans',
      type: 'guide',
      readTime: '20 min read',
      difficulty: 'intermediate',
      rating: 4.7,
      views: 7400
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'calculator': return Calculator;
      case 'guide': return BookOpen;
      case 'article': return BookOpen;
      default: return BookOpen;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const popularTopics = [
    "How to qualify for a loan",
    "Credit score requirements",
    "Loan application process",
    "Interest rate factors",
    "Debt-to-income ratio"
  ];

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search resources..."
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
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="article">Articles</option>
              <option value="video">Videos</option>
              <option value="guide">Guides</option>
              <option value="calculator">Calculators</option>
            </select>
            
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download All
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Featured Resource */}
          <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <Badge className="bg-blue-100 text-blue-800 mb-2">Featured</Badge>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    The Ultimate Loan Application Checklist
                  </h3>
                  <p className="text-gray-700 mb-4">
                    A comprehensive step-by-step guide to prepare for any loan application. 
                    Increase your approval chances with our expert tips and document checklist.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>25 min read</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-current text-yellow-500" />
                        <span>4.9</span>
                      </div>
                    </div>
                    <Button>
                      Read Guide
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resource Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredResources.map((resource) => {
              const TypeIcon = getTypeIcon(resource.type);
              return (
                <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <TypeIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <Badge className={getDifficultyColor(resource.difficulty)}>
                        {resource.difficulty}
                      </Badge>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {resource.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                      {resource.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{resource.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-current text-yellow-500" />
                          <span>{resource.rating}</span>
                        </div>
                        <span>{resource.views.toLocaleString()} views</span>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full">
                      {resource.type === 'video' ? 'Watch Video' :
                       resource.type === 'calculator' ? 'Use Calculator' : 'Read More'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Popular Topics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <span>Popular Topics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {popularTopics.map((topic, index) => (
                  <button
                    key={index}
                    className="block w-full text-left p-2 text-sm text-blue-600 hover:bg-blue-50 rounded border border-blue-200"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Tools */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <Calculator className="h-4 w-4 mr-2" />
                Loan Calculator
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <CreditCard className="h-4 w-4 mr-2" />
                Credit Score Checker
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <DollarSign className="h-4 w-4 mr-2" />
                Affordability Calculator
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <TrendingUp className="h-4 w-4 mr-2" />
                Debt-to-Income Calculator
              </Button>
            </CardContent>
          </Card>

          {/* Newsletter Signup */}
          <Card className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
            <CardContent className="p-6">
              <h3 className="font-bold mb-2">Stay Updated</h3>
              <p className="text-sm mb-4 text-blue-100">
                Get the latest financial tips and loan insights delivered to your inbox.
              </p>
              <div className="space-y-3">
                <Input
                  placeholder="Enter your email"
                  className="bg-white/10 border-white/20 text-white placeholder-white/70"
                />
                <Button className="w-full bg-white text-blue-600 hover:bg-white/90">
                  Subscribe
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}