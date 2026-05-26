'use client';

import React from 'react';
import {
  Wifi,
  Sparkles,
  Zap,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden">
      <Separator className='my-12'/>
      <div className="mx-auto px-6 pt-16 pb-8">
        {/* Feature Grid */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mb-3">
              Why Choose WorkConnect?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience seamless work-from-anywhere with premium benefits and
              verified locations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Wifi}
              title="Work Score Verified"
              description="Guaranteed fast WiFi & reliable power backup at every location"
            />
            <FeatureCard
              icon={Sparkles}
              title="Flexible Credits"
              description="Use 100% of your allocation on any booking, any time"
            />
            <FeatureCard
              icon={Zap}
              title="Instant Booking"
              description="Mix credits & cash for seamless payments and instant confirmation"
            />
          </div>
        </div>

        {/* Footer Content */}
        <div className="max-w-6xl mx-auto">
          {/* Social Links & Copyright */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-border/50">
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} TripFactory WorkConnect. All rights
              reserved.
            </div>

            <div className="flex items-center gap-4">
              <SocialIcon
                icon={Linkedin}
                href="https://www.linkedin.com/company/tripfactory-com"
              />
              <SocialIcon
                icon={Youtube}
                href="https://www.youtube.com/@TripFactory-TF"
              />
              <SocialIcon
                icon={Facebook}
                href="https://www.facebook.com/tripfactoryofficial"
              />
              <SocialIcon
                icon={Instagram}
                href="https://www.instagram.com/tripfactoryofficial_"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <div className="group relative bg-card border border-border rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500 hover:-translate-y-2">
      <div className="absolute inset-0 bg-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
          <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
}

function FooterLink({ href, children }: FooterLinkProps) {
  return (
    <li>
      <a
        href={href}
        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 inline-flex items-center group"
      >
        <span className="group-hover:translate-x-1 transition-transform duration-200">
          {children}
        </span>
      </a>
    </li>
  );
}

interface ContactItemProps {
  icon: React.ElementType;
  text: string;
}

function ContactItem({ icon: Icon, text }: ContactItemProps) {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground group cursor-pointer">
      <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110">
        <Icon className="w-4 h-4" />
      </div>
      <span className="group-hover:text-foreground transition-colors duration-200">
        {text}
      </span>
    </div>
  );
}

interface SocialIconProps {
  icon: React.ElementType;
  href: string;
}

function SocialIcon({ icon: Icon, href }: SocialIconProps) {
  return (
    <a
      href={href}
      className="w-10 h-10 rounded-full bg-muted hover:bg-primary text-muted-foreground hover:text-primary-foreground flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/30"
    >
      <Icon className="w-5 h-5" />
    </a>
  );
}
