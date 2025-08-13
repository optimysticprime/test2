import React from 'react';
import { Globe, Instagram, Youtube, Facebook, Twitter, Linkedin, Mail } from 'lucide-react';

interface SocialIconProps {
  platform: string;
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ platform, className = "h-5 w-5" }) => {
  const normalizedPlatform = platform.toLowerCase();

  switch (normalizedPlatform) {
    case 'website':
    case 'web':
      return <Globe className={className} />;
    case 'instagram':
    case 'ig':
      return <Instagram className={className} />;
    case 'youtube':
    case 'yt':
      return <Youtube className={className} />;
    case 'facebook':
    case 'fb':
      return <Facebook className={className} />;
    case 'twitter':
    case 'x':
      return <Twitter className={className} />;
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'email':
    case 'mail':
      return <Mail className={className} />;
    default:
      return <Globe className={className} />;
  }
};
