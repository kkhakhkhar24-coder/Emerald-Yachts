import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar/Navbar';
import pageData from './data.json';

import AboutImage from '@/assets/Angela_Hughes.jpg';
import HeroAmalfiSunPrincess from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-amalfi-italy-sunrise-sun-princess.webp';
import IntroAmalfiCoastline from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-amalfi-italy-coastline-overview.webp';
import IntroGenoaStarPrincess from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-genoa-italy-star-princess-sunrise-golden-hour-glow.webp';
import WhyMedMessinaImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-messina-italy-star-princess-sail-in-sunrise-drone.webp';
import PortBarcelonaImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-genoa-italy-star-princess-sunrise-panoramic-view.webp';
import PortRomeImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-genoa-italy-sun-princess-sunrise.webp';
import PortAthensImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-panoramic-view.webp';
import PortTriesteImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-bar-montenegro-sun-princess-sail-in-sailaway-drone-panoramic-view.webp';
import BestPortKotorImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-golden-hour-glow.webp';
import BestPortGenoaImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-genoa-italy-star-princess-sunrise-refined-elegance.webp';
import DiningPanoramicImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-sun-princess-sanctuary-dining-panoramic-view.webp';
import SanctuaryPoolImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-sun-princess-sanctuary-pool.webp';
import VistaSuiteImg from '@/assets/Princess-Cruises/PrincessCruisesMediterranean/princess-cruises-discovery-princess-stateroom-vista-suite-panoramic-view.webp';

// Shared UI System Components (From CrystalCruisesWhatsIncluded Architecture)
import ComparisonHero from '@/components/ui/ComparisonHero';
import PremiumIntro from '@/components/ui/PremiumIntro';
import EditorialFeatureShowcase from '@/components/ui/EditorialFeatureShowcase';
import ProsConsCards from '@/components/ui/ProsConsCards';
import ComparisonTable from '@/components/ui/ComparisonTable';
import DetailedInclusionsList from '@/components/ui/DetailedInclusionsList';
import TabbedComparison from '@/components/ui/TabbedComparison';
import LuxuryZigZagShowcase from '@/components/ui/LuxuryZigZagShowcase';
import BentoGlassmorphismGrid from '@/components/ui/BentoGlassmorphismGrid';
import ThreeColumnGrid from '@/components/ui/ThreeColumnGrid';
import CostValueAnalysisCards from '@/components/ui/CostValueAnalysisCards';
import StepByStepGuide from '@/components/ui/StepByStepGuide';
import BrandPillarsShowcase from '@/components/ui/BrandPillarsShowcase';
import ExpertCredentials from '@/components/ui/ExpertCredentials';
import FAQAccordion from '@/components/ui/FAQAccordion';
import CenterCTA from '@/components/ui/CenterCTA';

