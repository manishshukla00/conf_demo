import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/committee-member", label: "Committee" },
  { to: "/callforpapers", label: "Call For Papers" },
  { to: "/author-guidelines", label: "Submission" },
  { to: "/speakers", label: "Speakers" },
  { to: "/registration", label: "Registration" },
  { to: "/contact", label: "Contact" },
];

const socials = [
  { href: "https://facebook.com", Icon: FaFacebookF, label: "Facebook" },
  { href: "https://twitter.com", Icon: FaTwitter, label: "Twitter" },
  { href: "https://linkedin.com", Icon: FaLinkedinIn, label: "LinkedIn" },
  { href: "https://instagram.com", Icon: FaInstagram, label: "Instagram" },
];

const lastUpdated = (() => {
  const d = new Date(document.lastModified);
  return isNaN(d)
    ? ""
    : d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
})();

const Footer = () => (
  <footer className="w-full bg-gradient-to-br from-blue-900 via-black to-gray-900 text-white">

    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About */}
        <div>
          <h3 className="text-lg font-bold mb-4">About ConCISE</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            ConCISE 2027 is an international conference that brings together researchers, academicians,
            and industry professionals to discuss the latest advancements in intelligent computing,
            communication, and technology.
          </p>
          <div className="flex gap-3 mt-5">
            {socials.map(({ href, Icon, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-white/20 text-gray-400 hover:bg-white hover:text-blue-900 transition-colors"
              >
                <Icon className="text-sm" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {quickLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="text-gray-400 hover:text-blue-400">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex gap-3">
              <FaEnvelope className="mt-1 shrink-0 text-blue-400" />
              <a href="mailto:sanjeev.kumar@uniteduniversity.edu.in" className="hover:text-white break-all">
                sanjeev.kumar@uniteduniversity.edu.in
              </a>
            </li>
            <li className="flex gap-3">
              <FaPhoneAlt className="mt-1 shrink-0 text-blue-400" />
              <a href="tel:+919161292060" className="hover:text-white">+91 91612 92060</a>
            </li>
            <li className="flex gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-blue-400" />
              <span>
                <span className="block font-semibold text-white">Venue</span>
                Department of CSE, United University, Prayagraj, Uttar Pradesh (INDIA)
              </span>
            </li>
          </ul>
        </div>

        {/* Map */}
        <div>
          <h3 className="text-lg font-bold mb-4">Location</h3>
          <div className="rounded-lg overflow-hidden border border-white/15">
            <iframe
              title="United University, Prayagraj"
              src="https://www.google.com/maps?q=United+University+Prayagraj&output=embed"
              className="w-full h-44"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-gray-700">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <p>&copy; ConCISE-2027 | Developed by United University Prayagraj. All Rights Reserved.</p>
        {lastUpdated && <p>Last updated: {lastUpdated}</p>}
      </div>
    </div>
  </footer>
);

export default Footer;
