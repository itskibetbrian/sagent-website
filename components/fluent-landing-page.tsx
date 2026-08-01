'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Button,
  makeStyles,
  mergeClasses,
  tokens,
} from '@fluentui/react-components'
import {
  ArrowUpload20Regular as DownloadIcon,
  CheckmarkCircle20Regular as CheckIcon,
  Add20Regular as PlusIcon,
  Subtract20Regular as MinusIcon,
} from '@fluentui/react-icons'
import { Header } from './header'

const useStyles = makeStyles({
  container: {
    width: '100%',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  heroSection: {
    width: '100%',
    minHeight: '600px',
    paddingTop: '120px',
    paddingBottom: tokens.spacingVerticalXXL,
    paddingLeft: tokens.spacingHorizontalL,
    paddingRight: tokens.spacingHorizontalL,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  heroTitle: {
    fontSize: '3.5rem',
    fontWeight: 700,
    lineHeight: '1.1',
    marginBottom: tokens.spacingVerticalL,
    color: tokens.colorNeutralForeground1,
    maxWidth: '900px',
    fontFamily: 'var(--font-plus-jakarta)',
    '@media (max-width: 768px)': {
      fontSize: '2rem',
    },
  },
  heroDescription: {
    fontSize: tokens.fontSizeBase400,
    color: tokens.colorNeutralForeground2,
    maxWidth: '600px',
    marginBottom: tokens.spacingVerticalXL,
    lineHeight: '1.6',
  },
  ctaButtons: {
    display: 'flex',
    gap: tokens.spacingHorizontalM,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  sectionBlock: {
    width: '100%',
    paddingTop: tokens.spacingVerticalXXL,
    paddingBottom: tokens.spacingVerticalXXL,
    paddingLeft: tokens.spacingHorizontalL,
    paddingRight: tokens.spacingHorizontalL,
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  sectionInner: {
    maxWidth: '1200px',
    marginLeft: 'auto',
    marginRight: 'auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: 700,
    marginBottom: tokens.spacingVerticalL,
    color: tokens.colorNeutralForeground1,
    fontFamily: 'var(--font-plus-jakarta)',
    textAlign: 'center',
    '@media (max-width: 768px)': {
      fontSize: '1.75rem',
    },
  },
  sectionDescription: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground2,
    textAlign: 'center',
    maxWidth: '600px',
    marginBottom: tokens.spacingVerticalL,
    lineHeight: '1.6',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: tokens.spacingHorizontalL,
    width: '100%',
    marginTop: tokens.spacingVerticalL,
  },
  featureCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
    padding: tokens.spacingHorizontalL,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-4px)',
      boxShadow: tokens.shadow8,
    },
  },
  featureIcon: {
    fontSize: '2.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: tokens.fontSizeBase500,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    fontFamily: 'var(--font-plus-jakarta)',
  },
  featureText: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground2,
  },
  testimonialGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: tokens.spacingHorizontalL,
    width: '100%',
    marginTop: tokens.spacingVerticalL,
  },
  testimonialCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
    padding: tokens.spacingHorizontalL,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    transition: 'all 0.2s ease',
    ':hover': {
      boxShadow: tokens.shadow8,
    },
  },
  testimonialQuote: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground1,
    fontStyle: 'italic',
    lineHeight: '1.6',
  },
  testimonialAuthor: {
    fontSize: tokens.fontSizeBase200,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    fontFamily: 'var(--font-plus-jakarta)',
  },
  testimonialRole: {
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorNeutralForeground2,
  },
  premiumGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: tokens.spacingHorizontalL,
    width: '100%',
    marginTop: tokens.spacingVerticalL,
  },
  premiumCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
    padding: tokens.spacingHorizontalL,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    border: `2px solid ${tokens.colorNeutralStroke1}`,
    position: 'relative',
    transition: 'all 0.3s ease',
    ':hover': {
      transform: 'translateY(-8px)',
      borderColor: tokens.colorBrandForeground1,
      boxShadow: tokens.shadow16,
    },
  },
  premiumCardFeatured: {
    borderColor: tokens.colorBrandForeground1,
  },
  premiumBadge: {
    position: 'absolute',
    top: '-12px',
    right: '16px',
    backgroundColor: tokens.colorBrandForeground1,
    color: '#fff',
    padding: '4px 12px',
    borderRadius: tokens.borderRadiusMedium,
    fontSize: tokens.fontSizeBase100,
    fontWeight: tokens.fontWeightSemibold,
  },
  premiumTitle: {
    fontSize: tokens.fontSizeBase500,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    fontFamily: 'var(--font-plus-jakarta)',
  },
  premiumPrice: {
    fontSize: '2rem',
    fontWeight: 700,
    color: tokens.colorBrandForeground1,
    fontFamily: 'var(--font-plus-jakarta)',
  },
  premiumFeatures: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
  },
  premiumFeature: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: tokens.spacingHorizontalM,
  },
  premiumCheckmark: {
    color: tokens.colorBrandForeground1,
    flexShrink: 0,
  },
  faqContainer: {
    width: '100%',
    maxWidth: '700px',
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalM,
    marginTop: tokens.spacingVerticalL,
  },
  faqItem: {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    overflow: 'hidden',
    transition: 'all 0.2s ease',
  },
  faqHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: tokens.spacingHorizontalL,
    cursor: 'pointer',
    userSelect: 'none',
    backgroundColor: tokens.colorNeutralBackground2,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  faqQuestion: {
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    fontFamily: 'var(--font-plus-jakarta)',
  },
  faqIcon: {
    display: 'flex',
    alignItems: 'center',
    color: tokens.colorBrandForeground1,
  },
  faqAnswer: {
    padding: tokens.spacingHorizontalL,
    paddingTop: 0,
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground2,
    lineHeight: '1.6',
    borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  founderSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalL,
    padding: tokens.spacingHorizontalL,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(236, 72, 153, 0.04) 100%)',
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    width: '100%',
    maxWidth: '800px',
  },
  founderHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacingHorizontalM,
  },
  founderAvatar: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    backgroundColor: tokens.colorBrandForeground1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '1.5rem',
    fontWeight: tokens.fontWeightBold,
  },
  founderName: {
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    fontFamily: 'var(--font-plus-jakarta)',
  },
  founderTitle: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground2,
  },
  founderQuote: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground1,
    lineHeight: '1.7',
    fontStyle: 'italic',
  },
  footer: {
    width: '100%',
    padding: tokens.spacingHorizontalL,
    borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
    backgroundColor: tokens.colorNeutralBackground2,
    textAlign: 'center',
  },
  footerText: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground2,
  },
  imageSection: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: tokens.spacingVerticalL,
  },
  responsiveImage: {
    width: '100%',
    height: 'auto',
    borderRadius: tokens.borderRadiusMedium,
    objectFit: 'contain',
  },
  integrationGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: tokens.spacingHorizontalL,
    width: '100%',
    marginTop: tokens.spacingVerticalL,
    alignItems: 'center',
    justifyItems: 'center',
  },
  integrationItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: tokens.spacingHorizontalM,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    transition: 'all 0.2s ease',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      transform: 'translateY(-2px)',
    },
  },
  integrationText: {
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorNeutralForeground2,
    marginTop: tokens.spacingVerticalXS,
    textAlign: 'center',
  },
})

