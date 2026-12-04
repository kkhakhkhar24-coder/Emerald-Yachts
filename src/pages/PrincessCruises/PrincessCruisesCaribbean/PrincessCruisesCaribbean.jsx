import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar/Navbar';
import pageData from './data.json';

import AboutImage from '@/assets/Angela_Hughes.jpg';
import HeroCaribbeanLagoon from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-grand-perspective.webp';
import IntroBeachWalk from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bahamas-celebration-key-starfish-beach.webp';
import IntroPearlCoveVilla from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bahamas-celebration-key-pearl-cove-super-villa.webp';
import WhyCaribbeanPool from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sveti-stefan-island-overview-drone-scenic-perspective.webp';
import EasternCabanaImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bahamas-celebration-key-starfish-overwater-cabana.webp';
import WesternSwingsBarImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bahamas-celebration-key-swings-bar.webp';
import SouthernDiningImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bahamas-celebration-key-pearl-cove-super-villa-panoramic-view.webp';
import PortFtlSunPrincessImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-genoa-italy-sun-princess-sunrise.webp';
import PortMiamiPanoramicImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-panoramic-view.webp';
import PortCanaveralScenicImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-scenic-perspective.webp';
import PortSanJuanWatersideImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-waterside-ambiance.webp';
import ShipSunStarImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-genoa-italy-star-princess-sunrise-evening-ambiance.webp';
import ShipSkyRegalImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-genoa-italy-star-princess-sunrise-scenic-perspective.webp';
import ShipCaribbeanOtherImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-genoa-italy-star-princess-sunrise-waterside-ambiance.webp';
import PopularStThomasImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bahamas-celebration-key-starfish-beach-panoramic-view.webp';
import PopularSanJuanShoppingImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bahamas-celebration-key-locono-cove-shopping.webp';
import PopularWesternIslandImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sveti-stefan-island-overview-drone.webp';
import PopularSouthernIslandImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sveti-stefan-island-overview-drone-panoramic-view.webp';
import PrivatePrincessCaysImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bahamas-celebration-key-starfish-beach-scenic-perspective.webp';
import PrivateCelebrationKeyImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-luxurious-setting.webp';
import PrivateHalfMoonCayImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-tranquil-waters.webp';
import PrivatePlanningTipImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-discovery-princess-stateroom-window-suite-panoramic-view.webp';
import SeasonWinterImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-golden-hour-glow.webp';
import SeasonSpringImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-spacious-layout.webp';
import SeasonSummerImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-sun-princess-sanctuary-bar.webp';
import SeasonAutumnImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-sun-princess-sanctuary-musician.webp';
import ExcursionsVistaSuiteImg from '@/assets/Princess-Cruises/PrincessCruisesCaribbean/princess-cruises-discovery-princess-stateroom-vista-suite-scenic-perspective.webp';

// Shared UI System Components (From CrystalCruisesWhatsIncluded Architecture)
import ComparisonHero from '@/components/ui/ComparisonHero';
import PremiumIntro from '@/components/ui/PremiumIntro';
import EditorialFeatureShowcase from '@/components/ui/EditorialFeatureShowcase';
import TabbedComparison from '@/components/ui/TabbedComparison';
import ComparisonTable from '@/components/ui/ComparisonTable';
import DetailedInclusionsList from '@/components/ui/DetailedInclusionsList';
import LuxuryZigZagShowcase from '@/components/ui/LuxuryZigZagShowcase';
import BentoGlassmorphismGrid from '@/components/ui/BentoGlassmorphismGrid';
import ThreeColumnGrid from '@/components/ui/ThreeColumnGrid';
import CostValueAnalysisCards from '@/components/ui/CostValueAnalysisCards';
import StepByStepGuide from '@/components/ui/StepByStepGuide';
import BrandPillarsShowcase from '@/components/ui/BrandPillarsShowcase';
import ExpertCredentials from '@/components/ui/ExpertCredentials';
import FAQAccordion from '@/components/ui/FAQAccordion';
import CenterCTA from '@/components/ui/CenterCTA';

