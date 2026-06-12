import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_placeholder', {
  apiVersion: '2026-05-27.dahlia',
})

export const PLANS = {
  free: {
    name: 'Free',
    price: 0,
    uploads: 3,
    features: ['3 CSV uploads/month', 'Basic charts', 'Revenue & Views trends'],
  },
  pro: {
    name: 'Pro',
    price: 29,
    priceId: process.env.STRIPE_PRO_PRICE_ID || 'price_pro',
    uploads: 50,
    features: ['50 CSV uploads/month', 'All charts', 'AI executive summaries', 'PDF reports', 'Country breakdown'],
  },
  agency: {
    name: 'Agency',
    price: 99,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || 'price_agency',
    uploads: -1,
    features: ['Unlimited uploads', 'All Pro features', 'Priority support', 'White-label PDF', 'API access'],
  },
}
