const API_URL = process.env.API_URL || 'http://localhost:5500/api/v1'

const blogPosts = [
  {
    title: 'The Ultimate Guide to Finding Trusted Local Beauty Vendors',
    content: `<p>Finding a reliable beauty vendor can be a daunting task. Whether you're looking for a hairstylist, makeup artist, or nail technician, the right professional can make all the difference in how you look and feel.</p>

<h2>Why Trust Matters</h2>
<p>When it comes to beauty services, trust is everything. You're putting your appearance — and sometimes your health — in someone else's hands. That's why it's crucial to do your research before booking any service.</p>

<h2>How to Vet Your Vendors</h2>
<ul>
<li><strong>Check reviews and ratings:</strong> Look for vendors with consistent positive feedback. Pay attention to how they respond to negative reviews — it shows professionalism.</li>
<li><strong>View their portfolio:</strong> A good beauty vendor should have a gallery of their past work. This gives you a clear picture of their style and skill level.</li>
<li><strong>Verify credentials:</strong> Don't be afraid to ask about certifications, training, and years of experience.</li>
<li><strong>Start with a consultation:</strong> A quick chat or consultation can tell you a lot about a vendor's communication style and expertise.</li>
</ul>

<h2>Red Flags to Watch For</h2>
<p>Be cautious of vendors who refuse to show their work, have no reviews, or pressure you into booking immediately. A trustworthy professional will always be transparent and patient.</p>

<blockquote>A great beauty experience starts with a great vendor. Take the time to find someone who truly understands your needs.</blockquote>

<h2>How LookReal Helps</h2>
<p>With LookReal, finding trusted vendors is easier than ever. Our platform verifies vendors, displays real customer reviews, and lets you browse portfolios before booking. Plus, our escrow payment system ensures your money is protected until the service is completed to your satisfaction.</p>

<p>Ready to discover amazing beauty vendors near you? Download LookReal today and experience the difference.</p>`,
    excerpt: 'Learn how to find and vet trusted local beauty vendors. From checking reviews to verifying credentials, here is your complete guide to booking with confidence.',
    category: 'Beauty',
    tags: ['beauty', 'vendors', 'tips', 'trust'],
    keywords: ['beauty vendors', 'find stylists', 'trusted services', 'booking tips'],
    metaTitle: 'How to Find Trusted Local Beauty Vendors | LookReal Blog',
    metaDescription: 'Your complete guide to finding and vetting trusted local beauty vendors. Learn what to look for and what red flags to avoid.',
    isFeatured: true,
  },
  {
    title: '5 Self-Care Routines Every Busy Professional Needs',
    content: `<p>In the hustle of daily work life, self-care often takes a backseat. But investing in yourself isn't a luxury — it's a necessity. Here are five self-care routines that fit even the busiest schedules.</p>

<h2>1. Morning Skincare Ritual (10 Minutes)</h2>
<p>Start your day with a simple but effective skincare routine. Cleanse, moisturize, and apply sunscreen. These three steps protect your skin from daily damage and keep you looking fresh throughout the day.</p>

<h2>2. Weekly Hair Treatment (30 Minutes)</h2>
<p>Set aside time once a week for a deep conditioning treatment. Whether you do it yourself at home or book a professional service, your hair will thank you. Healthy hair boosts confidence and completes any look.</p>

<h2>3. Monthly Spa Day (2-3 Hours)</h2>
<p>Book a monthly massage, facial, or body treatment. This isn't indulgence — it's maintenance. Regular spa visits reduce stress, improve circulation, and keep your skin glowing.</p>

<h2>4. Digital Detox Evening (1 Hour)</h2>
<p>Put your phone away for at least one hour before bed. Read a book, meditate, or practice gentle stretching. This simple habit dramatically improves sleep quality and mental clarity.</p>

<h2>5. Quarterly Style Refresh</h2>
<p>Every three months, evaluate your wardrobe, try a new hairstyle, or update your grooming routine. Small changes keep you feeling fresh and confident without requiring a major overhaul.</p>

<blockquote>Self-care isn't selfish. It's the foundation that everything else in your life is built upon.</blockquote>

<h2>Make It Easy with LookReal</h2>
<p>LookReal makes booking self-care services effortless. Browse local spas, stylists, and wellness professionals, compare prices, and book — all in one app. Your self-care routine is just a tap away.</p>`,
    excerpt: 'Discover five essential self-care routines that fit into even the busiest schedule. From morning skincare to quarterly style refreshes, invest in yourself.',
    category: 'Wellness',
    tags: ['self-care', 'wellness', 'routine', 'lifestyle'],
    keywords: ['self-care routine', 'busy professionals', 'wellness tips', 'beauty routine'],
    metaTitle: '5 Self-Care Routines for Busy Professionals | LookReal Blog',
    metaDescription: 'Essential self-care routines for busy professionals. Simple habits that keep you looking and feeling your best without taking over your schedule.',
    isFeatured: true,
  },
  {
    title: 'How to Start Your Beauty Business: A Complete Vendor Guide',
    content: `<p>Thinking about turning your beauty skills into a business? Whether you're a hairstylist, makeup artist, esthetician, or nail technician, the demand for skilled beauty professionals has never been higher.</p>

<h2>Step 1: Define Your Niche</h2>
<p>Don't try to do everything at once. Focus on what you do best. Are you exceptional at bridal makeup? Do you specialize in natural hair care? Owning a niche helps you stand out in a crowded market.</p>

<h2>Step 2: Build Your Portfolio</h2>
<p>Your portfolio is your most powerful marketing tool. Take high-quality photos of every client (with permission). Before-and-after shots are especially compelling. Consistency in your portfolio shows potential clients what they can expect.</p>

<h2>Step 3: Set Your Pricing</h2>
<p>Research what others in your area charge for similar services. Factor in your experience, product costs, travel time, and the value you bring. Don't undercharge — it undervalues your skills and makes it hard to sustain your business.</p>

<h2>Step 4: Get Online</h2>
<p>In today's world, if you're not online, you're invisible. Create profiles on platforms where clients are already looking for services. Social media is great for showcasing your work, but a platform like LookReal gives you built-in tools for booking, payments, and reviews.</p>

<h2>Step 5: Deliver Exceptional Service</h2>
<p>Your reputation is everything. Arrive on time, communicate clearly, and always aim to exceed expectations. Happy clients become repeat clients and refer others to you.</p>

<h3>Common Mistakes to Avoid</h3>
<ul>
<li>Not tracking your income and expenses</li>
<li>Ignoring client feedback</li>
<li>Failing to invest in continued education</li>
<li>Not having a cancellation policy</li>
<li>Trying to compete on price alone</li>
</ul>

<h2>Join the LookReal Community</h2>
<p>LookReal is built for vendors like you. Sign up as a vendor to access thousands of potential clients, manage your bookings, receive secure payments, and grow your brand. Our platform handles the business side so you can focus on your craft.</p>`,
    excerpt: 'A step-by-step guide to starting your beauty business. From defining your niche to building your client base, everything you need to launch as a beauty vendor.',
    category: 'Business',
    tags: ['business', 'vendor', 'entrepreneurship', 'beauty-business'],
    keywords: ['start beauty business', 'beauty vendor guide', 'entrepreneurship', 'freelance beauty'],
    metaTitle: 'How to Start Your Beauty Business | LookReal Vendor Guide',
    metaDescription: 'Complete guide to starting your beauty business. Learn how to define your niche, set pricing, build a portfolio, and grow your client base.',
    isFeatured: false,
  },
  {
    title: 'Top 10 Hair Care Tips for the Harmattan Season',
    content: `<p>The Harmattan season brings dry, dusty air that can wreak havoc on your hair. Whether you have natural hair, relaxed hair, or protective styles, these tips will help keep your hair healthy and moisturized through the driest months.</p>

<h2>1. Deep Condition Weekly</h2>
<p>Increase your deep conditioning sessions during Harmattan. Use a rich, moisture-heavy conditioner and let it sit for at least 30 minutes under a heat cap for maximum penetration.</p>

<h2>2. Seal with Oils</h2>
<p>After moisturizing, always seal with a natural oil like coconut oil, olive oil, or shea butter. This creates a barrier that locks in moisture and protects against the dry air.</p>

<h2>3. Protect Your Ends</h2>
<p>Your ends are the oldest and most fragile part of your hair. Tuck them away with protective styles like braids, twists, or buns to minimize breakage.</p>

<h2>4. Reduce Heat Styling</h2>
<p>Your hair is already losing moisture to the dry air. Adding heat from flat irons and blow dryers makes things worse. Embrace air drying and heat-free styling methods during this season.</p>

<h2>5. Use a Satin Bonnet or Pillowcase</h2>
<p>Cotton pillowcases absorb moisture from your hair while you sleep. Switch to satin or silk to retain moisture and reduce friction that causes breakage.</p>

<h2>6. Stay Hydrated</h2>
<p>Hair health starts from within. Drink plenty of water to keep your body and hair hydrated from the inside out.</p>

<h2>7. Minimize Washing</h2>
<p>Over-washing strips your hair of natural oils. During Harmattan, reduce washing to once a week or every two weeks, and use a sulfate-free shampoo.</p>

<h2>8. Avoid Tight Hairstyles</h2>
<p>Tight braids and weaves put extra stress on already fragile hair. Opt for looser styles that don't pull on your edges and hairline.</p>

<h2>9. Cover Your Hair Outdoors</h2>
<p>When heading out, wear a scarf, hat, or head wrap to protect your hair from the dusty Harmattan wind. This simple step makes a huge difference.</p>

<h2>10. Book a Professional Treatment</h2>
<p>Sometimes your hair needs professional attention. Book a salon treatment on LookReal — from hot oil treatments to protein therapies, local vendors can help restore and protect your hair during Harmattan.</p>

<blockquote>Your hair tells your story. Take care of it, especially when the weather won't.</blockquote>`,
    excerpt: 'Keep your hair healthy and moisturized during the dry Harmattan season with these essential hair care tips. From deep conditioning to protective styling, we have got you covered.',
    category: 'Beauty',
    tags: ['hair-care', 'harmattan', 'natural-hair', 'tips'],
    keywords: ['harmattan hair care', 'dry season hair tips', 'natural hair moisture', 'hair protection'],
    metaTitle: 'Top 10 Hair Care Tips for Harmattan Season | LookReal Blog',
    metaDescription: 'Essential hair care tips to keep your hair healthy and moisturized during the dry Harmattan season. Expert advice for all hair types.',
    isFeatured: false,
  },
  {
    title: 'Why Escrow Payments Are Changing the Service Industry in Nigeria',
    content: `<p>If you've ever paid for a service upfront and received poor results with no recourse, you know the frustration. In Nigeria's growing service economy, trust between clients and vendors has always been a challenge. Escrow payments are changing that — and here's why it matters.</p>

<h2>What Is Escrow?</h2>
<p>Escrow is a financial arrangement where a third party holds payment until both the client and service provider fulfill their obligations. In simple terms: the client pays, but the vendor doesn't receive the money until the service is completed satisfactorily.</p>

<h2>The Problem It Solves</h2>
<p>In the traditional model, one party always takes on more risk:</p>
<ul>
<li><strong>If the client pays upfront:</strong> They risk receiving subpar service with no way to recover their money.</li>
<li><strong>If the vendor works first:</strong> They risk not getting paid after delivering quality service.</li>
</ul>
<p>Escrow eliminates this dilemma by protecting both sides equally.</p>

<h2>How It Works on LookReal</h2>
<ol>
<li><strong>Client books a service</strong> and makes payment through the app.</li>
<li><strong>Payment is held securely</strong> in escrow — the vendor can see it's there but can't access it yet.</li>
<li><strong>Vendor delivers the service</strong> knowing payment is guaranteed.</li>
<li><strong>Client confirms satisfaction</strong> and the payment is released to the vendor.</li>
<li><strong>If there's a dispute,</strong> our support team mediates and ensures a fair resolution.</li>
</ol>

<h2>Benefits for Clients</h2>
<ul>
<li>Pay with confidence knowing your money is protected</li>
<li>Receive quality service before funds are released</li>
<li>Fair dispute resolution if things go wrong</li>
</ul>

<h2>Benefits for Vendors</h2>
<ul>
<li>Guaranteed payment for completed work</li>
<li>No more chasing clients for payment</li>
<li>Build trust and attract more clients</li>
<li>Professional payment records for your business</li>
</ul>

<h2>The Bigger Picture</h2>
<p>Escrow payments are more than a feature — they're building a culture of accountability in Nigeria's service industry. When both parties know they're protected, transactions become smoother, relationships become stronger, and the entire ecosystem thrives.</p>

<blockquote>Trust isn't given — it's built. Escrow payments are the foundation of that trust in the modern service economy.</blockquote>

<p>Experience secure payments on LookReal. Whether you're booking a service or offering one, our escrow system ensures every transaction is fair, transparent, and protected.</p>`,
    excerpt: 'Learn how escrow payments are revolutionizing the service industry in Nigeria. Discover why this payment model protects both clients and vendors and builds lasting trust.',
    category: 'Lifestyle',
    tags: ['payments', 'escrow', 'fintech', 'nigeria', 'trust'],
    keywords: ['escrow payments Nigeria', 'secure service payments', 'vendor protection', 'client trust'],
    metaTitle: 'Why Escrow Payments Are Changing Services in Nigeria | LookReal',
    metaDescription: 'How escrow payments protect both clients and vendors in Nigeria service industry. Learn why this model is building trust and transforming transactions.',
    isFeatured: true,
  },
]

