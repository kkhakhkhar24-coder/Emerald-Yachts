import React from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar/Navbar';
import { Link } from 'react-router-dom';
import pageData from './data.json';

import AboutImage from '@/assets/Angela_Hughes.jpg';
import HeroCaptainsCircleImg from '@/assets/Princess-Cruises/PrincessCruisesCaptainsCircle/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-drone-refined-elegance.webp';
import IntroBarImg from '@/assets/Princess-Cruises/PrincessCruisesCaptainsCircle/princess-cruises-bar-montenegro-sun-princess-sail-in-sailaway-drone-luxurious-setting.webp';
import IntroDiningImg from '@/assets/Princess-Cruises/PrincessCruisesCaptainsCircle/princess-cruises-bar-montenegro-sun-princess-sail-in-sailaway-drone-refined-elegance.webp';
import WhatIsMusicianImg from '@/assets/Princess-Cruises/PrincessCruisesCaptainsCircle/princess-cruises-kotor-montenegro-overview-drone-architectural-elegance.webp';
import RuleSuiteCreditImg from '@/assets/Princess-Cruises/PrincessCruisesCaptainsCircle/princess-cruises-discovery-princess-stateroom-penthouse-suite-evening-ambiance.webp';
import RuleUpgradeTimingImg from '@/assets/Princess-Cruises/PrincessCruisesCaptainsCircle/princess-cruises-bar-montenegro-sun-princess-sail-in-sunrise-evening-ambiance.webp';
import RuleCheckStatusImg from '@/assets/Princess-Cruises/PrincessCruisesCaptainsCircle/princess-cruises-kotor-montenegro-overview-drone-luxurious-setting.webp';
import RuleChildrenImg from '@/assets/Princess-Cruises/PrincessCruisesCaptainsCircle/princess-cruises-bahamas-celebration-key-starfish-overwater-cabana.webp';

// Shared UI System Components (From CrystalCruisesWhatsIncluded Architecture)
import ComparisonHero from '@/components/ui/ComparisonHero';
import PremiumIntro from '@/components/ui/PremiumIntro';
import EditorialFeatureShowcase from '@/components/ui/EditorialFeatureShowcase';
import BrandPillarsShowcase from '@/components/ui/BrandPillarsShowcase';
import ComparisonTable from '@/components/ui/ComparisonTable';
import CostValueAnalysisCards from '@/components/ui/CostValueAnalysisCards';
import DetailedInclusionsList from '@/components/ui/DetailedInclusionsList';
import ProsConsCards from '@/components/ui/ProsConsCards';
import StepByStepGuide from '@/components/ui/StepByStepGuide';
import ExpertCredentials from '@/components/ui/ExpertCredentials';
import FAQAccordion from '@/components/ui/FAQAccordion';
import CenterCTA from '@/components/ui/CenterCTA';

