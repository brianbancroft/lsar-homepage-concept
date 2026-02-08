import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-900 dark:bg-zinc-950 text-zinc-300 dark:text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Contact Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <p>P.O. Box 1808</p>
              <p>Ladysmith, BC V9G 1B4</p>
              <p className="pt-2">
                <a
                  href="tel:+12507341897"
                  className="hover:text-white transition-colors"
                >
                  (250) 734-1897
                </a>
              </p>
              <p>
                <a
                  href="mailto:lsar@ladysmithsearchandrescue.com"
                  className="hover:text-white transition-colors break-all"
                >
                  lsar@ladysmithsearchandrescue.com
                </a>
              </p>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/join" className="hover:text-white transition-colors">
                  Join
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-white transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <a
                  href="https://bcsara.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  BCSARA
                </a>
              </li>
            </ul>
          </div>

          {/* Legal / Misc Column */}
          <div>
            <h3 className="text-white font-semibold mb-4">Important</h3>
            <div className="space-y-2 text-sm">
              <p>Rescue is free in British Columbia.</p>
              <p>LSAR does not solicit donations by telephone.</p>
              <p className="pt-4 text-zinc-400">&copy; {currentYear} Ladysmith SAR</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
