'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Twitter, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'Test Site',
  tagline: 'Simple, powerful solutions for modern testing and development needs.',

  // Company Links
  companyLinks: [
    { label: 'About', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
  ],

  // Product Links
  productLinks: [
    { label: 'Documentation', href: '/docs' },
    { label: 'API Reference', href: '/api' },
    { label: 'Integrations', href: '/integrations' },
  ],

  // Support Links
  supportLinks: [
    { label: 'Help Center', href: '/help' },
    { label: 'Contact', href: '/contact' },
    { label: 'Status', href: '/status' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],

  // Social Links
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  ],

  // Contact Info
  contactEmail: 'hello@testsite.com',

  // Copyright
  copyrightText: '© 2024 Test Site. All rights reserved.',

  // Newsletter
  newsletterTitle: 'Stay Updated',
  newsletterDescription: 'Get the latest testing insights and product updates.',
  newsletterPlaceholder: 'Enter your email',
  newsletterButtonText: 'Subscribe',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigate(href);
    }
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${config.contactEmail}`;
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      default:
        return <ExternalLink className="h-5 w-5" />;
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-6">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-foreground">
                  <span data-editable="companyName">{config.companyName}</span>
                </h3>
                <p className="mt-2 text-sm">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
              </div>

              {/* Contact Email */}
              <div className="mb-6">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleEmailClick}
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                  data-editable-href="contactEmail"
                  data-href={`mailto:${config.contactEmail}`}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  <span data-editable="contactEmail">{config.contactEmail}</span>
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {config.socialLinks.map((social, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLinkClick(social.href)}
                    className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground hover:bg-accent"
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    aria-label={social.label}
                  >
                    {renderIcon(social.icon)}
                  </Button>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Company</h4>
              <ul className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLinkClick(link.href)}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Product</h4>
              <ul className="space-y-3">
                {config.productLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLinkClick(link.href)}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                      data-editable-href={`productLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Support</h4>
              <ul className="space-y-3">
                {config.supportLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLinkClick(link.href)}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                      data-editable-href={`supportLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`supportLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Legal</h4>
              <ul className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLinkClick(link.href)}
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Section */}
        <div className="py-6">
          <div className="flex flex-col items-center justify-between space-y-4 sm:flex-row sm:space-y-0">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyrightText">{config.copyrightText}</span>
            </p>

            <div className="text-sm text-muted-foreground">
              Built for developers who value efficiency and reliability.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
