"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="medium"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Clients",
          id: "#clients",
        },
        {
          name: "Results",
          id: "#results",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Team",
          id: "#team",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Get Started",
        href: "#contact",
      }}
      brandName="SocialSphere Agency"
    />
  </div>

  <div id="home" data-section="home">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="SocialSphere Agency"
      description="Amplify Your Brand's Voice. We craft data-driven social media strategies that elevate presence, engage audiences, and drive measurable growth."
      buttons={[
        {
          text: "Our Services",
          href: "#services",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/female-manager-reviewing-documents_482257-123692.jpg"
      imageAlt="SocialSphere Agency team collaborating on a digital marketing strategy"
      mediaAnimation="entrance-slide"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      tag="About Us"
      title="Unlock Your Social Potential with Strategic Expertise"
      description="At SocialSphere, we don't just manage social media; we architect digital success. Our bespoke strategies are designed to connect you with your ideal audience, cultivate a thriving community, and convert engagement into tangible business results. Partner with us to transform your online presence."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Strategic Content Creation",
          description: "Crafting compelling visuals and engaging copy tailored to each platform and your target audience.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-making-beauty-vlog-with-her-professional-camera_23-2149039668.jpg",
          imageAlt: "Person creating social media content on a tablet",
        },
        {
          title: "Proactive Community Management",
          description: "Building and nurturing your online community through active engagement and responsive interaction.",
          imageSrc: "http://img.b2bpic.net/free-photo/beauty-blogger-live-streaming-makeup-review-video-online_53876-98461.jpg",
          imageAlt: "Diverse people interacting on a social media feed",
        },
        {
          title: "Optimized Paid Campaigns",
          description: "Designing and executing highly targeted advertising campaigns to maximize reach and ROI.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-people-working-laptop_53876-20853.jpg",
          imageAlt: "Digital marketing dashboard showing campaign performance",
        },
      ]}
      title="Our Tailored Social Media Solutions"
      description="From content creation to advanced analytics, our comprehensive services cover every aspect of your social media journey. We deliver integrated strategies for maximum impact."
      tag="Services"
      buttons={[
        {
          text: "View All Services",
        },
      ]}
    />
  </div>

  <div id="clients" data-section="clients">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "InnovateTech Solutions",
        "Urban Eats Co.",
        "Zenith Fitness",
        "EcoBloom Organics",
        "PixelPulse Studios",
        "Global Connect Telecom",
        "BrightFuture Education",
        "Quantum Analytics",
        "Fusion Fashion House",
      ]}
      title="Trusted by Leading Brands"
      description="Our commitment to excellence has earned the trust of diverse clients, from startups to established enterprises. See how we've helped them grow."
      tag="Clients"
    />
  </div>

  <div id="results" data-section="results">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "metric-1",
          value: "350%+",
          title: "Average Audience Growth",
          description: "Consistent and organic growth across all major social media platforms.",
          imageSrc: "http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893454.jpg",
          imageAlt: "Upward trending graph representing audience growth",
        },
        {
          id: "metric-2",
          value: "200%+",
          title: "Return on Ad Spend (ROAS)",
          description: "Optimized paid campaigns delivering exceptional returns on investment.",
          imageSrc: "http://img.b2bpic.net/free-photo/analysis-data-information-insight-plan-process-concept_53876-121051.jpg",
          imageAlt: "Stack of coins next to an increasing bar graph",
        },
        {
          id: "metric-3",
          value: "1.5M+",
          title: "Monthly Engagements",
          description: "Fostering active communities and meaningful interactions for your brand.",
          imageSrc: "http://img.b2bpic.net/free-photo/network-people-digital-world_9975-23272.jpg",
          imageAlt: "Social media icons showing likes, comments, and shares",
        },
      ]}
      title="Driving Tangible Results"
      description="Our data-driven approach translates into measurable success for our clients. See the impact of strategic social media management."
      tag="Our Impact"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          handle: "@InnovateTech",
          testimonial: "SocialSphere transformed our online presence. Their strategic approach led to incredible growth and engagement!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-man-holding-his-face-medium-shot_23-2148401444.jpg",
          imageAlt: "Portrait of Sarah Johnson",
        },
        {
          id: "2",
          name: "Michael Chen",
          handle: "@UrbanEats",
          testimonial: "The team at SocialSphere truly understands our brand. Our customer interactions have never been better, leading to real conversions.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-employee_1098-16109.jpg",
          imageAlt: "Portrait of Michael Chen",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "@ZenithFitness",
          testimonial: "Their creative content is unmatched! We've seen a massive boost in brand awareness and new sign-ups. Highly recommend.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-business-woman_158595-4748.jpg",
          imageAlt: "Portrait of Emily Rodriguez",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "@EcoBloom",
          testimonial: "SocialSphere's data-driven campaigns delivered an amazing ROI. They're an invaluable partner for our digital marketing.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-people-with-tablet_23-2149068607.jpg",
          imageAlt: "Portrait of David Kim",
        },
        {
          id: "5",
          name: "Jessica Lee",
          handle: "@PixelPulse",
          testimonial: "Professional, innovative, and results-oriented. SocialSphere helped us connect with our audience on a deeper level.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/female-product-photographer-studio_23-2148970225.jpg",
          imageAlt: "Portrait of Jessica Lee",
        },
      ]}
      showRating={true}
      title="What Our Clients Say"
      description="Hear directly from businesses who have experienced remarkable growth and engagement through our social media expertise."
      tag="Client Success"
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      members={[
        {
          id: "1",
          name: "Alexandra Reed",
          role: "Chief Social Strategist",
          description: "With a decade in digital marketing, Alex leads our strategy development, ensuring innovative and effective campaigns.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-tablet_23-2149442310.jpg",
          imageAlt: "Portrait of Alexandra Reed",
        },
        {
          id: "2",
          name: "Benjamin Carter",
          role: "Head of Content & Creative",
          description: "Ben brings artistic vision and a knack for trending content, crafting captivating stories that resonate with audiences.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-painter-studio-using-watercolor-his-art_23-2150213623.jpg",
          imageAlt: "Portrait of Benjamin Carter",
        },
        {
          id: "3",
          name: "Chloe Davies",
          role: "Community Engagement Lead",
          description: "Chloe builds thriving online communities, fostering genuine connections and managing brand interactions with expertise.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-people-using-reels_23-2150038634.jpg",
          imageAlt: "Portrait of Chloe Davies",
        },
      ]}
      title="Meet Our Social Strategists"
      description="Our team comprises passionate experts in digital marketing, content creation, and community management, dedicated to your brand's success."
      tag="Our Team"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "What platforms do you specialize in?",
          content: "We specialize in a broad range of platforms including Instagram, Facebook, TikTok, LinkedIn, Twitter (X), and Pinterest, tailoring strategies to best suit your audience and goals.",
        },
        {
          id: "q2",
          title: "How do you measure success?",
          content: "We use a combination of audience growth, engagement rates, website traffic, lead generation, and direct sales conversions to measure campaign success, providing transparent reports.",
        },
        {
          id: "q3",
          title: "Can you integrate with our existing marketing efforts?",
          content: "Absolutely. Our strategies are designed to be fully integrated with your broader marketing and business objectives, ensuring a cohesive brand message across all channels.",
        },
        {
          id: "q4",
          title: "What's the typical timeline for seeing results?",
          content: "While results vary based on goals and industry, clients typically begin to see significant engagement and growth within 3-6 months of consistent, optimized strategy implementation.",
        },
      ]}
      sideTitle="Your Questions, Answered"
      sideDescription="Browse our frequently asked questions to learn more about our process, pricing, and what makes SocialSphere unique."
      faqsAnimation="slide-up"
      textPosition="left"
      showCard={true}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Connect"
      title="Let's Grow Your Audience Together"
      description="Ready to elevate your social media presence? Reach out to us for a personalized consultation and discover how we can transform your brand's digital story."
      imageSrc="http://img.b2bpic.net/free-photo/black-male-team-leader-business-meeting-office_1268-21425.jpg"
      imageAlt="Team collaborating on a social media marketing plan"
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Your email address"
      buttonText="Send Inquiry"
      termsText="By sending an inquiry, you agree to our Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/isolated-soap-oil-bubbles-watery-background_23-2148290138.jpg"
      imageAlt="Abstract social media network background"
      logoText="SocialSphere Agency"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Team",
              href: "#team",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Strategy",
              href: "#services",
            },
            {
              label: "Content",
              href: "#services",
            },
            {
              label: "Campaigns",
              href: "#services",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Support",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 SocialSphere Agency. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
