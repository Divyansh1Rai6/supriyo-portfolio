import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
}

export default function SEO({
  title = 'Supriyo Ghosh - Rubber Technologist | IIT Kharagpur | Factory Setup Consultant',
  description = 'Expert rubber manufacturing consultant from IIT Kharagpur. Specializing in DPR preparation, factory setup, process optimization, and quality systems for non-tyre rubber manufacturing units across India.',
  keywords = 'rubber technologist, IIT Kharagpur, factory setup consultant, DPR preparation, rubber manufacturing, process optimization, quality systems, non-tyre rubber, India, rubber compounding',
  ogImage = '/og-image.jpg',
}: SEOProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Set or update meta tags
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.content = content;
    };

    // Standard meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);

    // Open Graph tags
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:image', ogImage, true);
    setMetaTag('og:type', 'website', true);

    // Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImage);
  }, [title, description, keywords, ogImage]);

  return null;
}
