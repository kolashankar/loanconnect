import React from 'react';
import Link from 'next/link';

const footerSections = [
  {
    title: 'Services',
    links: [
      { name: 'Personal Loans', href: '/services#personal' },
      { name: 'Business Loans', href: '/services#business' },
      { name: 'Mortgage Loans', href: '/services#mortgage' },
      { name: 'Auto Loans', href: '/services#auto' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/about' },
      { name: 'How It Works', href: '/how-it-works' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
    ],
  },
];

export function FooterLinks() {
  return (
    <>
      {footerSections.map((section) => (
        <div key={section.title}>
          <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
          <ul className="space-y-2">
            {section.links.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm text-gray-300 hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
