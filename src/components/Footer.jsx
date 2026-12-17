import { Link } from "react-router-dom";
import { ShieldCheck, Phone, Mail, MapPin, Award, ExternalLink } from "lucide-react";
import logoImg from "../assets/logo 2.png";
import { AGENCY_CONTACT } from "../utils/analytics";
import { useConsultancy } from "../hooks/useConsultancy";

const Footer = () => {
  const { setCookieModalOpen } = useConsultancy();

  return (
    <footer className="bg-[#05153D] text-white/90 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Agency Credentials & Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl shadow-md">
                <img src={logoImg} alt="Bidesh Bari Consultancy" className="h-11 w-auto" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-white tracking-tight">Bidesh Bari</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5B45B]">
                  Consultancy
                </p>
              </div>
            </Link>

            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Bidesh Bari Consultancy Ltd. is a government-licensed international education advisory
              and ethical overseas recruitment agency bridging South Asian talent with global
              universities and accredited employers.
            </p>

            {/* Accreditation & License Badges */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E5B45B]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{AGENCY_CONTACT.licenseNumber}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["MARA Partner", "ICEF Certified", "British Council Trained", "CGFNS Advisory", "BAIRA #0842"].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 text-[10px] font-semibold text-white/85"
                    >
                      <Award className="w-3 h-3 text-[#E5B45B]" />
                      {badge}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Vertical Column A: Study Abroad */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#34D399]">
              Study Abroad Vertical
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/study-abroad/destinations/uk" className="hover:text-white transition-colors">Study in United Kingdom</Link></li>
              <li><Link to="/study-abroad/destinations/canada" className="hover:text-white transition-colors">Study in Canada (PGWP)</Link></li>
              <li><Link to="/study-abroad/destinations/australia" className="hover:text-white transition-colors">Study in Australia</Link></li>
              <li><Link to="/study-abroad/destinations/germany" className="hover:text-white transition-colors">Tuition-Free Germany</Link></li>
              <li><Link to="/study-abroad/destinations/usa" className="hover:text-white transition-colors">Study in United States (STEM)</Link></li>
              <li><Link to="/study-abroad/courses?degree=Postgraduate" className="hover:text-[#E5B45B] transition-colors">Postgraduate & Master&apos;s Finder</Link></li>
              <li><Link to="/study-abroad/scholarships" className="hover:text-[#E5B45B] transition-colors">Scholarships & Financial Aid</Link></li>
              <li><Link to="/study-abroad/assessment" className="font-semibold text-[#34D399] hover:underline">Free Student Assessment →</Link></li>
            </ul>
          </div>

          {/* Vertical Column B: Work Abroad */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
              Work Abroad Vertical
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/work-abroad/circulars" className="font-semibold text-[#E5B45B] hover:underline">Live Job Circulars Carousel</Link></li>
              <li><Link to="/work-abroad/visas/uk" className="hover:text-white transition-colors">UK Skilled & Health Worker Visa</Link></li>
              <li><Link to="/work-abroad/visas/eu" className="hover:text-white transition-colors">EU Blue Card (Germany / Poland)</Link></li>
              <li><Link to="/work-abroad/visas/canada" className="hover:text-white transition-colors">Canada LMIA & PNP Permits</Link></li>
              <li><Link to="/work-abroad/visas/middle-east" className="hover:text-white transition-colors">UAE & Saudi Employment Visas</Link></li>
              <li><Link to="/work-abroad/jobs?sector=Healthcare%2C+Nursing+%26+Caregiving" className="hover:text-[#E5B45B] transition-colors">Healthcare & Nursing Openings</Link></li>
              <li><Link to="/work-abroad/jobs?sector=Civil%2C+Electrical+%26+Mechanical+Construction+Trades" className="hover:text-[#E5B45B] transition-colors">MEP & Construction Trades</Link></li>
              <li><Link to="/work-abroad/sectors" className="hover:text-white transition-colors">All In-Demand Sectors</Link></li>
              <li><Link to="/work-abroad/assessment" className="font-semibold text-[#60A5FA] hover:underline">Skilled Worker CV Drop →</Link></li>
            </ul>
          </div>

          {/* Quick Contact & Shared Portal */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E5B45B]">
              Client Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/book-consultation" className="hover:text-white transition-colors">Book Consultation</Link></li>
              <li><Link to="/track-status" className="hover:text-white transition-colors">Track Visa Status</Link></li>
              <li><Link to="/success-stories" className="hover:text-white transition-colors">Visa Grant Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Visa Policy Alerts</Link></li>
              <li><Link to="/faqs" className="hover:text-white transition-colors">Split Study/Work FAQs</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About & Leadership</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">4 Office Branches</Link></li>
            </ul>

            <div className="pt-2 space-y-2 text-xs text-white/65">
              <a href={`tel:+${AGENCY_CONTACT.rawPhone}`} className="flex items-center gap-2 hover:text-[#E5B45B]">
                <Phone className="w-3.5 h-3.5 text-[#E5B45B]" />
                {AGENCY_CONTACT.phone}
              </a>
              <a href={`mailto:${AGENCY_CONTACT.email}`} className="flex items-center gap-2 hover:text-[#E5B45B]">
                <Mail className="w-3.5 h-3.5 text-[#E5B45B] shrink-0" />
                <span className="break-all">{AGENCY_CONTACT.email}</span>
              </a>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E5B45B] shrink-0 mt-0.5" />
                <span>Gulshan-2, Dhaka 1212</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Legal & Compliance Bottom Bar */}
      <div className="border-t border-white/10 bg-[#030E29]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Bidesh Bari Consultancy Ltd. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/legal#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal#terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <button
              type="button"
              onClick={() => setCookieModalOpen(true)}
              className="hover:text-white transition-colors"
            >
              Cookie Preferences
            </button>
            <Link to="/legal#antifraud" className="text-[#E5B45B] hover:underline font-medium">
              Anti-Fraud & Recruitment Disclaimer
            </Link>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              XML Sitemap
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
