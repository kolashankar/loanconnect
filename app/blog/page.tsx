import React from 'react';
import { BlogCard } from './components/blog-card';
import { BlogSidebar } from './components/blog-sidebar';

// Sample blog data - in production this would come from the database
const blogPosts = [
  {
    id: '1',
    title: 'Understanding Personal Loan Interest Rates: What You Need to Know',
    excerpt: 'Learn how personal loan interest rates are determined and what factors affect your rate.',
    content: '',
    imageUrl: 'https://pixabay.com/get/gc3037246c956994bf058d97084c70ebd38ef9515c7654e58a404a15683b03eee7ba45e42445dfbc4b1efae632cc8a32360f35c25ad5a0e23e7e51b59185481de_1280.jpg',
    publishedAt: '2024-01-15',
    author: 'Sarah Johnson',
    slug: 'understanding-personal-loan-interest-rates',
  },
  {
    id: '2',
    title: 'Small Business Loans: A Complete Guide for Entrepreneurs',
    excerpt: 'Everything you need to know about securing funding for your small business venture.',
    content: '',
    imageUrl: 'https://pixabay.com/get/ga4552f13352b00648ebfbbf05a3643d7a10a9897c0fb16dc1fd95f99040ec3e611b81ed8ca6690a954ff7a52432473961e09762dbe830d9b6ea370551399900a_1280.jpg',
    publishedAt: '2024-01-12',
    author: 'Michael Chen',
    slug: 'small-business-loans-complete-guide',
  },
  {
    id: '3',
    title: 'First-Time Home Buyer\'s Guide to Mortgage Loans',
    excerpt: 'Navigate the mortgage process with confidence using our comprehensive first-time buyer guide.',
    content: '',
    imageUrl: 'https://pixabay.com/get/gcb387f70c7e23ac41f1f396ec18917ab3d7b0200e1f68bafc36fed9dd42c9363a345ba3c4bbddac1be308be6aed8f582d4793b504ef196c766435b9e1d0d44c0_1280.jpg',
    publishedAt: '2024-01-10',
    author: 'Emily Rodriguez',
    slug: 'first-time-home-buyer-mortgage-guide',
  },
  {
    id: '4',
    title: 'Credit Score Impact on Loan Approval and Rates',
    excerpt: 'Discover how your credit score affects your loan options and what you can do to improve it.',
    content: '',
    imageUrl: 'https://pixabay.com/get/g17ca8c03f616b41b8ae02025e97507d6d8f301eaba829cb41e491a8b11c5facffbd95fb4e04dab5c246ee338c498b68d7f0752ebb1a2109700dde919d44e0847_1280.jpg',
    publishedAt: '2024-01-08',
    author: 'David Kim',
    slug: 'credit-score-impact-loan-approval',
  },
  {
    id: '5',
    title: 'Auto Loan vs. Cash Purchase: Which is Right for You?',
    excerpt: 'Explore the pros and cons of financing versus paying cash for your next vehicle purchase.',
    content: '',
    imageUrl: 'https://pixabay.com/get/gdb72bf1916da44a54e9cdc900bfed4bab77a6c21e3066efef62d6276731f17006e70b03365e65c251fb7ffd95bf75e8f26869454eb760e24c993289ff9dc2792_1280.jpg',
    publishedAt: '2024-01-05',
    author: 'Lisa Thompson',
    slug: 'auto-loan-vs-cash-purchase',
  },
  {
    id: '6',
    title: 'Debt Consolidation: Simplify Your Financial Life',
    excerpt: 'Learn how debt consolidation loans can help you manage multiple debts and save money.',
    content: '',
    imageUrl: 'https://pixabay.com/get/g513e631ce8db8b4be255481dc77f4b46a4f9f969e65b3a819e649700d5790cfb66bf3b0c6762938dab12d02d72ce963217e550653400e39b0aec3d9e8032ffb7_1280.jpg',
    publishedAt: '2024-01-03',
    author: 'Robert Williams',
    slug: 'debt-consolidation-simplify-finances',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Loan Insights & Tips
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Stay informed with expert advice, industry insights, and practical tips 
              to help you make the best financial decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </div>
            <div className="lg:col-span-1">
              <BlogSidebar />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
