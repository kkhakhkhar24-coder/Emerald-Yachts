import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar/Navbar';
import pageData from './data.json';

import AboutImage from '@/assets/Angela_Hughes.jpg';
import HeroWorldCruiseImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-kotor-montenegro-overview-drone-panoramic-view.webp';
import IntroNorwayImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-alesund-norway-sky-princess-sailaway-drone-panoramic-view.webp';
import IntroAlaskaWonderImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-denali-national-park-alaska-denali-wonder-lake-panoramic-view.webp';
import WhatIsOceanPassageImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-scenic-ocean-passage.webp';
import World2028Img from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-kotor-montenegro-overview-drone-golden-hour-glow.webp';
import World2027Img from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-flam-norway-sky-princess-drone-scenic-perspective.webp';
import DestSouthPacificImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bar-montenegro-sveti-stefan-island-overview-drone.webp';
import DestAustraliaNzImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bar-montenegro-sveti-stefan-island-overview-drone-panoramic-view.webp';
import DestAsiaImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-architectural-elegance.webp';
import DestAfricaImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-waterside-ambiance.webp';
import DestEuropeImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-amalfi-italy-coastline-overview.webp';
import LifeDiningImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-sun-princess-sanctuary-dining-panoramic-view.webp';
import LifeSeaDaysImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-tranquil-waters.webp';
import LifeCabinImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-discovery-princess-stateroom-vista-suite.webp';
import LifeLaundryImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bahamas-celebration-key-locono-cove-shopping.webp';
import PrepDocsImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-kotor-montenegro-overview-drone-artisan-detail.webp';
import PrepInsuranceImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-peaceful-haven.webp';
import PrepFlightsImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-discovery-princess-seattle-washington-usa-ship-aerial-drone.webp';
import PrepHealthImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-sun-princess-yoga-sanctuary.webp';
import PrepClimateImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-denali-national-park-alaska-hiking-golden-hour-glow.webp';
import PrepHomeImg from '@/assets/Princess-Cruises/PrincessCruisesWorldCruises/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-spacious-layout.webp';

// Shared UI System Components (From CrystalCruisesWhatsIncluded Architecture)
import ComparisonHero from '@/components/ui/ComparisonHero';
import PremiumIntro from '@/components/ui/PremiumIntro';
import EditorialFeatureShowcase from '@/components/ui/EditorialFeatureShowcase';
import DetailedInclusionsList from '@/components/ui/DetailedInclusionsList';
import ComparisonTable from '@/components/ui/ComparisonTable';
import ThreeColumnGrid from '@/components/ui/ThreeColumnGrid';
import CostValueAnalysisCards from '@/components/ui/CostValueAnalysisCards';
import ProsConsCards from '@/components/ui/ProsConsCards';
import LuxuryZigZagShowcase from '@/components/ui/LuxuryZigZagShowcase';
import BentoGlassmorphismGrid from '@/components/ui/BentoGlassmorphismGrid';
import BrandPillarsShowcase from '@/components/ui/BrandPillarsShowcase';
import StepByStepGuide from '@/components/ui/StepByStepGuide';
import ExpertCredentials from '@/components/ui/ExpertCredentials';
import FAQAccordion from '@/components/ui/FAQAccordion';
import CenterCTA from '@/components/ui/CenterCTA';

