import Link from 'next/link'

const MAIN_SITE = process.env.NEXT_PUBLIC_MAIN_SITE_URL || 'https://lookreal.beauty'

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800 bg-slate-950/50">
      <div className="container mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <img src="/assets/logo.png" alt="LookReal" className="w-10 h-10 rounded-xl" />
              <div className="flex items-center gap-2">
                <span className="text-xl font-display font-bold">LookReal</span>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">Blog</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              Tips, insights, and stories about local services, beauty, wellness, and entrepreneurship.
              Stay updated with the latest from the LookReal community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">All Articles</Link></li>
              <li><a href={MAIN_SITE} className="hover:text-primary transition-colors">Main Website</a></li>
              <li><a href={`${MAIN_SITE}/contact`} className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-300">Popular Topics</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><Link href="/blog?category=Beauty" className="hover:text-primary transition-colors">Beauty</Link></li>
              <li><Link href="/blog?category=Wellness" className="hover:text-primary transition-colors">Wellness</Link></li>
              <li><Link href="/blog?category=Business" className="hover:text-primary transition-colors">Business Tips</Link></li>
              <li><Link href="/blog?category=Lifestyle" className="hover:text-primary transition-colors">Lifestyle</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} LookReal. All rights reserved.</p>
          <div className="flex gap-6">
            <a href={`${MAIN_SITE}/privacy`} className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href={`${MAIN_SITE}/terms`} className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
