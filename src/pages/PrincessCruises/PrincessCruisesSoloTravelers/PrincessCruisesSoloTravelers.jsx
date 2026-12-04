import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar/Navbar';
import pageData from './data.json';

import AboutImage from '@/assets/Angela_Hughes.jpg';
import HeroSoloSunPrincess from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise.webp';
import IntroYogaSanctuary from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-sun-princess-yoga-sanctuary.webp';
import IntroInteriorCabin from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-social-media-discovery-princess-stateroom-interior.webp';
import GoodForSoloBar from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-sun-princess-sanctuary-bar.webp';
import GoodForSoloSanctuaryImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-sun-princess-sanctuary-yoga.webp';
import StarPrincessShipImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-genoa-italy-star-princess-sunrise.webp';
import WindowCabinImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-discovery-princess-stateroom-window-suite.webp';
import InteriorCategoryImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-discovery-princess-stateroom-premium-suite.webp';
import OceanviewCategoryImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-discovery-princess-stateroom-premium-suite-panoramic-view.webp';
import BalconySuiteImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-discovery-princess-stateroom-penthouse-suite.webp';
import MiniSuiteImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-discovery-princess-stateroom-vista-suite.webp';
import OwnersSuiteImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-discovery-princess-stateroom-owners-suite-panoramic-view.webp';
import SocialSwingsBarImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-bahamas-celebration-key-swings-bar.webp';
import SocialMusicianImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-sun-princess-sanctuary-musician.webp';
import SocialExcursionImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-denali-national-park-alaska-hiking.webp';
import DiningMainImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-sun-princess-sanctuary-dining-panoramic-view.webp';
import DiningFlexibleImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-bahamas-celebration-key-pearl-cove-super-villa-panoramic-view.webp';
import DiningSpecialtyImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-sun-princess-sanctuary-dining.webp';
import AlaskaDestImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-anchorage-alaska-royal-princess-sailaway-whittier-drone-panoramic-view.webp';
import CaribbeanDestImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-bahamas-celebration-key-starfish-super-villa.webp';
import MediterraneanDestImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-amalfi-italy-coastline-overview.webp';
import NorthernEuropeDestImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-olden-norway-sky-princess-sail-in-drone.webp';
import SafetyBeforeImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-discovery-princess-seattle-washington-usa-ship-aerial-drone.webp';
import SafetyOnboardImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-sun-princess-sanctuary-pool.webp';
import SafetyAshoreImg from '@/assets/Princess-Cruises/PrincessCruisesSoloTravelers/princess-cruises-denali-lodge-alaska-deck.webp';

// Shared UI System Components (From CrystalCruisesWhatsIncluded Architecture)
import ComparisonHero from '@/components/ui/ComparisonHero';
import PremiumIntro from '@/components/ui/PremiumIntro';
import ThreeColumnGrid from '@/components/ui/ThreeColumnGrid';
import EditorialFeatureShowcase from '@/components/ui/EditorialFeatureShowcase';
import DetailedInclusionsList from '@/components/ui/DetailedInclusionsList';
import LuxuryZigZagShowcase from '@/components/ui/LuxuryZigZagShowcase';
import ProsConsCards from '@/components/ui/ProsConsCards';
import BentoGlassmorphismGrid from '@/components/ui/BentoGlassmorphismGrid';
import CostValueAnalysisCards from '@/components/ui/CostValueAnalysisCards';
import TabbedComparison from '@/components/ui/TabbedComparison';
import ComparisonTable from '@/components/ui/ComparisonTable';
import BrandPillarsShowcase from '@/components/ui/BrandPillarsShowcase';
import StepByStepGuide from '@/components/ui/StepByStepGuide';
import ExpertCredentials from '@/components/ui/ExpertCredentials';
import FAQAccordion from '@/components/ui/FAQAccordion';
import CenterCTA from '@/components/ui/CenterCTA';