async function seed() {
  console.log('Logging in as admin...')

  // Login
  const loginRes = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'superadmin@lookreal.beauty',
      password: 'LookReal@2026',
    }),
  })

  const loginData = await loginRes.json()

  if (!loginData.success) {
    console.error('Login failed:', loginData.message)
    return
  }

  const token = loginData.data.accessToken
  console.log('Logged in successfully!\n')

  // Create posts
  for (let i = 0; i < blogPosts.length; i++) {
    const post = blogPosts[i]
    console.log(`Creating post ${i + 1}/5: "${post.title}"`)

    const formData = new FormData()
    formData.append('title', post.title)
    formData.append('content', post.content)
    formData.append('excerpt', post.excerpt)
    formData.append('category', post.category)
    formData.append('tags', JSON.stringify(post.tags))
    formData.append('keywords', JSON.stringify(post.keywords))
    formData.append('metaTitle', post.metaTitle)
    formData.append('metaDescription', post.metaDescription)
    formData.append('status', 'published')

    const res = await fetch(`${API_URL}/blog/admin`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    })

    const data = await res.json()

    if (data.success) {
      console.log(`  -> Created! Slug: ${data.data.slug}`)

      // Toggle featured if needed
      if (post.isFeatured) {
        await fetch(`${API_URL}/blog/admin/${data.data._id}/feature`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })
        console.log(`  -> Marked as featured`)
      }
    } else {
      console.error(`  -> Failed: ${data.message}`)
    }

    console.log()
  }

  console.log('Done! All blog posts seeded.')
}

seed().catch(console.error)