const features = [
  {
    icon: '💾',
    title: 'Save',
    description: 'Store your favorite messages securely in the cloud',
  },
  {
    icon: '📋',
    title: 'Organize',
    description: 'Categorize and tag messages for easy retrieval',
  },
  {
    icon: '📤',
    title: 'Send',
    description: 'Share instantly across all your favorite platforms',
  },
]

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Sales Manager',
    quote: 'Sagent cut my messaging time in half. Game changer.',
  },
  {
    name: 'Marcus Johnson',
    role: 'Recruiter',
    quote: 'Never losing track of great candidate messages again.',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Support Lead',
    quote: 'Our team response time improved by 40% with Sagent.',
  },
  {
    name: 'David Park',
    role: 'Sales Director',
    quote: 'Increased my sales velocity significantly this quarter.',
  },
]

const premiumPlans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for getting started',
    features: [
      'Up to 50 messages',
      'Basic organizing',
      'Email support',
      '1 device sync',
    ],
  },
  {
    name: 'Professional',
    price: '$9.99',
    period: '/month',
    description: 'For power users',
    featured: true,
    features: [
      'Unlimited messages',
      'Advanced analytics',
      'Priority support',
      'Unlimited device sync',
      'Team collaboration',
      'Custom categories',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large teams',
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Custom integrations',
      'Advanced security',
      'SSO & SAML',
      'Usage analytics',
    ],
  },
]

