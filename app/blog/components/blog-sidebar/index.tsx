import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, TrendingUp, Tag } from 'lucide-react';

const categories = [
  { name: 'Personal Loans', count: 12 },
  { name: 'Business Loans', count: 8 },
  { name: 'Mortgage Tips', count: 15 },
  { name: 'Credit Scores', count: 10 },
  { name: 'Financial Planning', count: 7 },
];

const recentPosts = [
  'Understanding Personal Loan Interest Rates',
  'Small Business Loans Complete Guide',
  'First-Time Home Buyer\'s Guide',
  'Credit Score Impact on Loans',
];

const popularTags = [
  'Interest Rates',
  'Credit Score',
  'Mortgage',
  'Business Loans',
  'Debt Consolidation',
  'Financial Tips',
  'Loan Approval',
  'First-Time Buyer',
];

export function BlogSidebar() {
  return (
    <div className="space-y-6">
      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5" />
            <span>Search Articles</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-2">
            <Input placeholder="Search blog posts..." />
            <Button variant="outline" size="icon">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.name}>
                <Link
                  href={`/blog/category/${category.name.toLowerCase().replace(' ', '-')}`}
                  className="flex justify-between items-center text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <span>{category.name}</span>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                    {category.count}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Recent Posts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Recent Posts</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {recentPosts.map((post, index) => (
              <li key={index}>
                <Link
                  href={`/blog/${post.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                  className="text-gray-600 hover:text-blue-600 transition-colors text-sm line-clamp-2"
                >
                  {post}
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Popular Tags */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Tag className="h-5 w-5" />
            <span>Popular Tags</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <Link
                key={tag}
                href={`/blog/tag/${tag.toLowerCase().replace(' ', '-')}`}
                className="bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-700 px-3 py-1 rounded-full text-xs transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Newsletter */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Stay Updated</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-blue-700 text-sm mb-4">
            Subscribe to our newsletter for the latest loan tips and financial insights.
          </p>
          <div className="space-y-2">
            <Input placeholder="Your email address" className="border-blue-200" />
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Subscribe
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
