/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface PoliciesProps {
  currentPath: string;
}

export default function Policies({ currentPath }: PoliciesProps) {
  const currentYear = new Date().getFullYear();
  const isPrivacy = currentPath === '/privacy-policy';

  return (
    <div id="policies-page" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-8">
      {isPrivacy ? (
        <div id="privacy-policy-content" className="space-y-6 text-slate-300">
          <h1 className="font-sans font-extrabold text-3xl md:text-4xl text-[#f4f1de] border-b border-slate-800 pb-4">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-500 font-mono">Last Updated: July 2026</p>
          
          <p className="text-sm leading-relaxed">
            M Sarmad (“we,” “our,” or “us”) operates the digital marketing and SEO consulting services based in Lahore, Pakistan. We are committed to protecting the privacy and security of any personal information or business details shared with us.
          </p>

          <h2 className="font-sans font-bold text-lg text-[#f4f1de] pt-2">1. Information We Collect</h2>
          <p className="text-sm leading-relaxed">
            When you interact with our website contact forms, we collect information including your Full Name, Phone Number, Business Name, Website URL, and any message or marketing goal details you share. Because our contact form redirects to WhatsApp, this data is prepared directly on your device.
          </p>

          <h2 className="font-sans font-bold text-lg text-[#f4f1de] pt-2">2. How We Use Your Information</h2>
          <p className="text-sm leading-relaxed">
            We use your business and contact details strictly to:
          </p>
          <ul className="list-disc pl-5 text-sm space-y-1.5">
            <li>Process and reply to your marketing consultations and pricing queries.</li>
            <li>Perform initial Local SEO and technical speed evaluations of your website.</li>
            <li>Structure custom campaign keyword Blueprints and ad setups.</li>
          </ul>

          <h2 className="font-sans font-bold text-lg text-[#f4f1de] pt-2">3. Data Security & Storage</h2>
          <p className="text-sm leading-relaxed">
            We strictly protect your commercial data. We do not sell, rent, or trade your contact info or search performance metrics with third-party brokers. All campaign details inside Google Search Console or Google Ads are protected by standard multi-factor authentication.
          </p>

          <h2 className="font-sans font-bold text-lg text-[#f4f1de] pt-2">4. Contact Information</h2>
          <p className="text-sm leading-relaxed">
            If you have any questions about this Privacy Policy, please call us directly at <strong>+92 300 9691432</strong> or visit us at House No. 588, Block J2, Phase 2, Johar Town, Lahore.
          </p>
        </div>
      ) : (
        <div id="terms-conditions-content" className="space-y-6 text-slate-300">
          <h1 className="font-sans font-extrabold text-3xl md:text-4xl text-[#f4f1de] border-b border-slate-800 pb-4">
            Terms and Conditions
          </h1>
          <p className="text-xs text-slate-500 font-mono">Last Updated: July 2026</p>

          <p className="text-sm leading-relaxed">
            Welcome to M Sarmad. By accessing or submitting enquiries through our website, you agree to comply with and be bound by the following terms and conditions of use.
          </p>

          <h2 className="font-sans font-bold text-lg text-[#f4f1de] pt-2">1. Services Scope</h2>
          <p className="text-sm leading-relaxed">
            M Sarmad provides independent digital consulting, SEO optimization, website design and development, lead generation setup, and campaign support. All services are subject to flat project pricing or custom contracts signed by both parties.
          </p>

          <h2 className="font-sans font-bold text-lg text-[#f4f1de] pt-2">2. No Guarantees on Search Rankings</h2>
          <p className="text-sm leading-relaxed">
            While we apply clean on-page and local SEO strategies to maximize your visibility in Lahore, you acknowledge that search engine algorithms are proprietary and update constantly. M Sarmad does not make guarantees of specific top-spot positions or instant lead counts.
          </p>

          <h2 className="font-sans font-bold text-lg text-[#f4f1de] pt-2">3. Direct Redirects</h2>
          <p className="text-sm leading-relaxed">
            Our online contact page does not store information on server databases, instead formatting inputs and redirecting to the WhatsApp platform. It is your responsibility to click "Send" inside WhatsApp to establish communications.
          </p>

          <h2 className="font-sans font-bold text-lg text-[#f4f1de] pt-2">4. Governing Law</h2>
          <p className="text-sm leading-relaxed">
            These terms and conditions are governed by and construed in accordance with the laws of Pakistan, and any disputes will be subject to the exclusive jurisdiction of the courts of Lahore.
          </p>
        </div>
      )}
      
      <p className="text-xs text-slate-500 pt-8 border-t border-slate-800 text-center">
        © {currentYear} M Sarmad, Johar Town, Lahore. All Rights Reserved.
      </p>
    </div>
  );
}
