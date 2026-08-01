'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Button,
  Title1,
  Title3,
  Subtitle2,
  Body1,
  Caption1,
  makeStyles,
  mergeClasses,
  tokens,
} from '@fluentui/react-components'
import {
  ArrowUpload20Regular as DownloadIcon,
  Play20Regular as PlayIcon,
  CheckmarkCircle20Regular as CheckIcon,
} from '@fluentui/react-icons'
import { Header } from './header'
import { Badge } from './fluent-badge'

const useStyles = makeStyles({
  container: {
    width: '100%',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  pageContent: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: tokens.spacingVerticalL,
  },
  heroSection: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '85vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: tokens.spacingVerticalXXL,
    paddingBottom: tokens.spacingVerticalL,
  },
  heroBackground: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#000000',
    zIndex: 0,
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(255,255,255,1))',
    zIndex: 1,
  },
  heroContent: {
    position: 'relative',
    zIndex: 10,
    maxWidth: '768px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacingVerticalL,
    paddingLeft: tokens.spacingHorizontalM,
    paddingRight: tokens.spacingHorizontalM,
    marginBottom: tokens.spacingVerticalXL,
  },
  heroTitle: {
    fontSize: tokens.fontSizeHero1,
    fontWeight: tokens.fontWeightBold,
    color: 'white',
    textAlign: 'center',
    lineHeight: '1.1',
    textShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
  },
  downloadSection: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: tokens.spacingVerticalM,
    paddingTop: tokens.spacingVerticalL,
    paddingBottom: tokens.spacingVerticalL,
    paddingLeft: tokens.spacingHorizontalM,
    paddingRight: tokens.spacingHorizontalM,
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(8px)',
  },
  downloadButtons: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: tokens.spacingHorizontalM,
    width: '100%',
    maxWidth: '500px',
  },
  downloadButton: {
    flex: '1 1 auto',
    minWidth: '200px',
  },
  downloadText: {
    textAlign: 'center',
    color: tokens.colorNeutralForeground3,
    fontSize: tokens.fontSizeBase200,
  },
  sectionBlock: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  sectionInner: {
    maxWidth: '800px',
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingLeft: tokens.spacingHorizontalM,
    paddingRight: tokens.spacingHorizontalM,
    paddingTop: tokens.spacingVerticalL,
    paddingBottom: tokens.spacingVerticalL,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: tokens.spacingVerticalM,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: tokens.fontSizeHero2,
    fontWeight: tokens.fontWeightBold,
    color: tokens.colorNeutralForeground1,
  },
  sectionDescription: {
    fontSize: tokens.fontSizeBase300,
    color: tokens.colorNeutralForeground2,
    lineHeight: '1.6',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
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
    transition: 'all 0.2s ease',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      boxShadow: tokens.shadow8,
    },
  },
  featureIcon: {
    fontSize: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: tokens.colorBrandForeground1,
  },
  featureTitle: {
    fontSize: tokens.fontSizeBase500,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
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
      backgroundColor: tokens.colorNeutralBackground1Hover,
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
  },
  testimonialRole: {
    fontSize: tokens.fontSizeBase100,
    color: tokens.colorNeutralForeground2,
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
    gap: tokens.spacingVerticalM,
    padding: tokens.spacingHorizontalL,
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  faqQuestion: {
    fontSize: tokens.fontSizeBase400,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    cursor: 'pointer',
  },
  faqAnswer: {
    fontSize: tokens.fontSizeBase200,
    color: tokens.colorNeutralForeground2,
    lineHeight: '1.6',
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
  ctaButton: {
    marginTop: tokens.spacingVerticalL,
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
]

const faqs = [
  {
    question: 'How does Sagent keep my messages secure?',
    answer: 'All messages are encrypted end-to-end and stored securely on our servers with enterprise-grade security protocols.',
  },
  {
    question: 'Which platforms does Sagent support?',
    answer: 'Sagent works with WhatsApp, Slack, Email, SMS, and more. New integrations are added regularly.',
  },
  {
    question: 'Can I use Sagent on multiple devices?',
    answer: 'Yes! Your messages sync seamlessly across all your devices in real-time.',
  },
  {
    question: 'What about privacy?',
    answer: 'We take privacy seriously. Your data is never shared with third parties and you have full control.',
  },
]

export default function FluentLandingPage() {
  const styles = useStyles()
  const [activeVideo] = useState(0)

  const videos = [
    'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  ]

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.pageContent}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroBackground}>
            {videos.map((src, idx) => (
              <video
                key={src}
                src={src}
                autoPlay={idx === activeVideo}
                muted
                loop={videos.length === 1}
                playsInline
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: idx === activeVideo ? 1 : 0,
                  transition: 'opacity 1s ease',
                  pointerEvents: 'none',
                }}
              />
            ))}
          </div>
          <div className={styles.heroOverlay} />

          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Send any message in under 10 seconds.
            </h1>
          </div>
        </section>

        {/* Download Section */}
        <div className={styles.downloadSection}>
          <div className={styles.downloadButtons}>
            <Link
              href="https://play.google.com/store/apps/details?id=com.sagent.app"
              className={styles.downloadButton}
            >
              <Button
                appearance="primary"
                icon={<DownloadIcon />}
                style={{ width: '100%' }}
              >
                Get it on Google Play
              </Button>
            </Link>
            <Button
              appearance="secondary"
              icon={<DownloadIcon />}
              style={{ width: '100%' }}
              disabled
            >
              Download on App Store
            </Button>
          </div>
          <Caption1 className={styles.downloadText}>
            Available on Android and iOS
          </Caption1>
        </div>

        {/* Integrations Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <Badge
              icon={
                <svg
                  width="12"
                  height="10"
                  viewBox="0 0 12 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="1"
                    y="3"
                    width="4"
                    height="6"
                    stroke="currentColor"
                    strokeWidth="1"
                    fill="none"
                  />
                  <rect
                    x="7"
                    y="1"
                    width="4"
                    height="8"
                    stroke="currentColor"
                    strokeWidth="1"
                    fill="none"
                  />
                  <rect x="2" y="4" width="1" height="1" fill="currentColor" />
                  <rect x="3.5" y="4" width="1" height="1" fill="currentColor" />
                  <rect x="2" y="5.5" width="1" height="1" fill="currentColor" />
                  <rect x="3.5" y="5.5" width="1" height="1" fill="currentColor" />
                  <rect x="8" y="2" width="1" height="1" fill="currentColor" />
                  <rect x="9.5" y="2" width="1" height="1" fill="currentColor" />
                  <rect x="8" y="3.5" width="1" height="1" fill="currentColor" />
                  <rect
                    x="9.5"
                    y="3.5"
                    width="1"
                    height="1"
                    fill="currentColor"
                  />
                  <rect x="8" y="5" width="1" height="1" fill="currentColor" />
                  <rect x="9.5" y="5" width="1" height="1" fill="currentColor" />
                </svg>
              }
              text="Integrations"
            />
            <Title3 className={styles.sectionTitle}>
              Works with the apps you already use.
            </Title3>
            <Body1 className={styles.sectionDescription}>
              Share your saved messages to Slack, WhatsApp, Email, and more
              with a single tap.
            </Body1>
          </div>
        </section>

        {/* Features Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <Title3 className={styles.sectionTitle}>
                Save. Organize. Send.
              </Title3>
              <div className={styles.featureGrid}>
                {features.map((feature) => (
                  <div key={feature.title} className={styles.featureCard}>
                    <div className={styles.featureIcon}>{feature.icon}</div>
                    <div className={styles.featureTitle}>{feature.title}</div>
                    <div className={styles.featureText}>
                      {feature.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <Title3 className={styles.sectionTitle}>
                Loved by sales professionals
              </Title3>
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

        {/* FAQ Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <div style={{ width: '100%' }}>
              <Title3 className={styles.sectionTitle}>
                Frequently Asked Questions
              </Title3>
              <div className={styles.faqContainer}>
                {faqs.map((faq, idx) => (
                  <div key={idx} className={styles.faqItem}>
                    <div className={styles.faqQuestion}>
                      {faq.question}
                    </div>
                    <div className={styles.faqAnswer}>
                      {faq.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionInner}>
            <Title3 className={styles.sectionTitle}>
              Ready to send faster?
            </Title3>
            <Body1 className={styles.sectionDescription}>
              Download Sagent today and start saving time on every message.
            </Body1>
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
                <Button appearance="primary">Get on Google Play</Button>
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
            <Caption1 className={styles.footerText}>
              © 2024 Sagent. All rights reserved.
            </Caption1>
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
                <Caption1 style={{ color: tokens.colorBrandForeground1, cursor: 'pointer' }}>
                  Privacy
                </Caption1>
              </Link>
              <Caption1 style={{ color: tokens.colorNeutralForeground2 }}>•</Caption1>
              <Link href="#" style={{ textDecoration: 'none' }}>
                <Caption1 style={{ color: tokens.colorBrandForeground1, cursor: 'pointer' }}>
                  Terms
                </Caption1>
              </Link>
              <Caption1 style={{ color: tokens.colorNeutralForeground2 }}>•</Caption1>
              <Link href="#" style={{ textDecoration: 'none' }}>
                <Caption1 style={{ color: tokens.colorBrandForeground1, cursor: 'pointer' }}>
                  Contact
                </Caption1>
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