const PrincessCruisesCaribbean = () => {
  const heroImageUrl =
    typeof HeroCaribbeanLagoon === 'string' && HeroCaribbeanLagoon.startsWith('http')
      ? HeroCaribbeanLagoon
      : `https://www.tripsandships.com${HeroCaribbeanLagoon}`;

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

  // Region Cards (ThreeColumnGrid) with matched Caribbean images
  const regionImages = [EasternCabanaImg, WesternSwingsBarImg, SouthernDiningImg];
  const regionThreeColItems = pageData.regionsTabbed.categories.map((cat, idx) => ({
    category: "CARIBBEAN REGION",
    title: cat.name,
    description: cat.highlights.join(' '),
    image: regionImages[idx],
    placeholderLabel: cat.name
  }));

  // Departure Ports with matched images
  const departureImages = [
    PortFtlSunPrincessImg,
    PortMiamiPanoramicImg,
    PortCanaveralScenicImg,
    PortSanJuanWatersideImg
  ];
  const departurePortItems = pageData.departurePorts.items.map((item, idx) => ({
    ...item,
    image: departureImages[idx]
  }));

  // Popular Ports Tabs with matched images
  const popularPortImages = [
    PopularStThomasImg,
    PopularSanJuanShoppingImg,
    PopularWesternIslandImg,
    PopularSouthernIslandImg
  ];
  const popularPortCategories = pageData.popularPorts.categories.map((cat, idx) => ({
    ...cat,
    image: popularPortImages[idx]
  }));

  // Private Islands Bento with matched Bahamas/Caribbean images
  const privateIslandImages = [
    PrivatePrincessCaysImg,
    PrivateCelebrationKeyImg,
    PrivateHalfMoonCayImg,
    PrivatePlanningTipImg
  ];
  const privateIslandItems = pageData.privateIslands.items.map((item, idx) => ({
    ...item,
    image: privateIslandImages[idx]
  }));

  // Seasons ThreeColumnGrid with matched images
  const seasonImages = [SeasonWinterImg, SeasonSpringImg, SeasonSummerImg, SeasonAutumnImg];
  const seasonItems = pageData.seasons.items.map((item, idx) => ({
    ...item,
    image: seasonImages[idx],
    placeholderLabel: item.title
  }));

  // Worth It Brand Pillars
  const worthItPillarsData = {
    eyebrow: 'CARIBBEAN VALUE',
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
          "caption": "Princess Caribbean Cruises: Ships, Departure Ports and Itineraries"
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
          "Caribbean cruises",
          "Eastern Caribbean itineraries",
          "Western Caribbean itineraries",
          "Southern Caribbean itineraries",
          "Caribbean cruise ships",
          "Luxury cruise planning"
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
            "name": "Princess Caribbean Cruises",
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
        backgroundImage={HeroCaribbeanLagoon}
        imageAlt="Princess Cruises Caribbean turquoise lagoon and tropical cabanas"
        primaryCtaText={pageData.hero.primaryCtaText}
        primaryCtaLink={pageData.hero.primaryCtaLink}
        secondaryCtaText={pageData.hero.secondaryCtaText}
        secondaryCtaLink={pageData.hero.secondaryCtaLink}
      />

      {/* ─── SECTION 2: NARRATIVE INTRO (PremiumIntro) ─── */}
      <PremiumIntro
        sections={introSections}
        watermarkText={pageData.hero.watermarkText}
        image1={IntroBeachWalk}
        image2={IntroPearlCoveVilla}
        alt1="Caribbean sunset beach walk on a Princess cruise"
        alt2="Caribbean island beachfront villa experience"
      />

      {/* ─── SECTION 3: 1. WHY CHOOSE A PRINCESS CARIBBEAN CRUISE? (EditorialFeatureShowcase) ─── */}
      <EditorialFeatureShowcase
        title={pageData.whyChooseCaribbean.title}
        subtitle={pageData.whyChooseCaribbean.subtitle}
        image={WhyCaribbeanPool}
        features={pageData.whyChooseCaribbean.features}
        bgClass="bg-white"
      />

      {/* ─── SECTION 4: EASTERN VS WESTERN VS SOUTHERN CARIBBEAN (ThreeColumnGrid + ComparisonTable) ─── */}
      <div id="caribbean-regions">
        <ThreeColumnGrid
          title={pageData.regionsTabbed.title}
          subtitle="Compare Eastern, Western and Southern Caribbean ports, scenery and onboard experiences."
          items={regionThreeColItems}
        />
        <ComparisonTable data={pageData.regionsTabbed.comparisonTable} />
        <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
         
        </div>
      </div>

      {/* ─── SECTION 5: 3. DEPARTURE PORTS (DetailedInclusionsList + ComparisonTable) ─── */}
      <DetailedInclusionsList
        title={pageData.departurePorts.title}
        intro={[pageData.departurePorts.intro]}
        items={departurePortItems}
      />
      <ComparisonTable data={pageData.departurePorts.comparisonTable} />

      {/* ─── SECTION 6: 4. BEST PRINCESS CARIBBEAN SHIPS (LuxuryZigZagShowcase) ─── */}
      <LuxuryZigZagShowcase
        title={pageData.shipsShowcase.title}
        subtitle={pageData.shipsShowcase.subtitle}
        items={pageData.shipsShowcase.items}
        images={[ShipSunStarImg, ShipSkyRegalImg, ShipCaribbeanOtherImg]}
      />

      {/* ─── SECTION 7: 5. POPULAR CARIBBEAN PORTS (TabbedComparison) ─── */}
      <TabbedComparison
        title={pageData.popularPorts.title}
        mainBrand={{ name: "Popular Ports" }}
        competitors={popularPortCategories}
        hideVs={true}
        leftLabel="Island Ports"
        rightLabel="Highlights & Sightseeing"
      />

      {/* ─── SECTION 8: 6. PRIVATE ISLAND EXPERIENCES (BentoGlassmorphismGrid) ─── */}
      <BentoGlassmorphismGrid
        title={pageData.privateIslands.title}
        subtitle={pageData.privateIslands.subtitle}
        bentoItems={privateIslandItems}
      />

      {/* ─── SECTION 9: 7. EXAMPLE ITINERARIES (ComparisonTable x 2) ─── */}
      <ComparisonTable data={pageData.itineraries.easternTable} />
      <ComparisonTable data={pageData.itineraries.westernTable} />
      <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
        
      </div>

      {/* ─── SECTION 10: 8. BEST TIME TO CRUISE THE CARIBBEAN (ThreeColumnGrid + ComparisonTable) ─── */}
      <ThreeColumnGrid
        title={pageData.seasons.title}
        subtitle={pageData.seasons.subtitle}
        items={seasonItems}
      />
      <ComparisonTable data={pageData.seasons.comparisonTable} />

      {/* ─── SECTION 11: 9–10. CRUISE LENGTHS & SHORE EXCURSIONS (EditorialFeatureShowcase + ComparisonTable) ─── */}
      <EditorialFeatureShowcase
        title={pageData.lengthsAndExcursions.title}
        subtitle={pageData.lengthsAndExcursions.subtitle}
        image={ExcursionsVistaSuiteImg}
        features={pageData.lengthsAndExcursions.features}
        bgClass="bg-ice-50"
      />
      <ComparisonTable data={pageData.lengthsAndExcursions.excursionTable} />
      <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
        <p className="font-sans text-sm text-navy-700 bg-ice-50 border border-ice-200 rounded-xl px-6 py-4 text-center font-medium">
          {pageData.lengthsAndExcursions.bufferNote}
        </p>
      </div>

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

      {/* ─── SECTION 14: 13. IS A PRINCESS CARIBBEAN CRUISE WORTH IT? (BrandPillarsShowcase) ─── */}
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
          subtitle: "Clear answers on Princess Caribbean regions, ships, departure ports, private islands and seasonal planning.",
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

export default PrincessCruisesCaribbean;