const faqs = [
  {
    question: 'How does Sagent keep my messages secure?',
    answer: 'All messages are encrypted end-to-end and stored securely on our servers with enterprise-grade security protocols. We comply with all major data protection standards including GDPR and SOC 2.',
  },
  {
    question: 'Which platforms does Sagent support?',
    answer: 'Sagent works with WhatsApp, Slack, Email, SMS, LinkedIn, and more. New integrations are added regularly based on user feedback.',
  },
  {
    question: 'Can I use Sagent on multiple devices?',
    answer: 'Yes! Your messages sync seamlessly across all your devices in real-time. Start on your phone and continue on desktop.',
  },
  {
    question: 'What about privacy?',
    answer: 'We take privacy seriously. Your data is never shared with third parties and you have full control over your information. You can delete your account anytime.',
  },
]

export default function FluentLandingPage() {
  const styles = useStyles()
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index)
  }

  return (
    <div className={styles.container}>
      <Header />

      <main style={{ flex: 1, width: '100%' }}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <h1 className={styles.heroTitle}>Send any message in under 10 seconds</h1>
          <p className={styles.heroDescription}>
            Save your best messages once. Share them anywhere instantly. Built for sellers, recruiters, and support agents.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="https://play.google.com/store/apps/details?id=com.sagent.app">
              <Button appearance="primary" size="large" icon={<DownloadIcon />}>
                Get on Google Play
              </Button>
            </Link>
            <Button appearance="secondary" size="large" disabled>
              Get on App Store
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <h2 className={styles.sectionTitle}>Save. Organize. Send.</h2>
              <div className={styles.featureGrid}>
                {features.map((feature) => (
                  <div key={feature.title} className={styles.featureCard}>
                    <div className={styles.featureIcon}>{feature.icon}</div>
                    <h3 className={styles.featureTitle}>{feature.title}</h3>
                    <p className={styles.featureText}>{feature.description}</p>
                  </div>
                ))}
              </div>
              <div className={styles.imageSection}>
                <Image
                  src="/features-illustration.png"
                  alt="Save, Organize, Send features illustration"
                  width={600}
                  height={300}
                  className={styles.responsiveImage}
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <h2 className={styles.sectionTitle}>Works with the apps you already use</h2>
              <p className={styles.sectionDescription}>
                Share your saved messages to Slack, WhatsApp, Email, and more with a single tap.
              </p>
              <div className={styles.imageSection}>
                <Image
                  src="/integrations.png"
                  alt="Integration platforms: Slack, WhatsApp, Email, Telegram, LinkedIn, Instagram, SMS, Messenger"
                  width={800}
                  height={300}
                  className={styles.responsiveImage}
                  priority={false}
                />
              </div>
            </div>
          </div>
        </section>

        {/* App Mockup Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <h2 className={styles.sectionTitle}>How it works</h2>
              <p className={styles.sectionDescription}>
                Built for absolute clarity and focused work. Save your messages in smart folders to find and reuse them instantly.
              </p>
              <div className={styles.imageSection}>
                <Image
                  src="/app-mockup.png"
                  alt="Sagent app interface mockup showing message organizing and sending features"
                  width={500}
                  height={600}
                  className={styles.responsiveImage}
                  priority={false}
                  style={{ maxWidth: '500px' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <h2 className={styles.sectionTitle}>10x your productivity</h2>
              <p className={styles.sectionDescription}>
                Save hours every week by sending more messages faster with templates and smart organization.
              </p>
              <div className={styles.imageSection}>
                <Image
                  src="/revenue-chart.png"
                  alt="Revenue growth chart showing $317,731 invoiced revenue from Aug 2023 to Aug 2024"
                  width={700}
                  height={350}
                  className={styles.responsiveImage}
                  priority={false}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: tokens.spacingHorizontalL, marginTop: tokens.spacingVerticalL, width: '100%' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: tokens.colorBrandForeground1, marginBottom: tokens.spacingVerticalS }}>50K+</div>
                  <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground2 }}>Messages sent daily</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: tokens.colorBrandForeground1, marginBottom: tokens.spacingVerticalS }}>4.8★</div>
                  <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground2 }}>App Store Rating</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: tokens.colorBrandForeground1, marginBottom: tokens.spacingVerticalS }}>100%</div>
                  <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground2 }}>Offline Secure</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: tokens.colorBrandForeground1, marginBottom: tokens.spacingVerticalS }}>{'<'}10s</div>
                  <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground2 }}>Average send time</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <h2 className={styles.sectionTitle}>Loved by professionals</h2>
              <div className={styles.testimonialGrid}>
                {testimonials.map((testimonial, idx) => (
                  <div key={idx} className={styles.testimonialCard}>
                    <p className={styles.testimonialQuote}>
                      &quot;{testimonial.quote}&quot;
                    </p>
                    <div>
                      <div className={styles.testimonialAuthor}>
                        {testimonial.name}
                      </div>
                      <div className={styles.testimonialRole}>
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <h2 className={styles.sectionTitle}>Simple, transparent pricing</h2>
              <p className={styles.sectionDescription}>
                Choose the perfect plan for your needs. Always flexible to scale.
              </p>
              <div className={styles.premiumGrid}>
                {premiumPlans.map((plan, idx) => (
                  <div
                    key={idx}
                    className={mergeClasses(
                      styles.premiumCard,
                      plan.featured && styles.premiumCardFeatured
                    )}
                  >
                    {plan.featured && <div className={styles.premiumBadge}>Popular</div>}
                    <h3 className={styles.premiumTitle}>{plan.name}</h3>
                    <div>
                      <div className={styles.premiumPrice}>
                        {plan.price}
                        {plan.period && <span style={{ fontSize: '1rem', fontWeight: 400 }}>{plan.period}</span>}
                      </div>
                      <p className={styles.featureText}>{plan.description}</p>
                    </div>
                    <div className={styles.premiumFeatures}>
                      {plan.features.map((feature, fIdx) => (
                        <div key={fIdx} className={styles.premiumFeature}>
                          <div className={styles.premiumCheckmark}>
                            <CheckIcon />
                          </div>
                          <span className={styles.featureText}>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      appearance={plan.featured ? 'primary' : 'secondary'}
                      style={{ marginTop: tokens.spacingVerticalL, width: '100%' }}
                    >
                      Get Started
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Founder Note Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <h2 className={styles.sectionTitle}>A note from our founder</h2>
              <div className={styles.founderSection}>
                <div className={styles.founderHeader}>
                  <div className={styles.founderAvatar}>B</div>
                  <div>
                    <div className={styles.founderName}>Brian Kibeti</div>
                    <div className={styles.founderTitle}>Founder & CEO, Sagent</div>
                  </div>
                </div>
                <p className={styles.founderQuote}>
                  I built Sagent because I was tired of spending hours every day typing the same messages. After selling over $2M in deals, I realized 70% of my time was copy-pasting messages. That's when I knew there had to be a better way. Today, Sagent helps thousands of professionals save time and close more deals. We're just getting started.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
              <div className={styles.faqContainer}>
                {faqs.map((faq, idx) => (
                  <div key={idx} className={styles.faqItem}>
                    <div
                      className={styles.faqHeader}
                      onClick={() => toggleFaq(idx)}
                    >
                      <h3 className={styles.faqQuestion}>{faq.question}</h3>
                      <div className={styles.faqIcon}>
                        {openFaqIndex === idx ? (
                          <MinusIcon />
                        ) : (
                          <PlusIcon />
                        )}
                      </div>
                    </div>
                    {openFaqIndex === idx && (
                      <div className={styles.faqAnswer}>{faq.answer}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <h2 className={styles.sectionTitle}>Ready to send faster?</h2>
            <p className={styles.sectionDescription}>
              Download Sagent today and start saving time on every message.
            </p>
            <div
              style={{
                display: 'flex',
                gap: tokens.spacingHorizontalM,
                flexWrap: 'wrap',
                justifyContent: 'center',
                marginTop: tokens.spacingVerticalL,
              }}
            >
              <Link href="https://play.google.com/store/apps/details?id=com.sagent.app">
                <Button appearance="primary" icon={<DownloadIcon />}>
                  Get on Google Play
                </Button>
              </Link>
              <Button appearance="secondary" disabled>
                Get on App Store
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <div style={{ maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto' }}>
            <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground2 }}>
              © 2024 Sagent. All rights reserved.
            </div>
            <div
              style={{
                display: 'flex',
                gap: tokens.spacingHorizontalL,
                justifyContent: 'center',
                marginTop: tokens.spacingVerticalM,
                flexWrap: 'wrap',
              }}
            >
              <Link href="#" style={{ textDecoration: 'none' }}>
                <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorBrandForeground1, cursor: 'pointer' }}>
                  Privacy
                </div>
              </Link>
              <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground2 }}>•</div>
              <Link href="#" style={{ textDecoration: 'none' }}>
                <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorBrandForeground1, cursor: 'pointer' }}>
                  Terms
                </div>
              </Link>
              <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorNeutralForeground2 }}>•</div>
              <Link href="#" style={{ textDecoration: 'none' }}>
                <div style={{ fontSize: tokens.fontSizeBase200, color: tokens.colorBrandForeground1, cursor: 'pointer' }}>
                  Contact
                </div>
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
