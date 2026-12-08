import { useEffect } from 'react';
import { CLINIC_INFO } from '../data/contact';

interface PageSEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  faqItems?: { question: string; answer: string }[];
}

export function PageSEO({
  title,
  description,
  canonicalPath = '/',
  faqItems,
}: PageSEOProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${canonicalPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    const schemaId = 'cityscape-sewa-structured-data';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const medicalClinicSchema = {
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      name: CLINIC_INFO.name,
      url: origin,
      telephone: CLINIC_INFO.phone,
      email: CLINIC_INFO.email,
      image: `${origin}/images/clinic/hero-stethoscope.jpg`,
      logo: `${origin}/images/clinic/logo.png`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: CLINIC_INFO.address.unit,
        addressLocality: CLINIC_INFO.address.city,
        addressRegion: 'AB',
        postalCode: CLINIC_INFO.address.postalCode,
        addressCountry: 'CA',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 51.1472966,
        longitude: -113.9782021,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '20:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday', 'Sunday'],
          opens: '10:00',
          closes: '17:00',
        },
      ],
      areaServed: CLINIC_INFO.communitiesServed.map((c) => ({
        '@type': 'Place',
        name: `${c}, Calgary, AB`,
      })),
      medicalSpecialty: [
        'Physiotherapy',
        'Chiropractic',
        'Acupuncture',
        'Dietetics',
        'MassageTherapy',
      ],
      sameAs: [CLINIC_INFO.facebookUrl],
    };

    const graph: Record<string, unknown>[] = [medicalClinicSchema];

    if (faqItems && faqItems.length > 0) {
      graph.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    scriptEl.textContent = JSON.stringify(graph.length === 1 ? graph[0] : { '@context': 'https://schema.org', '@graph': graph });
  }, [title, description, canonicalPath, faqItems]);

  return null;
}