const PrincessCruisesCaptainsCircle = () => {
  const heroImageUrl =
    typeof HeroCaptainsCircleImg === 'string' && HeroCaptainsCircleImg.startsWith('http')
      ? HeroCaptainsCircleImg
      : `https://www.tripsandships.com${HeroCaptainsCircleImg}`;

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

  // Membership Levels (Without-Image 2x2 BrandPillarsShowcase)
  const tierIcons = ['compass', 'star', 'ship', 'window'];
  const membershipPillarsData = {
    title: pageData.membershipLevels.title,
    subtitle: "Progress through Gold, Ruby, Platinum and Elite based on completed cruises or accumulated cruise days.",
    pillars: pageData.membershipLevels.categories.map((cat, idx) => ({
      title: cat.name,
      description: cat.highlights.join(' '),
      icon: tierIcons[idx % tierIcons.length]
    }))
  };

  // Program Details DetailedInclusionsList with distinct images
  const ruleImages = [RuleSuiteCreditImg, RuleUpgradeTimingImg, RuleCheckStatusImg, RuleChildrenImg];
  const ruleItems = pageData.programDetails.items.map((item, idx) => ({
    ...item,
    image: ruleImages[idx]
  }));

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
          "caption": "Princess Captain's Circle: Loyalty Levels and Benefits Explained"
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
          "Princess Captain's Circle",
          "Cruise Loyalty Programs",
          "Luxury Cruise Travel",
          "Cruise Itinerary Planning"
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
            "name": "Captain's Circle",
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
        backgroundImage={HeroCaptainsCircleImg}
        imageAlt="Sun Princess sailing at sunrise for Captain's Circle loyalty guests"
        primaryCtaText={pageData.hero.primaryCtaText}
        primaryCtaLink={pageData.hero.primaryCtaLink}
        secondaryCtaText={pageData.hero.secondaryCtaText}
        secondaryCtaLink={pageData.hero.secondaryCtaLink}
      />

      {/* ─── NARRATIVE INTRO ─── */}
      <PremiumIntro
        sections={introSections}
        watermarkText={pageData.hero.watermarkText}
        image1={IntroBarImg}
        image2={IntroDiningImg}
        alt1="Princess Cruises Sanctuary bar social experience"
        alt2="Princess Cruises specialty dining service"
      />

      {/* ─── WHAT IS PRINCESS CAPTAIN'S CIRCLE? ─── */}
      <EditorialFeatureShowcase
        title={pageData.whatIsCaptainsCircle.title}
        subtitle={pageData.whatIsCaptainsCircle.subtitle}
        image={WhatIsMusicianImg}
        features={pageData.whatIsCaptainsCircle.features}
        bgClass="bg-white"
      />

      {/* ─── MEMBERSHIP LEVELS & COMPARISON TABLE (Without-Image 2x2 Showcase) ─── */}
      <div id="loyalty-levels">
        <BrandPillarsShowcase data={membershipPillarsData} />
        <ComparisonTable data={pageData.membershipLevels.comparisonTable} />
        <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
          <p className="font-sans text-sm text-navy-700 bg-ice-50 border border-ice-200 rounded-xl px-6 py-4 text-center font-medium">
            {pageData.membershipLevels.note}
          </p>
        </div>
      </div>

      {/* ─── CRUISE CREDITS VS CRUISE DAYS ─── */}
      <CostValueAnalysisCards
        title={pageData.creditsVsDays.title}
        subtitle={pageData.creditsVsDays.subtitle}
        includedTitle={pageData.creditsVsDays.includedTitle}
        extrasTitle={pageData.creditsVsDays.extrasTitle}
        included={pageData.creditsVsDays.included}
        extras={pageData.creditsVsDays.extras}
      />

      {/* ─── PROGRAM DETAILS (SUITES, SOLO CREDITS, UPGRADES, STATUS, CHILDREN) ─── */}
      <DetailedInclusionsList
        title={pageData.programDetails.title}
        intro={[pageData.programDetails.intro]}
        items={ruleItems}
      />

      {/* ─── IS PRINCESS CAPTAIN'S CIRCLE WORTH IT? ─── */}
      <ProsConsCards
        title={pageData.worthIt.title}
        prosTitle={pageData.worthIt.prosTitle}
        consTitle={pageData.worthIt.consTitle}
        bestFor={pageData.worthIt.bestFor}
        notBestFor={pageData.worthIt.notBestFor}
        bottomNote={pageData.worthIt.bottomNote}
        type="compare"
        bgClass="bg-ice-50"
      />

      {/* ─── CAPTAIN'S CIRCLE VS PRINCESS PLUS & PREMIER ─── */}
      <ComparisonTable data={pageData.vsPackages.table} />
      <div className="max-w-[1000px] mx-auto px-6 pb-12 -mt-6">
        <p className="font-sans text-sm text-navy-700 bg-ice-50 border border-ice-200 rounded-xl px-6 py-4 text-center font-medium">
          {pageData.vsPackages.note}{' '}
          For a detailed comparison of the packages, see{' '}
          <Link to="/princess-cruises/plus-vs-premier" className="underline font-bold text-navy-900 hover:text-gold-600">
            Princess Plus vs. Princess Premier
          </Link>.
        </p>
      </div>

      {/* ─── HOW TO MAKE THE MOST OF YOUR MEMBERSHIP ─── */}
      <StepByStepGuide
        title={pageData.maximizeSteps.title}
        subtitle={pageData.maximizeSteps.subtitle}
        steps={pageData.maximizeSteps.steps}
        layout="grid"
        columns={3}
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
          title: "Frequently Asked Questions About Princess Captain’s Circle",
          subtitle: "Clear answers on Gold, Ruby, Platinum and Elite tiers, cruise credits, cruise days and package compatibility.",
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

export default PrincessCruisesCaptainsCircle;