const PrincessCruisesMediterranean = () => {
  const heroImageUrl =
    typeof HeroAmalfiSunPrincess === 'string' && HeroAmalfiSunPrincess.startsWith('http')
      ? HeroAmalfiSunPrincess
      : `https://www.tripsandships.com${HeroAmalfiSunPrincess}`;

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

  // Departure Ports with matched Mediterranean port/ship images
  const departurePortImages = [PortBarcelonaImg, PortRomeImg, PortAthensImg, PortTriesteImg];
  const departurePortItems = pageData.departurePorts.items.map((item, idx) => ({
    ...item,
    image: departurePortImages[idx]
  }));

  // Best Ports categories with matched images
  const bestPortImages = [
    PortBarcelonaImg,
    IntroAmalfiCoastline,
    WhyMedMessinaImg,
    PortAthensImg,
    BestPortKotorImg
  ];
  const bestPortCategories = pageData.bestPorts.categories.map((cat, idx) => ({
    ...cat,
    image: bestPortImages[idx]
  }));

  // Voyage Lengths Bento with images
  const voyageLengthImages = [
    BestPortGenoaImg,
    PortTriesteImg,
    IntroGenoaStarPrincess,
    VistaSuiteImg
  ];
  const voyageLengthItems = pageData.voyageLengths.map((item, idx) => ({
    ...item,
    image: voyageLengthImages[idx]
  }));

  // Excursions ThreeColumnGrid with images
  const excursionImages = [WhyMedMessinaImg, DiningPanoramicImg, IntroAmalfiCoastline];
  const excursionItems = pageData.excursionsThreeCol.items.map((item, idx) => ({
    ...item,
    image: excursionImages[idx],
    placeholderLabel: item.title
  }));

  // Worth It Brand Pillars
  const worthItPillarsData = {
    eyebrow: 'MEDITERRANEAN VALUE',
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
          "caption": "Princess Mediterranean Cruises: Itineraries, Ports and Planning Tips"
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
        "description": "A luxury travel advisory specializing in premium cruises, river cruises, expeditions, safaris and customized travel experiences.",
        "parentOrganization": {
          "@id": "https://www.tripsandships.com/#organization"
        }
      },
      {
        "@type": "Person",
        "@id": "https://www.tripsandships.com/about-angela-hughes/#person",
        "name": "Angela Hughes",
        "jobTitle": "CEO and Luxury Travel Advisor",
        "url": "https://www.tripsandships.com/about-angela-hughes",
        "image": {
          "@type": "ImageObject",
          "url": "https://www.tripsandships.com/assets/Angela_Hughes.jpg",
          "caption": "Angela Hughes - Luxury Cruise Specialist"
        },
        "description": "Angela Hughes is the CEO of Trips & Ships Luxury Travel, founder of Luxury Travel University and an experienced luxury travel industry leader specializing in premium cruises and customized travel.",
        "worksFor": {
          "@id": "https://www.tripsandships.com/#organization"
        },
        "knowsAbout": [
          "Princess Cruises",
          "Mediterranean cruises",
          "Western Mediterranean itineraries",
          "Eastern Mediterranean itineraries",
          "Greek Isles cruises",
          "Luxury cruise planning",
          "European travel"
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
            "name": "Princess Mediterranean Cruises",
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

      {/* ─── SECTION 1: HERO (ComparisonHero) ─── */}
      <ComparisonHero
        byline={true}
        badge={pageData.hero.badge}
        title={pageData.hero.title}
        subtitle={pageData.hero.subtitle}
        backgroundImage={HeroAmalfiSunPrincess}
        imageAlt="Sun Princess cruising along the Amalfi Coast in the Mediterranean"
        primaryCtaText={pageData.hero.primaryCtaText}
        primaryCtaLink={pageData.hero.primaryCtaLink}
        secondaryCtaText={pageData.hero.secondaryCtaText}
        secondaryCtaLink={pageData.hero.secondaryCtaLink}
      />

      {/* ─── SECTION 2: NARRATIVE INTRO (PremiumIntro) ─── */}
      <PremiumIntro
        sections={introSections}
        watermarkText={pageData.hero.watermarkText}
        image1={IntroAmalfiCoastline}
        image2={IntroGenoaStarPrincess}
        alt1="Princess ship sailing past the Amalfi Coastline"
        alt2="Star Princess at sunrise in Genoa Italy"
      />

      {/* ─── SECTION 3: 1. WHY CHOOSE A PRINCESS MEDITERRANEAN CRUISE? (EditorialFeatureShowcase) ─── */}
      <EditorialFeatureShowcase
        title={pageData.whyChooseMed.title}
        subtitle={pageData.whyChooseMed.subtitle}
        image={WhyMedMessinaImg}
        features={pageData.whyChooseMed.features}
        bgClass="bg-white"
      />

      {/* ─── SECTION 4: 2. WESTERN VS EASTERN MEDITERRANEAN (ProsConsCards + ComparisonTable) ─── */}
      <div id="mediterranean-routes">
        <ProsConsCards
          title={pageData.westernVsEastern.title}
          prosTitle={pageData.westernVsEastern.prosTitle}
          consTitle={pageData.westernVsEastern.consTitle}
          bestFor={pageData.westernVsEastern.bestFor}
          notBestFor={pageData.westernVsEastern.notBestFor}
          bottomNote={pageData.westernVsEastern.bottomNote}
          type="compare"
          bgClass="bg-ice-50"
        />
        <ComparisonTable data={pageData.westernVsEastern.comparisonTable} />
      </div>

      {/* ─── SECTION 5: 3. POPULAR DEPARTURE PORTS (DetailedInclusionsList) ─── */}
      <DetailedInclusionsList
        title={pageData.departurePorts.title}
        intro={[pageData.departurePorts.intro]}
        items={departurePortItems}
      />

      {/* ─── SECTION 6: 4. BEST MEDITERRANEAN PORTS (TabbedComparison) ─── */}
      <TabbedComparison
        title={pageData.bestPorts.title}
        mainBrand={{ name: "Mediterranean Ports" }}
        competitors={bestPortCategories}
        hideVs={true}
        leftLabel="Port Highlights"
        rightLabel="Sightseeing & Planning Notes"
      />

      {/* ─── SECTION 7: 5. EXAMPLE ITINERARIES (ComparisonTable x 2) ─── */}
      <ComparisonTable data={pageData.itineraryExamples.westernTable} />
      <ComparisonTable data={pageData.itineraryExamples.easternTable} />
      <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
        
      </div>

      {/* ─── SECTION 8: 6. BEST TIME TO CRUISE THE MEDITERRANEAN (LuxuryZigZagShowcase + ComparisonTable) ─── */}
      <LuxuryZigZagShowcase
        title={pageData.seasonsZigZag.title}
        subtitle={pageData.seasonsZigZag.subtitle}
        items={pageData.seasonsZigZag.items}
        images={[IntroAmalfiCoastline, SanctuaryPoolImg, BestPortKotorImg]}
      />
      <ComparisonTable data={pageData.seasonsZigZag.monthTable} />

      {/* ─── SECTION 9: 7. VOYAGE LENGTHS (BentoGlassmorphismGrid) ─── */}
      <BentoGlassmorphismGrid
        title=" How Long Should Your Princess Mediterranean Cruise Be?"
        subtitle="REGIONAL VOYAGES, 1–2 WEEK CRUISES & COMBINED ITINERARIES"
        bentoItems={voyageLengthItems}
      />

      {/* ─── SECTION 10: 8. SHORE EXCURSIONS (ThreeColumnGrid + ComparisonTable) ─── */}
      <ThreeColumnGrid
        title={pageData.excursionsThreeCol.title}
        subtitle={pageData.excursionsThreeCol.subtitle}
        items={excursionItems}
      />
      <ComparisonTable data={pageData.excursionsThreeCol.comparisonTable} />
      <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
        <p className="font-sans text-sm text-navy-700 bg-ice-50 border border-ice-200 rounded-xl px-6 py-4 text-center font-medium">
          {pageData.excursionsThreeCol.bufferNote}
        </p>
      </div>

      {/* ─── SECTION 11: 9–10. PORT LOGISTICS & CHOOSING YOUR SHIP (EditorialFeatureShowcase) ─── */}
      <EditorialFeatureShowcase
        title={pageData.portAndShipEditorial.title}
        subtitle={pageData.portAndShipEditorial.subtitle}
        image={VistaSuiteImg}
        features={pageData.portAndShipEditorial.features}
        bgClass="bg-ice-50"
      />

      {/* ─── SECTION 12: 11. WHAT IS INCLUDED (CostValueAnalysisCards) ─── */}
      <CostValueAnalysisCards
        title={pageData.inclusionsVsExtras.title}
        subtitle={pageData.inclusionsVsExtras.subtitle}
        includedTitle={pageData.inclusionsVsExtras.includedTitle}
        extrasTitle={pageData.inclusionsVsExtras.extrasTitle}
        included={pageData.inclusionsVsExtras.included}
        extras={pageData.inclusionsVsExtras.extras}
      />

      {/* ─── SECTION 13: 12. HOW TO PLAN (StepByStepGuide) ─── */}
      <StepByStepGuide
        title={pageData.planningSteps.title}
        subtitle={pageData.planningSteps.subtitle}
        steps={pageData.planningSteps.steps}
        layout="grid"
        columns={3}
      />

      {/* ─── SECTION 14: 13. IS A PRINCESS MEDITERRANEAN CRUISE WORTH IT? (BrandPillarsShowcase) ─── */}
      <BrandPillarsShowcase data={worthItPillarsData} />

      {/* ─── SECTION 15: ANGELA HUGHES CREDENTIALS (ExpertCredentials) ─── */}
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

      {/* ─── SECTION 16: FREQUENTLY ASKED QUESTIONS (FAQAccordion) ─── */}
      <FAQAccordion
        data={{
          title: "Frequently Asked Questions",
          subtitle: "Clear answers on Princess Mediterranean routes, departure ports, seasons, shore excursions and planning.",
          faqs: pageData.faqs
        }}
      />

      {/* ─── SECTION 17: FINAL CTA (CenterCTA) ─── */}
      <CenterCTA
        title={pageData.finalCta.title}
        description={pageData.finalCta.description}
        buttonText={pageData.finalCta.buttonText}
        buttonLink={pageData.finalCta.buttonLink}
      />
    </div>
  );
};

export default PrincessCruisesMediterranean;
