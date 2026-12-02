import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-14 px-5 sm:px-8 text-sm text-zinc-600">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-200">
        <div className="md:col-span-5 space-y-4">
          <Link to="/" className="inline-flex items-center">
            <img
              src="/brand/eigen-estate-full.png"
              alt="Eigen Estate"
              className="h-7 w-auto object-contain"
            />
          </Link>
          <p className="text-[15px] text-zinc-600 leading-relaxed max-w-[36ch]">
            Helping real estate teams answer buyers faster, book property visits, and never miss a closing date.
          </p>
          <div className="text-sm text-zinc-600">
            <a
              href="mailto:badalkumar@eigenestate.com"
              className="hover:text-[#111827] transition-colors underline underline-offset-4"
            >
              badalkumar@eigenestate.com
            </a>
          </div>
        </div>

        <div className="md:col-span-2 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Product
          </div>
          <ul className="space-y-2.5 text-[15px]">
            <li>
              <a href="/#how-it-works" className="hover:text-[#111827] transition-colors">
                How it works
              </a>
            </li>
            <li>
              <a href="/#showcase" className="hover:text-[#111827] transition-colors">
                Platform
              </a>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-[#111827] transition-colors">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-[#111827] transition-colors">
                Sign in
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Resources
          </div>
          <ul className="space-y-2.5 text-[15px]">
            <li>
              <Link to="/contracts-library" className="hover:text-[#111827] transition-colors">
                Contract &amp; Date Rules
              </Link>
            </li>
            <li>
              <Link to="/security" className="hover:text-[#111827] transition-colors">
                Security &amp; Privacy
              </Link>
            </li>
            <li>
              <Link to="/docs" className="hover:text-[#111827] transition-colors">
                Help &amp; Guides
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Legal
          </div>
          <ul className="space-y-2.5 text-[15px]">
            <li>
              <Link to="/privacy" className="hover:text-[#111827] transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-[#111827] transition-colors">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <span>Eigen Estate by Prop-Via &copy; {new Date().getFullYear()}</span>
        <span>eigenestate.com</span>
      </div>
    </footer>
  );
}
