'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Button,
  Tile,
  Grid,
  Column,
  AccordionItem,
  Accordion,
} from '@carbon/react'
import {
  Download,
  ChevronRight,
  Checkmark,
  ArrowRight,
} from '@carbon/icons-react'
import { Header } from './header'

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

export default function CarbonLandingPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index)
  }

  return (
    <div className="w-full">
      <Header />

      <main className="w-full">
        {/* Hero Section */}
        <section className="w-full bg-white pt-20 pb-16 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-bold font-plus-jakarta text-gray-900 mb-6 leading-tight">
                Send any message in under 10 seconds
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8 font-onest">
                Save your best messages once. Share them anywhere instantly. Built for sellers, recruiters, and support agents.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link href="https://play.google.com/store/apps/details?id=com.sagent.app">
                  <Button kind="primary" size="lg" renderIcon={Download}>
                    Get on Google Play
                  </Button>
                </Link>
                <Button kind="secondary" size="lg" disabled>
                  Get on App Store
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full bg-gray-50 py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 font-plus-jakarta text-gray-900">
              Save. Organize. Send.
            </h2>
            <p className="text-center text-gray-600 mb-12 font-onest">
              Three simple steps to transform how you communicate
            </p>

            <Grid>
              {features.map((feature, idx) => (
                <Column key={idx} lg={4} md={6} sm={4} className="mb-6">
                  <Tile className="p-8 h-full hover:shadow-lg transition-shadow">
                    <div className="text-5xl mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-bold mb-3 font-plus-jakarta text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 font-onest">{feature.description}</p>
                  </Tile>
                </Column>
              ))}
            </Grid>

            <div className="mt-12 flex justify-center">
              <Image
                src="/features-illustration.png"
                alt="Save, Organize, Send features illustration"
                width={600}
                height={300}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="w-full bg-white py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 font-plus-jakarta text-gray-900">
              Works with the apps you already use
            </h2>
            <p className="text-center text-gray-600 mb-12 font-onest">
              Share your saved messages to Slack, WhatsApp, Email, and more with a single tap.
            </p>
            <div className="flex justify-center">
              <Image
                src="/integrations.png"
                alt="Integration platforms"
                width={800}
                height={300}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </section>

        {/* App Mockup Section */}
        <section className="w-full bg-gray-50 py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 font-plus-jakarta text-gray-900">
              How it works
            </h2>
            <p className="text-center text-gray-600 mb-12 font-onest">
              Built for absolute clarity and focused work. Save your messages in smart folders to find and reuse them instantly.
            </p>
            <div className="flex justify-center">
              <Image
                src="/app-mockup.png"
                alt="Sagent app interface mockup"
                width={500}
                height={600}
                className="rounded-lg shadow-md"
                style={{ maxWidth: '500px' }}
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full bg-white py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 font-plus-jakarta text-gray-900">
              10x your productivity
            </h2>
            <p className="text-center text-gray-600 mb-12 font-onest">
              Save hours every week by sending more messages faster.
            </p>

            <div className="mb-12 flex justify-center">
              <Image
                src="/revenue-chart.png"
                alt="Revenue growth chart"
                width={700}
                height={350}
                className="rounded-lg shadow-md"
              />
            </div>

            <Grid>
              {[
                { value: '50K+', label: 'Messages sent daily' },
                { value: '4.8★', label: 'App Store Rating' },
                { value: '100%', label: 'Offline Secure' },
                { value: '<10s', label: 'Average send time' },
              ].map((stat, idx) => (
                <Column key={idx} lg={3} md={6} sm={4} className="text-center mb-6">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {stat.value}
                  </div>
                  <p className="text-gray-600 font-onest">{stat.label}</p>
                </Column>
              ))}
            </Grid>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full bg-gray-50 py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 font-plus-jakarta text-gray-900">
              Loved by professionals
            </h2>
            <p className="text-center text-gray-600 mb-12 font-onest">
              See what our users are saying about Sagent
            </p>

            <Grid>
              {testimonials.map((testimonial, idx) => (
                <Column key={idx} lg={3} md={6} sm={4} className="mb-6">
                  <Tile className="p-8 h-full flex flex-col justify-between">
                    <p className="text-gray-700 italic mb-6 font-onest">
                      "{testimonial.quote}"
                    </p>
                    <div>
                      <p className="font-bold text-gray-900 font-plus-jakarta">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600 font-onest">
                        {testimonial.role}
                      </p>
                    </div>
                  </Tile>
                </Column>
              ))}
            </Grid>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="w-full bg-white py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4 font-plus-jakarta text-gray-900">
              Simple, transparent pricing
            </h2>
            <p className="text-center text-gray-600 mb-12 font-onest">
              Choose the perfect plan for your needs. Always flexible to scale.
            </p>

            <Grid>
              {premiumPlans.map((plan, idx) => (
                <Column key={idx} lg={4} md={6} sm={4} className="mb-6">
                  <Tile className={`p-8 h-full flex flex-col ${plan.featured ? 'border-2 border-blue-600' : ''}`}>
                    {plan.featured && (
                      <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded mb-4 inline-block">
                        Popular
                      </div>
                    )}
                    <h3 className="text-2xl font-bold mb-2 font-plus-jakarta text-gray-900">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 font-onest">
                      {plan.description}
                    </p>
                    <div className="mb-6">
                      <span className="text-3xl font-bold text-gray-900">
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-gray-600 text-sm font-onest">
                          {plan.period}
                        </span>
                      )}
                    </div>

                    <ul className="mb-8 flex-grow space-y-3">
                      {plan.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-3 text-gray-700 font-onest"
                        >
                          <Checkmark size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button kind={plan.featured ? 'primary' : 'secondary'} className="w-full">
                      Get Started
                    </Button>
                  </Tile>
                </Column>
              ))}
            </Grid>
          </div>
        </section>

        {/* Founder Note Section */}
        <section className="w-full bg-gray-50 py-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 font-plus-jakarta text-gray-900">
              A note from our founder
            </h2>
            <Tile className="p-12 bg-gradient-to-br from-blue-50 to-purple-50 border-l-4 border-blue-600">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                  B
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-900 font-plus-jakarta">
                    Brian Kibeti
                  </p>
                  <p className="text-sm text-gray-600 font-onest">Founder & CEO, Sagent</p>
                </div>
              </div>
              <p className="text-lg text-gray-700 italic font-onest leading-relaxed">
                I built Sagent because I was tired of spending hours every day typing the same messages. After selling over $2M in deals, I realized 70% of my time was copy-pasting messages. That&apos;s when I knew there had to be a better way. Today, Sagent helps thousands of professionals save time and close more deals. We&apos;re just getting started.
              </p>
            </Tile>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="w-full bg-white py-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 font-plus-jakarta text-gray-900">
              Frequently Asked Questions
            </h2>

            <Accordion>
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  title={faq.question}
                  open={openFaqIndex === idx}
                  onHeadingClick={() => toggleFaq(idx)}
                >
                  <p className="text-gray-700 font-onest">{faq.answer}</p>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="w-full bg-gray-900 text-white py-20 px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 font-plus-jakarta">
              Ready to send faster?
            </h2>
            <p className="text-lg text-gray-300 mb-8 font-onest">
              Download Sagent today and start saving time on every message.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="https://play.google.com/store/apps/details?id=com.sagent.app">
                <Button kind="primary" size="lg" renderIcon={Download}>
                  Get on Google Play
                </Button>
              </Link>
              <Button kind="secondary" size="lg" disabled>
                Get on App Store
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full bg-gray-950 text-gray-300 py-12 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm font-onest mb-4 md:mb-0">
                © 2024 Sagent. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm font-onest">
                <Link href="#" className="hover:text-white transition-colors">
                  Privacy
                </Link>
                <Link href="#" className="hover:text-white transition-colors">
                  Terms
                </Link>
                <Link href="#" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
