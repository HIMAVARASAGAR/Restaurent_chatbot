import { Globe, AtSign, Share2, Play } from 'lucide-react';

const socials = [
  { icon: Globe,  label: 'Instagram', href: '#' },
  { icon: AtSign, label: 'X / Twitter', href: '#' },
  { icon: Share2, label: 'Facebook', href: '#' },
  { icon: Play,   label: 'TikTok', href: '#' },
];

const footerLinks = [
  { heading: 'Visit', links: ['Locations', 'Hours & Parking', 'Accessibility', 'Catering'] },
  { heading: 'Menu',  links: ['Breakfast', 'Bakery', 'Sandwiches', 'Drinks', 'Specials'] },
  { heading: 'Company', links: ['Our Story', 'Careers', 'Press', 'Sustainability', 'Gift Cards'] },
];

export default function Footer() {
  return (
    <footer className="bg-warm-950 text-warm-200">
      {/* Top signup strip */}
      <div className="border-b border-warm-800">
        <div className="section-pad max-w-screen-xl mx-auto py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-display font-bold text-white text-xl mb-1">Get the freshest updates.</h4>
            <p className="font-body text-warm-400 text-sm">Weekly specials, new locations, and behind-the-scenes drops.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 md:w-64 bg-warm-800 border border-warm-700 text-white placeholder:text-warm-500 font-body text-sm px-4 py-3 rounded-full outline-none focus:border-brand-500 transition-colors"
            />
            <button className="bg-brand-500 hover:bg-brand-400 text-white font-body font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 shrink-0 cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="section-pad max-w-screen-xl mx-auto py-14">
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_1fr_1fr] gap-12">
          {/* Brand */}
          <div className="md:pr-12">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">J</span>
              </div>
              <span className="font-display font-bold text-white text-xl">Jon Doe</span>
            </div>
            <p className="font-body text-warm-400 text-sm leading-relaxed max-w-[200px] mb-6">
              Real food. Good vibes. Your everyday place since 2008.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-warm-800 hover:bg-brand-500 rounded-full flex items-center justify-center text-warm-400 hover:text-white transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map(({ heading, links }) => (
            <div key={heading}>
              <h5 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
                {heading}
              </h5>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="font-body text-warm-400 hover:text-white text-sm transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-warm-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-body text-warm-600">
          <p>© {new Date().getFullYear()} Jon Doe Bakery & Kitchen. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Allergen Info'].map((l) => (
              <a key={l} href="#" className="hover:text-warm-300 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
