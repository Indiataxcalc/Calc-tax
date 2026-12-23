/**
 * DEMO SEO CONFIGURATION FOR EVERY PAGE ON calctax.in
 * ---------------------------------------------------
 * Har page ka alag URL route aur demo SEO metadata (Title, Description, Keywords,
 * Canonical URL, OpenGraph, Twitter, aur Schema.org type) yahan centrally define hai.
 * Jab aap final SEO details denge, bas is ek file me update karna hoga.
 */

export const SITE_URL = 'https://calctax.in';
export const SITE_NAME = 'calctax.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/logo-512.png`;

export type PageSchemaType =
  | 'WebApplication'
  | 'WebPage'
  | 'Article'
  | 'AboutPage'
  | 'ContactPage';

export interface PageSeoConfig {
  path: string;
  breadcrumbLabel: string;
  title: string;
  description: string;
  keywords: string;
  robots?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  schemaType: PageSchemaType;
}

export const PAGE_SEO_MAP: Record<string, PageSeoConfig> = {
  '/': {
    path: '/',
    breadcrumbLabel: 'Home',
    title: 'Salary TDS Calculator India 2027: Monthly TDS for FY 2026-27 | calctax.in',
    description:
      'Demo SEO: Calculate Indian TDS on Salary (192), FD Interest (194A), Rent (194I/194IB), HRA Exemption (10(13A)), and EPF Interest (8.25%) for FY 2026-27 on calctax.in.',
    keywords:
      'calctax.in, tax calculator india, tds calculator fy 2026-27, tax reduction calculator, hra exemption calculator, epf calculator',
    ogType: 'website',
    schemaType: 'WebApplication',
  },
  '/tds-calculator': {
    path: '/tds-calculator',
    breadcrumbLabel: 'TDS Calculator on Salary FY 2026-27',
    title: 'TDS Calculator on Salary FY 2026-27: New Regime Monthly TDS',
    description:
      'Calculate monthly TDS on salary under the new tax regime for FY 2026-27. Slabs, rebate, Section 392, examples, Excel formula and 7 FAQs.',
    keywords:
      'tds calculator on salary fy 2026-27, salary tds calculator, monthly tds calculator new tax regime, section 392 tds, tds calculator excel formula, form 130',
    ogType: 'website',
    ogImage: `${SITE_URL}/assets/tds-new-regime-2027.webp`,
    schemaType: 'WebApplication',
  },
  '/tds-on-salary-calculator': {
    path: '/tds-on-salary-calculator',
    breadcrumbLabel: 'TDS on Salary Calculator',
    title: 'TDS on Salary Calculator (Section 192) – New vs Old Regime FY 2026-27 | calctax.in',
    description:
      'Demo SEO: Estimate monthly salary TDS under Section 192 for FY 2026-27. Compare New Tax Regime (₹12L Section 87A rebate) vs Old Tax Regime with 80C & HRA deductions.',
    keywords:
      'tds on salary calculator, section 192 calculator, monthly salary tds india, new vs old tax regime fy 2026-27',
    ogType: 'website',
    schemaType: 'WebApplication',
  },
  '/tds-on-rent-calculator': {
    path: '/tds-on-rent-calculator',
    breadcrumbLabel: 'Rent Tax Calculator India 2027',
    title: 'Rent Tax Calculator India 2027: TDS, Rental Income & HRA',
    description:
      'Calculate TDS on rent (2% / 10%), tax on rental income, and HRA exemption for FY 2026-27 (AY 2027-28). Updated for Income-tax Act, 2025 with worked example & FAQs.',
    keywords:
      'rent tax calculator india 2027, tds on rent calculator fy 2026-27, rental income tax india, hra exemption calculator, income tax act 2025 rent tds',
    ogType: 'website',
    ogImage: `${SITE_URL}/assets/rent-tax-calculator-2027.webp`,
    schemaType: 'WebApplication',
  },
  '/tds-on-fd-calculator': {
    path: '/tds-on-fd-calculator',
    breadcrumbLabel: 'TDS on FD Interest 2027',
    title: 'TDS on FD Interest 2027: Limit, Rate, Calculator & Refund',
    description:
      'Know TDS on FD interest limit for FY 2026-27: ₹50,000 (₹1 lakh seniors). 10% rate, 10 & 20 lakh FD examples, post office rules, Form 121, refund.',
    keywords:
      'tds on fd interest 2027, tds on fd interest limit fy 2026-27, section 393 fd tds, form 121 fd, post office fd tds, senior citizen fd tds limit, tds on 10 lakh fd, tds on 20 lakh fd',
    ogType: 'website',
    schemaType: 'WebApplication',
  },
  '/hra-exemption-calculator': {
    path: '/hra-exemption-calculator',
    breadcrumbLabel: 'HRA Exemption Calculator Online',
    title: 'HRA Exemption Calculator Online (FY 2026-27) – Income Tax Old Regime | calctax.in',
    description:
      'Easy income tax HRA exemption calculator online for the old tax regime. Enter Basic Salary, DA %, HRA %, and Rent Paid to compute your exact tax-free HRA.',
    keywords:
      'hra exemption calculator, hra exemption calculator online, hra exemption calculator income tax, hra exemption calculator old tax regime, income tax hra exemption calculator',
    ogType: 'website',
    schemaType: 'WebApplication',
  },
  '/epf-interest-calculator': {
    path: '/epf-interest-calculator',
    breadcrumbLabel: 'EPF Interest Calculator',
    title: 'EPF Interest Calculator 2026-27: PF Maturity & Monthly Calc',
    description:
      'Free EPF interest calculator: check PF balance, one-year interest and maturity with increment. 8.25% rate, Excel method, 7Q and 14B explained.',
    keywords:
      'epf interest calculator, pf calculator 8.25%, epf maturity calculator, monthly pf calculator, epf interest calculator excel, epf 7q 14b penalty',
    ogType: 'website',
    schemaType: 'WebApplication',
  },
  '/pf-withdrawal-guide': {
    path: '/pf-withdrawal-guide',
    breadcrumbLabel: 'PF Withdrawal Guide',
    title: 'EPF Withdrawal Online: Complete Rules, Procedure & Tax Guide (2026) | calctax.in',
    description:
      'Demo SEO: Step-by-step EPF withdrawal procedure online via UAN portal. Check Form 19/31 rules, claim status tracking, TDS limits, and 5-year taxability rules.',
    keywords:
      'epf withdrawal online, pf withdrawal rules 2026, form 19 form 31, epf withdrawal taxability, section 192a tds',
    ogType: 'article',
    ogImage: `${SITE_URL}/assets/epf-withdrawal-feature.jpg`,
    schemaType: 'Article',
  },
  '/form-15g-pf-withdrawal': {
    path: '/form-15g-pf-withdrawal',
    breadcrumbLabel: 'Form 15G / Form 121 Guide',
    title: 'How to Fill Form 15G for PF Withdrawal (Now Form 121): Complete Guide for PF & FD TDS | calctax.in',
    description:
      'Step-by-step guide to filling Form 15G for PF withdrawal (now Form 121 under Section 393(6) of the Income-tax Act, 2025) and FD interest in SBI, YONO, and other banks.',
    keywords:
      'form 15g pf withdrawal, form 121 income tax act 2025, form 15g new name form 121, sbi form 15g online, yono sbi form 121, section 393(6) declaration',
    ogType: 'article',
    ogImage: `${SITE_URL}/assets/form-15g-pf-withdrawal-feature.jpg`,
    schemaType: 'Article',
  },
  '/tds-rates-2026-27': {
    path: '/tds-rates-2026-27',
    breadcrumbLabel: 'TDS Rates Chart FY 2026-27',
    title: 'TDS Rates Chart FY 2026-27 (AY 2027-28) – All Sections & Limits | calctax.in',
    description:
      'Demo SEO: Complete FY 2026-27 Indian TDS rates chart covering Sections 192, 192A, 194A, 194C, 194I, 194IB, and 194J with PAN and without PAN deduction rates.',
    keywords:
      'tds rates chart fy 2026-27, ay 2027-28 tds threshold, section 194j 194c tds rate, income tax tds table',
    ogType: 'article',
    schemaType: 'Article',
  },
  '/tds-vs-tcs': {
    path: '/tds-vs-tcs',
    breadcrumbLabel: 'TDS vs TCS Guide',
    title: 'TDS vs TCS Difference Explained with Indian Examples (FY 2026-27) | calctax.in',
    description:
      'Demo SEO: Understand the key differences between TDS (Tax Deducted at Source) and TCS (Tax Collected at Source) in India, due dates, Form 26AS credit, and examples.',
    keywords:
      'tds vs tcs difference, tax deducted vs collected at source india, form 26as tds tcs credit',
    ogType: 'article',
    schemaType: 'Article',
  },
  '/guides': {
    path: '/guides',
    breadcrumbLabel: 'PF & Tax Guides',
    title: 'PF & Tax Guides – EPF Withdrawal Online & Tax Rules (FY 2026-27) | calctax.in',
    description:
      'Demo SEO: Read verified guides on EPF withdrawal online, TDS reduction strategies, HRA exemption rules, and Form 15G/15H filing on calctax.in.',
    keywords:
      'indian tax guides, pf withdrawal guide, tax reduction tips india, tds guides fy 2026-27',
    ogType: 'article',
    ogImage: `${SITE_URL}/assets/epf-withdrawal-feature.jpg`,
    schemaType: 'WebPage',
  },
  '/8cpc': {
    path: '/8cpc',
    breadcrumbLabel: '8 CPC Latest News',
    title: '8 CPC Latest News & 8th Pay Commission Tools | calctax.in',
    description:
      '8 CPC Latest News hub on calctax.in featuring the 8th Pay Commission Salary Calculator 2027 and future 8CPC updates for central government and defence employees.',
    keywords:
      '8 cpc latest news, 8th pay commission news, 8cpc hub, 8th pay commission calculator india',
    ogType: 'website',
    schemaType: 'WebPage',
  },
  '/8cpc-calculator': {
    path: '/8cpc-calculator',
    breadcrumbLabel: '8CPC Calculator',
    title: '8th Pay Commission Salary Calculator 2027 (8CPC Calculator) | calctax.in',
    description:
      'Calculate expected 8th Pay Commission salary using 7th CPC Pay Level (1–18), filtered Basic Pay, Defence MSP, HRA (X/Y/Z/0%), auto-filled TA, pension scheme, and fitment factor.',
    keywords:
      '8th pay commission salary calculator 2027, 8cpc calculator, 7th cpc pay matrix fitment factor calculator, defence msp 8cpc calculator',
    ogType: 'website',
    schemaType: 'WebApplication',
  },
  '/about-us': {
    path: '/about-us',
    breadcrumbLabel: 'About Us',
    title: 'About Us – calctax.in | Indian Tax, TDS, HRA & EPF Calculators',
    description:
      'Demo SEO: Learn about calctax.in, founded by Sumit Roy to provide accurate, free FY 2026-27 Indian TDS, HRA Exemption, and EPF calculation tools.',
    keywords: 'about calctax.in, sumit roy tax calculator, indian personal finance tools',
    ogType: 'website',
    schemaType: 'AboutPage',
  },
  '/contact-us': {
    path: '/contact-us',
    breadcrumbLabel: 'Contact Us',
    title: 'Contact Us – calctax.in | Feedback, Corrections & Inquiries',
    description:
      'Demo SEO: Contact the calctax.in team for tax calculator feedback, FY 2026-27 rule updates, partnerships, or support inquiries.',
    keywords: 'contact calctax.in, tax calculator support, calctax feedback',
    ogType: 'website',
    schemaType: 'ContactPage',
  },
  '/disclaimer': {
    path: '/disclaimer',
    breadcrumbLabel: 'Disclaimer',
    title: 'Disclaimer – calctax.in | Financial & Tax Estimation Notice',
    description:
      'Demo SEO: Read the financial estimation disclaimer, FY 2026-27 verification notice, and advertising disclosure for calctax.in.',
    keywords: 'calctax.in disclaimer, tax calculator financial notice',
    ogType: 'website',
    schemaType: 'WebPage',
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    breadcrumbLabel: 'Privacy Policy',
    title: 'Privacy Policy – calctax.in | Client-Side Privacy & Cookies',
    description:
      'Demo SEO: Privacy Policy for calctax.in explaining browser-only tax calculations, cookies, analytics, and user privacy rights.',
    keywords: 'calctax.in privacy policy, cookie policy, client side calculator privacy',
    ogType: 'website',
    schemaType: 'WebPage',
  },
  '/terms-and-conditions': {
    path: '/terms-and-conditions',
    breadcrumbLabel: 'Terms & Conditions',
    title: 'Terms & Conditions – calctax.in',
    description:
      'Demo SEO: Terms and Conditions governing your use of calctax.in tax calculators, educational guides, and downloadable summaries.',
    keywords: 'calctax.in terms and conditions, website terms of use',
    ogType: 'website',
    schemaType: 'WebPage',
  },
};

export function getPageSeo(path: string): PageSeoConfig {
  return PAGE_SEO_MAP[path] || PAGE_SEO_MAP['/'];
}

export function isValidRoute(path: string): boolean {
  return Boolean(PAGE_SEO_MAP[path]);
}