const PrincessCruisesSoloTravelers = () => {
  const heroImageUrl =
    typeof HeroSoloSunPrincess === 'string' && HeroSoloSunPrincess.startsWith('http')
      ? HeroSoloSunPrincess
      : `https://www.tripsandships.com${HeroSoloSunPrincess}`;

  // Section 2: Narrative Intro mapping for PremiumIntro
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

  // Section 4: Solo Cabins items with images
  const soloCabinImages = [IntroInteriorCabin, StarPrincessShipImg, WindowCabinImg];
  const soloCabinItems = pageData.soloCabinsEditorial.items.map((item, idx) => ({
    ...item,
    image: soloCabinImages[idx]
  }));

  // Section 6: Stateroom Categories with images
  const stateroomCategoryImages = [
    InteriorCategoryImg,
    OceanviewCategoryImg,
    BalconySuiteImg,
    MiniSuiteImg,
    OwnersSuiteImg
  ];
  const stateroomCategoryItems = pageData.stateroomCategories.categories.map((cat, idx) => ({
    ...cat,
    image: stateroomCategoryImages[idx]
  }));

  // Section 7: Social Bento items with images
  const socialBentoImages = [
    GoodForSoloBar,
    SocialSwingsBarImg,
    SocialMusicianImg,
    SocialExcursionImg
  ];
  const socialBentoItems = pageData.socialBento.map((item, idx) => ({
    ...item,
    image: socialBentoImages[idx]
  }));

  // Section 8: Destinations mapping for ThreeColumnGrid (Verified destination photography)
  const destinationImages = [
    AlaskaDestImg,
    CaribbeanDestImg,
    MediterraneanDestImg,
    NorthernEuropeDestImg
  ];
  const destinationItems = pageData.destinationsThreeCol.items.map((item, idx) => ({
    ...item,
    image: destinationImages[idx],
    placeholderLabel: item.title
  }));

  // Section 9: Safety items with images
  const safetyImages = [SafetyBeforeImg, SafetyOnboardImg, SafetyAshoreImg];
  const safetyItems = pageData.safetyGuide.items.map((item, idx) => ({
    ...item,
    image: safetyImages[idx]
  }));

  // Section 11: Brand Pillars mapping
  const firstTimePillarsData = {
    eyebrow: 'FIRST-TIME SOLO CRUISING',
    title: pageData.firstTimePillars.title,
    subtitle: pageData.firstTimePillars.subtitle,
    pillars: pageData.firstTimePillars.pillars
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
          "caption": "Princess Cruises for Solo Travelers: Staterooms, Fares and Onboard Life"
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
          "Solo cruises",
          "Princess Cruises",
          "Independent travel",
          "Single-occupancy cruise fares",
          "Cruise staterooms",
          "Luxury cruises",
          "Cruise vacation planning"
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
            "name": "Princess Cruises for Solo Travelers",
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
        backgroundImage={HeroSoloSunPrincess}
        imageAlt="Sun Princess cruising at sunrise for solo travelers"
        primaryCtaText={pageData.hero.primaryCtaText}
        primaryCtaLink={pageData.hero.primaryCtaLink}
        secondaryCtaText={pageData.hero.secondaryCtaText}
        secondaryCtaLink={pageData.hero.secondaryCtaLink}
      />

      {/* ─── SECTION 2: NARRATIVE INTRO (PremiumIntro) ─── */}
      <PremiumIntro
        sections={introSections}
        watermarkText={pageData.hero.watermarkText}
        image1={IntroYogaSanctuary}
        image2={IntroInteriorCabin}
        alt1="Solo traveler wellness and relaxation on Sun Princess"
        alt2="Princess Cruises interior stateroom for solo travelers"
      />

      {/* ─── SECTION 3: 1. IS PRINCESS GOOD FOR SOLO TRAVELERS? (EditorialFeatureShowcase) ─── */}
      <EditorialFeatureShowcase
        title={pageData.goodForSolo.title}
        subtitle={pageData.goodForSolo.subtitle}
        image={GoodForSoloSanctuaryImg}
        features={pageData.goodForSolo.features}
        bgClass="bg-white"
      />

      {/* ─── SECTION 4: 2. DOES PRINCESS HAVE SOLO CABINS? (DetailedInclusionsList) ─── */}
      <div id="solo-cabins">
        <DetailedInclusionsList
          title={pageData.soloCabinsEditorial.title}
          intro={[pageData.soloCabinsEditorial.intro]}
          items={soloCabinItems}
        />
      </div>

      {/* ─── SECTION 5: 3. SINGLE SUPPLEMENT TABLE & FACTORS (ComparisonTable + ProsConsCards) ─── */}
      <ComparisonTable data={pageData.singleSupplement.table} />
      <ProsConsCards
        title={pageData.singleSupplement.title}
        prosTitle={pageData.singleSupplement.prosTitle}
        consTitle={pageData.singleSupplement.consTitle}
        bestFor={pageData.singleSupplement.bestFor}
        notBestFor={pageData.singleSupplement.notBestFor}
        bottomNote={pageData.singleSupplement.bottomNote}
        type="compare"
        bgClass="bg-ice-50"
      />

      {/* ─── SECTION 6: 4. BEST PRINCESS STATEROOMS FOR SOLO TRAVELERS (TabbedComparison + ComparisonTable) ─── */}
      <TabbedComparison
        title={pageData.stateroomCategories.title}
        mainBrand={{ name: "Solo Stateroom Options" }}
        competitors={stateroomCategoryItems}
        hideVs={true}
        leftLabel="Accommodation & Layout"
        rightLabel="Key Benefits for Solo Guests"
      />
      <ComparisonTable data={pageData.stateroomCategories.comparisonTable} />
      <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
        <p className="font-sans text-sm text-navy-700 bg-ice-50 border border-ice-200 rounded-xl px-6 py-4 text-center font-medium">
          {pageData.stateroomCategories.bookingTip}
        </p>
      </div>

      {/* ─── SECTION 7: 5. HOW TO MEET OTHER SOLO TRAVELERS (BentoGlassmorphismGrid + StepByStepGuide) ─── */}
      <BentoGlassmorphismGrid
        title="How to Meet Other Solo Travelers on Princess"
        subtitle="OPPORTUNITIES TO CONNECT ONBOARD & ASHORE (VARY BY SAILING)"
        bentoItems={socialBentoItems}
      />
      <StepByStepGuide
        title={pageData.socialTips.title}
        subtitle={pageData.socialTips.subtitle}
        steps={pageData.socialTips.steps}
        layout="grid"
        columns={3}
      />

      {/* ─── SECTION 8: 6. DINING ALONE ON PRINCESS CRUISES (LuxuryZigZagShowcase) ─── */}
      <LuxuryZigZagShowcase
        title={pageData.diningZigZag.title}
        subtitle={pageData.diningZigZag.subtitle}
        items={pageData.diningZigZag.items}
        images={[DiningMainImg, DiningFlexibleImg, DiningSpecialtyImg]}
      />

      {/* ─── SECTION 9: 7. PRINCESS PACKAGES FOR SOLO TRAVELERS (CostValueAnalysisCards) ─── */}
      <CostValueAnalysisCards
        title={pageData.packagesCostValue.title}
        subtitle={pageData.packagesCostValue.subtitle}
        includedTitle={pageData.packagesCostValue.includedTitle}
        extrasTitle={pageData.packagesCostValue.extrasTitle}
        included={pageData.packagesCostValue.included}
        extras={pageData.packagesCostValue.extras}
      />

      {/* ─── SECTION 10: 8. BEST DESTINATIONS FOR SOLO TRAVELERS (ThreeColumnGrid) ─── */}
      <ThreeColumnGrid
        title={pageData.destinationsThreeCol.title}
        subtitle={pageData.destinationsThreeCol.subtitle}
        items={destinationItems}
      />

      {/* ─── SECTION 11: 9. SAFETY TIPS FOR SOLO TRAVELERS (DetailedInclusionsList) ─── */}
      <DetailedInclusionsList
        title={pageData.safetyGuide.title}
        intro={[pageData.safetyGuide.intro]}
        items={safetyItems}
      />

      {/* ─── SECTION 12: 10. HOW TO SAVE MONEY ON A PRINCESS SOLO CRUISE (StepByStepGuide) ─── */}
      <StepByStepGuide
        title={pageData.saveMoneySteps.title}
        subtitle={pageData.saveMoneySteps.subtitle}
        steps={pageData.saveMoneySteps.steps}
        layout="grid"
        columns={3}
      />

      {/* ─── SECTION 13: 11. FIRST-TIME SOLO TRAVELERS (BrandPillarsShowcase) ─── */}
      <BrandPillarsShowcase data={firstTimePillarsData} />

      {/* ─── SECTION 14: 12. EXPERT ADVICE CTA (CenterCTA) ─── */}
      <CenterCTA
        title={pageData.middleCta.title}
        description={pageData.middleCta.description}
        buttonText={pageData.middleCta.buttonText}
        buttonLink={pageData.middleCta.buttonLink}
      />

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
          subtitle: "Clear answers to common questions about Princess solo cabins, single supplements, dining and packages.",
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

export default PrincessCruisesSoloTravelers;