const PrincessCruisesWorldCruises = () => {
  const heroImageUrl =
    typeof HeroWorldCruiseImg === 'string' && HeroWorldCruiseImg.startsWith('http')
      ? HeroWorldCruiseImg
      : `https://www.tripsandships.com${HeroWorldCruiseImg}`;

  // Narrative Intro mapping for PremiumIntro
  const introSections = [
    {
      heading: pageData.introSection.heading,
      paragraphs: [
        pageData.introSection.p1,
        pageData.introSection.p2,
        pageData.introSection.p3,
        pageData.introSection.p4
      ]
    }
  ];

  // Itineraries Detailed with distinct images
  const itineraryImages = [World2028Img, World2027Img];
  const itineraryItems = pageData.itinerariesDetailed.items.map((item, idx) => ({
    ...item,
    image: itineraryImages[idx]
  }));

  // 5 Global Regions ThreeColumnGrid with distinct images
  const destImages = [
    DestSouthPacificImg,
    DestAustraliaNzImg,
    DestAsiaImg,
    DestAfricaImg,
    DestEuropeImg
  ];
  const destinationItems = pageData.destinations.items.map((item, idx) => ({
    ...item,
    image: destImages[idx],
    placeholderLabel: item.title
  }));

  // 6 Considerations Before Booking Bento with distinct images
  const prepImages = [
    PrepDocsImg,
    PrepInsuranceImg,
    PrepFlightsImg,
    PrepHealthImg,
    PrepClimateImg,
    PrepHomeImg
  ];
  const prepItems = pageData.beforeBooking.items.map((item, idx) => ({
    ...item,
    image: prepImages[idx]
  }));

  // Worth It Brand Pillars
  const worthItPillarsData = {
    eyebrow: 'WORLD CRUISE VALUE',
    title: pageData.worthItPillars.title,
    subtitle: pageData.worthItPillars.subtitle,
    pillars: pageData.worthItPillars.pillars
  };

  // JSON-LD Schema (Clean canonical URLs without trailing slash, verified images)
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageData.seo.canonicalUrl}#webpage`,
        "url": pageData.seo.canonicalUrl,
        "name": pageData.seo.metaTitle,
        "headline": pageData.seo.title,
        "description": pageData.seo.metaDescription,
        "inLanguage": "en-US",
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": heroImageUrl,
          "caption": "Princess World Cruises: Itineraries, Costs and Planning Considerations"
        },
        "image": heroImageUrl,
        "author": {
          "@id": "https://www.tripsandships.com/about-angela-hughes/#person"
        },
        "publisher": {
          "@id": "https://www.tripsandships.com/#organization"
        },
        "isPartOf": {
          "@id": "https://www.tripsandships.com/#website"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://www.tripsandships.com/#organization",
        "name": "Trips & Ships Luxury Travel",
        "url": "https://www.tripsandships.com/",
        "founder": {
          "@id": "https://www.tripsandships.com/about-angela-hughes/#person"
        }
      },
      {
        "@type": "TravelAgency",
        "@id": "https://www.tripsandships.com/#travelagency",
        "name": "Trips & Ships Luxury Travel",
        "url": "https://www.tripsandships.com/",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Winter Garden",
          "addressRegion": "FL",
          "postalCode": "34787",
          "addressCountry": "US"
        },
        "description": "Trips & Ships is a luxury travel agency specializing in luxury cruises, world voyages, river cruises, expeditions, safaris and personalized travel planning.",
        "parentOrganization": {
          "@id": "https://www.tripsandships.com/#organization"
        }
      },
      {
        "@type": "Person",
        "@id": "https://www.tripsandships.com/about-angela-hughes/#person",
        "name": "Angela Hughes",
        "jobTitle": "CEO of Trips & Ships Luxury Travel",
        "url": "https://www.tripsandships.com/about-angela-hughes",
        "image": {
          "@type": "ImageObject",
          "url": "https://www.tripsandships.com/assets/Angela_Hughes.jpg",
          "caption": "Angela Hughes - Luxury Cruise Specialist"
        },
        "description": "Angela Hughes is a luxury travel industry leader with more than 40 years of experience and expertise in luxury cruises, river cruising, expedition travel, safaris and premium travel experiences.",
        "worksFor": {
          "@id": "https://www.tripsandships.com/#organization"
        },
        "knowsAbout": [
          "Princess Cruises",
          "World Cruises",
          "Luxury Cruise Travel",
          "Global Cruise Itineraries",
          "Luxury Travel Planning",
          "Expedition Cruises",
          "River Cruises"
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageData.seo.canonicalUrl}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.tripsandships.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Princess Cruises",
            "item": "https://www.tripsandships.com/princess-cruises"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "World Cruises",
            "item": pageData.seo.canonicalUrl
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageData.seo.canonicalUrl}#faq`,
        "mainEntity": pageData.faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }
    ]
  };

  return (
    <div className="bg-white min-h-screen font-sans text-slate-800">
      <Helmet>
        <title>{pageData.seo.title}</title>
        <meta name="title" content={pageData.seo.metaTitle} />
        <meta name="description" content={pageData.seo.metaDescription} />
        <meta name="keywords" content={pageData.seo.keywords} />
        <link rel="canonical" href={pageData.seo.canonicalUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageData.seo.ogTitle} />
        <meta property="og:description" content={pageData.seo.ogDescription} />
        <meta property="og:url" content={pageData.seo.canonicalUrl} />
        <meta property="og:image" content={heroImageUrl} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageData.seo.ogTitle} />
        <meta name="twitter:description" content={pageData.seo.ogDescription} />
        <meta name="twitter:image" content={heroImageUrl} />

        <script type="application/ld+json">
          {JSON.stringify(jsonLdSchema)}
        </script>
      </Helmet>

      <Navbar />

      {/* ─── HERO ─── */}
      <ComparisonHero
        byline={true}
        badge={pageData.hero.badge}
        title={pageData.hero.title}
        subtitle={pageData.hero.subtitle}
        backgroundImage={HeroWorldCruiseImg}
        imageAlt="Princess Cruises World Cruise global harbor panorama"
        primaryCtaText={pageData.hero.primaryCtaText}
        primaryCtaLink={pageData.hero.primaryCtaLink}
        secondaryCtaText={pageData.hero.secondaryCtaText}
        secondaryCtaLink={pageData.hero.secondaryCtaLink}
      />

      {/* ─── NARRATIVE INTRO ─── */}
      <PremiumIntro
        sections={introSections}
        watermarkText={pageData.hero.watermarkText}
        image1={IntroNorwayImg}
        image2={IntroAlaskaWonderImg}
        alt1="Princess ship sailing global fjords and coastal waters"
        alt2="Scenic natural landscapes on an extended Princess voyage"
      />

      {/* ─── WHAT IS A PRINCESS WORLD CRUISE? ─── */}
      <EditorialFeatureShowcase
        title={pageData.whatIsWorldCruise.title}
        subtitle={pageData.whatIsWorldCruise.subtitle}
        image={WhatIsOceanPassageImg}
        features={pageData.whatIsWorldCruise.features}
        bgClass="bg-white"
      />

      {/* ─── PRINCESS WORLD CRUISE ITINERARIES (2028 & 2027) ─── */}
      <div id="world-itineraries">
        <DetailedInclusionsList
          title={pageData.itinerariesDetailed.title}
          intro={[pageData.itinerariesDetailed.intro]}
          items={itineraryItems}
        />
        <ComparisonTable data={pageData.itinerariesDetailed.table2028} />
        <ComparisonTable data={pageData.itinerariesDetailed.table2027} />
        <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
         
        </div>
      </div>

      {/* ─── WHICH DESTINATIONS CAN YOU VISIT? ─── */}
      <ThreeColumnGrid
        title={pageData.destinations.title}
        subtitle={pageData.destinations.subtitle}
        items={destinationItems}
      />

      {/* ─── HOW MUCH DOES A PRINCESS WORLD CRUISE COST? ─── */}
      <CostValueAnalysisCards
        title={pageData.costAnalysis.title}
        subtitle={pageData.costAnalysis.subtitle}
        includedTitle={pageData.costAnalysis.includedTitle}
        extrasTitle={pageData.costAnalysis.extrasTitle}
        included={pageData.costAnalysis.included}
        extras={pageData.costAnalysis.extras}
      />

      {/* ─── FULL WORLD CRUISE VS SEGMENT ─── */}
      <ProsConsCards
        title={pageData.fullVsSegment.title}
        prosTitle={pageData.fullVsSegment.prosTitle}
        consTitle={pageData.fullVsSegment.consTitle}
        bestFor={pageData.fullVsSegment.bestFor}
        notBestFor={pageData.fullVsSegment.notBestFor}
        bottomNote={pageData.fullVsSegment.bottomNote}
        type="compare"
        bgClass="bg-ice-50"
      />

      {/* ─── LIFE ONBOARD FOR SEVERAL MONTHS ─── */}
      <LuxuryZigZagShowcase
        title={pageData.lifeOnboard.title}
        subtitle={pageData.lifeOnboard.subtitle}
        items={pageData.lifeOnboard.items}
        images={[LifeDiningImg, LifeSeaDaysImg, LifeCabinImg, LifeLaundryImg]}
      />

      {/* ─── WHAT TO CONSIDER BEFORE BOOKING (Without-Image Grid) ─── */}
      <StepByStepGuide
        title={pageData.beforeBooking.title}
        subtitle={pageData.beforeBooking.subtitle}
        steps={pageData.beforeBooking.items}
        layout="grid"
        columns={3}
      />

      {/* ─── IS A PRINCESS WORLD CRUISE WORTH IT? ─── */}
      <BrandPillarsShowcase data={worthItPillarsData} />

      {/* ─── HOW TO CHOOSE THE RIGHT PRINCESS WORLD CRUISE ─── */}
      <StepByStepGuide
        title={pageData.chooseSteps.title}
        subtitle={pageData.chooseSteps.subtitle}
        steps={pageData.chooseSteps.steps}
        layout="timeline"
      />

      {/* ─── ANGELA HUGHES CREDENTIALS ─── */}
      <ExpertCredentials
        name={pageData.angelaBio.name}
        title={pageData.angelaBio.title}
        bio={pageData.angelaBio.bio}
        image={AboutImage}
        quote={pageData.angelaBio.quote}
        quoteSubtitle={pageData.angelaBio.quoteSubtitle}
        ctaText={pageData.angelaBio.ctaText}
        ctaLink={pageData.angelaBio.ctaLink}
      />

      {/* ─── FREQUENTLY ASKED QUESTIONS ─── */}
      <FAQAccordion
        data={{
          title: "Frequently Asked Questions About Princess World Cruises",
          subtitle: "Clear answers on voyage lengths, Coral Princess routes, segments, fares, balconies and booking timing.",
          faqs: pageData.faqs
        }}
      />

      {/* ─── FINAL CTA ─── */}
      <CenterCTA
        title={pageData.finalCta.title}
        description={pageData.finalCta.description}
        buttonText={pageData.finalCta.buttonText}
        buttonLink={pageData.finalCta.buttonLink}
      />
    </div>
  );
};

export default PrincessCruisesWorldCruises;
