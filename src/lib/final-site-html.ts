import { SITE } from "./site";

// Generated from the owner-approved final HTML. Do not hand-edit.
export const finalSiteHtml = `
  <!-- Left-Side Dark Breathing Page Indicator (Desktop) -->
  <aside class="fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full bg-zinc-950 px-2 py-3 text-[10px] font-bold text-zinc-300 shadow-xl xl:flex">
    <span id="rail-label" class="heading-breathe mb-1 [writing-mode:vertical-rl] rotate-180 tracking-widest text-orange-400">HERO</span>
    <a href="#hero" data-rail="HERO" class="page-rail-dot is-active h-2 w-2 rounded-full bg-zinc-600" title="Hero" aria-label="Scroll to Hero section"></a>
    <a href="#real-shop" data-rail="SHOP" class="page-rail-dot h-2 w-2 rounded-full bg-zinc-600" title="Real Shop" aria-label="Scroll to Real Shop section"></a>
    <a href="#estimate" data-rail="ESTIMATE" class="page-rail-dot h-2 w-2 rounded-full bg-zinc-600" title="30s Estimate" aria-label="Scroll to 30s Estimate section"></a>
    <a href="#glass-lab" data-rail="GLASS LAB" class="page-rail-dot h-2 w-2 rounded-full bg-zinc-600" title="Glass Lab" aria-label="Scroll to Glass Lab section"></a>
    <a href="#tbk-machines" data-rail="TBK 4D" class="page-rail-dot h-2 w-2 rounded-full bg-zinc-600" title="TBK Lab" aria-label="Scroll to TBK Lab section"></a>
    <a href="#ecosystem-3d" data-rail="DEVICES" class="page-rail-dot h-2 w-2 rounded-full bg-zinc-600" title="Apple Ecosystem" aria-label="Scroll to Apple Ecosystem section"></a>
    <a href="#comparison" data-rail="COMPARE" class="page-rail-dot h-2 w-2 rounded-full bg-zinc-600" title="Comparison" aria-label="Scroll to Comparison section"></a>
    <a href="#reviews" data-rail="REVIEWS" class="page-rail-dot h-2 w-2 rounded-full bg-zinc-600" title="Reviews" aria-label="Scroll to Reviews section"></a>
    <a href="#halasuru-map" data-rail="VISIT" class="page-rail-dot h-2 w-2 rounded-full bg-zinc-600" title="Halasuru Map" aria-label="Scroll to Halasuru Map section"></a>
  </aside>

  <!-- STICKY HEADER (No "Visit Us" in Header per Client Lock) -->
  <header class="site-header-120fps sticky top-0 z-40 border-b border-zinc-200 bg-[#FDFCFB] pt-0 shadow-[0_1px_0_rgba(231,229,228,0.85)]">
    <div class="h-[3px] w-full bg-gradient-to-r from-red-600 via-orange-500 to-red-600"></div>
    <!-- ZLE-V16: reduced excess top gap above logo (pt-4 -> pt-2); logo h-10/sm:h-11 + all links unchanged -->
    <div class="pt-2">
    <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
      <a href="#hero" class="flex items-center gap-2.5">
        <img loading="lazy" decoding="async" src="/icon-512.png" srcset="/images/optimized/brandmark-96.webp 96w, /images/optimized/brandmark-320.webp 320w" sizes="44px" alt="Red Apple Logo" class="h-10 w-10 sm:h-11 sm:w-11 shrink-0 block rounded-[3px] border border-red-200 object-contain shadow-md brand-icon-glow" onerror="this.src='/icon-512.png'">
        <div class="flex flex-col items-center">
          <div class="font-display text-[10px] font-extrabold leading-none text-zinc-950 sm:text-lg">Red Apple</div>
          <div class="mt-0.5 whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[.12em] text-red-600 sm:text-[11px]">Mobile Repairs</div>
          <div class="mt-0.5 whitespace-nowrap text-[9px] font-medium text-zinc-500">Halasuru · Bengaluru</div>
        </div>
      </a>

      <nav class="hidden items-center gap-3 text-[11px] font-semibold text-zinc-600 md:flex xl:gap-5">
        <a href="#real-shop" class="hover:text-red-600">Our Shop</a>
        <a href="#estimate" class="hover:text-red-600">30s Estimate</a>
        <a href="#paired-crm" class="hover:text-red-600">Track Repair</a>
        <a href="#glass-lab" class="hover:text-red-600">Glass Lab</a>
        <a href="#tbk-machines" class="hover:text-red-600">TBK 4D</a>
        <a href="#ecosystem-3d" class="hidden hover:text-red-600 lg:inline">Devices</a>
        <a href="#reviews" class="hidden hover:text-red-600 lg:inline">Reviews</a>
        <a href="#faq" class="hidden hover:text-red-600 lg:inline">FAQ</a>
      </nav>

      <div class="flex items-center gap-1">
        <button id="pwa-install-button" type="button" aria-label="Install Red Apple app" class="pwa-install-header whitespace-nowrap rounded-[6px] border border-red-200 bg-white px-2 py-2 text-[10px] font-bold text-red-700" hidden>↓ Install</button>
        <button id="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false" title="Toggle light and dark appearance" class="theme-toggle inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-800 shadow-sm transition" data-theme-control>
          <svg data-icon="light" class="theme-icon-moon h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/></svg>
          <svg data-icon="dark" class="theme-icon-sun h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>
        </button>
        <a href="#estimate" class="dock-quote-btn whitespace-nowrap rounded-[6px] px-2 py-2 text-[10px] font-bold text-white transition hover:opacity-95">
          Get Quote
        </a>
      </div>
    </div>
    </div>
  </header>

  <main>
  <div id="ambient-particles" aria-hidden="true" class="pointer-events-none fixed inset-0 z-0 opacity-35"></div>
  <div class="scroll-progress-css" aria-hidden="true"></div>

    <section id="page-plan" class="border-b border-red-100 bg-gradient-to-r from-red-50 via-orange-50 to-amber-50 py-2">
      <div class="mx-auto flex max-w-6xl items-center gap-2 px-4 py-0.5 text-center text-[10px] font-semibold text-zinc-700">
        <span id="page-plan-links" class="flex min-w-0 flex-1 flex-nowrap items-center justify-start gap-1 overflow-x-auto whitespace-nowrap scrollbar-none snap-x snap-mandatory overscroll-x-contain pr-6 [mask-image:linear-gradient(to_right,#000_82%,transparent)]"></span>
        <a id="page-plan-pagelog" href="/services/front-glass-restoration" class="shrink-0 rounded-[6px] border border-red-300 bg-white px-3 py-1 font-bold text-red-600 hover:bg-red-50">Live Service Pages →</a>
      </div>
    </section>

  
  

  <!-- 1. HERO SECTION -->
    <section id="hero" class="laser-stage ambient-warm border-b border-zinc-100 pt-5 sm:pt-7 pb-10"><span class="laser-line" aria-hidden="true"></span>
      <div class="ambient-orb -left-20 -top-20 h-72 w-72 bg-red-500"></div>
      <div class="ambient-orb -bottom-24 right-10 h-80 w-80 bg-orange-400" style="animation-delay: -4s;"></div>
      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div class="grid grid-cols-1 items-center gap-6">
          <div class="flex min-w-0 max-w-4xl flex-col gap-3.5">


            <h1 class="heading-breathe font-display text-4xl font-black leading-[1.06] tracking-tight text-zinc-950 sm:text-5xl">
              Apple Device Repairs, <span class="text-brand-grad">Mastered.</span>
            </h1>

            <p data-preserve-case class="text-sm leading-relaxed text-zinc-600 sm:text-base">
              Independent Apple Repair Studio in Halasuru, Bengaluru — component-level micro-soldering, OEM-grade displays and front-glass restoration on specialised TBK machinery. Fast turnarounds on eligible repairs, backed by a six-month hardware warranty on covered repairs (motherboard repairs excluded).
            </p>

            <div class="fast-breathe-badge inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono-num text-[11px] font-bold text-emerald-800">
              <span class="relative flex h-2 w-2"><span class="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-500"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span></span>
              <span id="live-ist-clock">Store hours · 10 AM – 12 AM · Halasuru, Bengaluru</span>
            </div>

            <!-- 4 Trust Pills -->
            <div class="hero-trust-row grid grid-cols-2 gap-1.5 text-[10px] font-bold sm:flex sm:flex-nowrap sm:gap-2 sm:text-[11px]">
              <span class="badge-breathe whitespace-nowrap rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-center text-amber-900">★ 4.9/5 · 1,107 Google Reviews</span>
              <span class="badge-breathe whitespace-nowrap rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-center text-orange-800" style="animation-delay: 0.8s;">CRM Invoice</span>
              <span class="badge-breathe whitespace-nowrap rounded-full border border-zinc-200 bg-white px-2.5 py-1.5 text-center text-zinc-800" style="animation-delay: 1.6s;">Zero-Password Privacy</span>
              <span class="badge-breathe whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-center text-emerald-800" style="animation-delay: 2s;">24/7 Pickup · Free above ₹2,999</span>
            </div>

            <!-- Hero CTAs including Visit Us -->
            <div class="hero-actions flex flex-wrap items-center gap-2.5 pt-1">
              <a href="#estimate" class="dock-quote-btn rounded-full px-5 py-3 text-xs font-extrabold text-white transition active:scale-95">Get 30-Second Estimate</a>
              <a href="https://wa.me/918660663776" target="_blank" rel="noopener noreferrer" class="dock-wa-btn rounded-full px-5 py-3 text-xs font-extrabold text-white transition active:scale-95">WhatsApp Bench 24/7</a>
              <a href="#halasuru-map" class="rounded-full border border-zinc-300 bg-white px-4 py-3 text-xs font-bold text-zinc-900 shadow-sm transition hover:border-red-500 hover:text-red-600">📍 Visit Us</a>
            </div>
          </div>

        </div>

        <!-- Clean Full-Width Live Bench Availability (MagSafe 3D Core Removed) -->
        <div class="mt-8">
          <div class="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">● At Our Halasuru Repair Bench</span>
              <span class="rounded-full bg-zinc-100 px-3 py-1 font-mono-num text-[11px] font-bold text-zinc-700">Open 10 AM – 12 AM · All 7 Days</span>
            </div>
            <h2 class="mt-2 font-display text-xl font-extrabold text-zinc-950">Walk-In Repairs &amp; Specialist Bench Services</h2>
            <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div class="rounded-2xl border border-orange-200 bg-orange-50/70 p-3.5">
                <div class="text-[10px] font-bold uppercase text-orange-700">Display &amp; Battery</div>
                <div class="mt-0.5 font-display text-base font-extrabold text-zinc-950">Display ~60 min · Battery ~45 min</div>
                <div class="text-[11px] text-zinc-600">Typical timing; confirmed after diagnosis</div>
              </div>
              <div class="rounded-2xl border border-red-200 bg-red-50/70 p-3.5">
                <div class="text-[10px] font-bold uppercase text-red-700">TBK-958 Glass Lab</div>
                <div class="mt-0.5 font-display text-base font-extrabold text-zinc-950">Same-day eligible</div>
                <div class="text-[11px] text-zinc-600">Subject to model, inspection and parts</div>
              </div>
              <div class="rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5">
                <div class="text-[10px] font-bold uppercase text-zinc-700">Board-Level IC Lab</div>
                <div class="mt-0.5 font-display text-base font-extrabold text-zinc-950">Microscope diagnosis</div>
                <div class="text-[11px] text-zinc-600">Free diagnosis first</div>
              </div>
              <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                <div class="text-[10px] font-bold uppercase text-emerald-700">24/7 Pickup · Free above ₹2,999</div>
                <div class="mt-0.5 font-display text-base font-extrabold text-zinc-950">All Bengaluru</div>
                <div class="text-[11px] text-zinc-600">Sealed &amp; tracked</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Surprise: Scroll-Triggered Tabular Stat Roll-Up Bar (Zero CLS) -->
        <div id="stat-rollup-bar" class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div class="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm">
            <div class="stat-counter font-display text-2xl font-extrabold text-zinc-950 font-mono-num" data-target="4.9" data-dec="1" data-suf="/5">4.9/5</div>
            <div class="mt-0.5 text-[11px] font-semibold text-zinc-500">Google Rating</div>
          </div>
          <div class="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm">
            <div class="stat-counter font-display text-2xl font-extrabold text-red-600 font-mono-num" data-target="1107" data-dec="0" data-suf="">1,107</div>
            <div class="mt-0.5 text-[11px] font-semibold text-zinc-500">Verified Reviews</div>
          </div>
          <div class="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm">
            <div class="font-display text-xl font-extrabold text-zinc-950">Model-specific</div>
            <div class="mt-0.5 text-[11px] font-semibold text-zinc-500">Repair Timing</div>
          </div>
          <div class="rounded-2xl border border-zinc-200 bg-white p-4 text-center shadow-sm">
            <div class="stat-counter font-display text-2xl font-extrabold text-orange-600 font-mono-num" data-target="32" data-dec="0" data-suf=" pts">32 pts</div>
            <div class="mt-0.5 text-[11px] font-semibold text-zinc-500">QC Checkpoints</div>
          </div>
        </div>
      </div>
    </section>



    <!-- 3. A REAL SHOP, A REAL BENCH & THE REAL PEOPLE (MEDIUM-BIG BALANCED 2-COLUMN COLLAGE — ALL 8 REAL PHOTOS) -->


    <section id="real-shop" class="ambient-clean border-b border-zinc-100 py-12 sm:py-16">
      <div class="ambient-orb -right-16 top-20 h-72 w-72 bg-orange-400"></div>
      <div class="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">The Real Store</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">A Real Shop, a Real Bench &amp; <span class="text-brand-grad">The Real People</span></h2>
          <p class="mt-2 text-sm text-zinc-600">Before you hand over a ₹80,000 phone, you should know where it goes. This is our Halasuru store, our benches, and the people who will open it — <strong class="text-zinc-900">photographed, not illustrated.</strong></p>
        </div>

        <div class="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article class="reveal-up card-sheen group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div class="studio-photo-frame relative h-64 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-72">
              <img loading="lazy" decoding="async" width="1600" height="1200" src="/images/optimized/gallery/store-glass-front.webp" srcset="/images/optimized/responsive/store-glass-front-480.webp 480w, /images/optimized/responsive/store-glass-front-640.webp 640w, /images/optimized/responsive/store-glass-front-960.webp 960w" sizes="(min-width: 1024px) 658px, (min-width: 640px) 50vw, 100vw" alt="Red Apple Mobile Repair storefront in Halasuru, Bengaluru" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/store-glass-front.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">01 · Store</span>
            </div>
            <div class="flex flex-col justify-center p-4 sm:p-5">
              <h3 class="font-display text-base font-extrabold text-zinc-950">Walk in at Halasuru — 1 min from Halasuru Metro</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">${SITE.address}. Walk right in 10 AM – 12 AM midnight, all 7 days.</p>
            </div>
          </article>

          <article class="reveal-up card-sheen group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div class="studio-photo-frame relative h-64 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-72">
              <img loading="lazy" decoding="async" width="1800" height="1350" src="/images/optimized/gallery/lab-wide-three-techs.webp" srcset="/images/optimized/responsive/lab-wide-three-techs-480.webp 480w, /images/optimized/responsive/lab-wide-three-techs-640.webp 640w, /images/optimized/responsive/lab-wide-three-techs-960.webp 960w" sizes="(min-width: 1024px) 658px, (min-width: 640px) 50vw, 100vw" alt="Three benches, three technicians, one room" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/lab-wide-three-techs.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">02 · Store</span>
            </div>
            <div class="flex flex-col justify-center p-4 sm:p-5">
              <h3 class="font-display text-base font-extrabold text-zinc-950">Three benches, three technicians, one room</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">ESD-safe open repair floor so you see your Apple device handled transparently in-house.</p>
            </div>
          </article>

          <article class="reveal-up card-sheen group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div class="studio-photo-frame relative h-64 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-72">
              <img loading="lazy" decoding="async" width="1200" height="1600" src="/images/optimized/gallery/tech-at-microscope.webp" srcset="/images/optimized/responsive/tech-at-microscope-480.webp 480w, /images/optimized/responsive/tech-at-microscope-640.webp 640w, /images/optimized/responsive/tech-at-microscope-960.webp 960w" sizes="(min-width: 1024px) 658px, (min-width: 640px) 50vw, 100vw" alt="Board-level work under the microscope" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/tech-at-microscope.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">03 · Bench</span>
            </div>
            <div class="flex flex-col justify-center p-4 sm:p-5">
              <h3 class="font-display text-base font-extrabold text-zinc-950">Board-level work under the microscope</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">Micro-soldering, logic board shorts, PMIC &amp; water-damage revival done on our own bench.</p>
            </div>
          </article>

          <article class="reveal-up card-sheen group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div class="studio-photo-frame relative h-64 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-72">
              <img loading="lazy" decoding="async" width="765" height="1020" src="/images/optimized/gallery/bench-phone-store.webp" srcset="/images/optimized/responsive/bench-phone-store-480.webp 480w, /images/optimized/responsive/bench-phone-store-640.webp 640w, /images/optimized/responsive/bench-phone-store-960.webp 960w" sizes="(min-width: 1024px) 658px, (min-width: 640px) 50vw, 100vw" alt="Our Halasuru bench — live repair in progress with a restored iPhone" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/bench-phone-store.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">04 · Bench</span>
            </div>
            <div class="flex flex-col justify-center p-4 sm:p-5">
              <h3 class="font-display text-base font-extrabold text-zinc-950">The bench — laser, rework station, microscope</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">Calibrated hot-air stations, TBK laser alignment, and bench multimeters at every workstation.</p>
            </div>
          </article>

          <article class="reveal-up card-sheen group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div class="studio-photo-frame relative h-64 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-72">
              <img loading="lazy" decoding="async" width="1600" height="1146" src="/images/optimized/gallery/tech-under-red-apple-sign.webp" srcset="/images/optimized/responsive/tech-under-red-apple-sign-480.webp 480w, /images/optimized/responsive/tech-under-red-apple-sign-640.webp 640w, /images/optimized/responsive/tech-under-red-apple-sign-960.webp 960w" sizes="(min-width: 1024px) 658px, (min-width: 640px) 50vw, 100vw" alt="Our own sign, our own bench" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/tech-under-red-apple-sign.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">05 · Store</span>
            </div>
            <div class="flex flex-col justify-center p-4 sm:p-5">
              <h3 class="font-display text-base font-extrabold text-zinc-950">Our own sign, our own bench</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">Experienced Apple-device technicians working in-house at our Halasuru repair studio.</p>
            </div>
          </article>

          <article class="reveal-up card-sheen group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div class="studio-photo-frame relative h-64 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-72">
              <img loading="lazy" decoding="async" width="620" height="1400" src="/images/optimized/gallery/logo-counter.webp" srcset="/images/optimized/responsive/logo-counter-480.webp 480w, /images/optimized/responsive/logo-counter-620.webp 620w" sizes="(min-width: 1024px) 658px, (min-width: 640px) 50vw, 100vw" alt="Where Repair Meets Connectivity" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/logo-counter.jpg'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">06 · Store</span>
            </div>
            <div class="flex flex-col justify-center p-4 sm:p-5">
              <h3 class="font-display text-base font-extrabold text-zinc-950">Where Repair Meets Connectivity</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">CRM job card accountability and live WhatsApp stage updates from check-in to handover.</p>
            </div>
          </article>

          <article class="reveal-up card-sheen group flex flex-col overflow-hidden rounded-3xl border border-orange-200 bg-orange-50/40 shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div class="studio-photo-frame relative h-64 w-full shrink-0 overflow-hidden bg-orange-600 sm:h-72">
              <img loading="lazy" decoding="async" width="1361" height="1400" src="/images/optimized/gallery/orange-wall.webp" alt="The orange wall" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/orange-wall.jpg'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">07 · Store</span>
            </div>
            <div class="flex flex-col justify-center p-4 sm:p-5">
              <h3 class="font-display text-base font-extrabold text-zinc-950">The orange wall</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-700">Our iconic Halasuru studio landmark — the exact inspiration behind our Orange Titanium theme.</p>
            </div>
          </article>

          <article class="reveal-up card-sheen group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1">
            <div class="studio-photo-frame relative h-64 w-full shrink-0 overflow-hidden bg-zinc-900 sm:h-72">
              <img loading="lazy" decoding="async" width="1400" height="620" src="/images/optimized/gallery/waiting-area.webp" alt="Diagnostics desk" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/waiting-area.jpg'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">08 · Store</span>
            </div>
            <div class="flex flex-col justify-center p-4 sm:p-5">
              <h3 class="font-display text-base font-extrabold text-zinc-950">Diagnostics desk</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">Immediate fault inspection, fixed written estimate, and 32-point QC under zero-passcode privacy.</p>
            </div>
          </article>
        </div>

        <p class="mt-6 text-center text-xs font-semibold text-zinc-500">Open 10:00 AM – 12:00 AM, all seven days · one minute from Halasuru Metro</p>
      </div>
    </section>

    <!-- 18. HALASURU STUDIO VIDEO GALLERY — both original YouTube aspect ratios, side by side -->
    <section id="studio-video" class="ambient-warm border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="mx-auto max-w-3xl text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">A Closer Look</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Inside Our <span class="text-brand-grad">Halasuru Repair Studio</span></h2>
          <p class="mt-2 text-sm text-zinc-600">Real studio footage, precision machinery and customer repair work from our Halasuru centre.</p>
        </div>
        <div class="mt-6 grid grid-cols-2 items-start gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-4">
          <article class="min-w-0">
            <div class="video-player-shell relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-md sm:rounded-3xl" data-video-id="Fee4eqqNhPA" data-video-title="Red Apple Mobile Repair — Halasuru Studio" data-thumbnail="https://i.ytimg.com/vi/Fee4eqqNhPA/hqdefault.jpg">
              <img src="https://i.ytimg.com/vi/Fee4eqqNhPA/hqdefault.jpg" alt="Red Apple Mobile Repair Halasuru studio video thumbnail" loading="lazy" decoding="async" width="480" height="360" class="absolute inset-0 h-full w-full object-cover opacity-90">
              <button type="button" data-video-play="Fee4eqqNhPA" class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-950/20 text-white" aria-label="Play Halasuru repair studio video">
                <span class="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-transparent text-xl shadow-none">▶</span><span class="rounded-full bg-zinc-950/65 px-3 py-1 text-[10px] font-extrabold tracking-wider">PLAY VIDEO</span>
              </button>
            </div>
            <p class="mt-2 text-center text-[10px] font-bold text-zinc-600 sm:mt-3 sm:text-xs">HALASURU REPAIR STUDIO</p>
          </article>
          <article class="min-w-0">
            <div class="video-player-shell relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-md sm:rounded-3xl" data-video-id="GIkJEVruhdU" data-video-title="Red Apple Mobile Repair — Studio and Machinery" data-thumbnail="https://i.ytimg.com/vi/GIkJEVruhdU/hqdefault.jpg">
              <img src="https://i.ytimg.com/vi/GIkJEVruhdU/hqdefault.jpg" alt="Red Apple Mobile Repair studio and machinery video thumbnail" loading="lazy" decoding="async" width="480" height="360" class="absolute inset-0 h-full w-full object-cover opacity-90">
              <button type="button" data-video-play="GIkJEVruhdU" class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-950/20 text-white" aria-label="Play studio and machinery video">
                <span class="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-transparent text-xl shadow-none">▶</span><span class="rounded-full bg-zinc-950/65 px-3 py-1 text-[10px] font-extrabold tracking-wider">PLAY VIDEO</span>
              </button>
            </div>
            <p class="mt-2 text-center text-[10px] font-bold text-zinc-600 sm:mt-3 sm:text-xs">STUDIO &amp; MACHINERY</p>
          </article>
          <article class="min-w-0">
            <div class="video-player-shell relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-md sm:rounded-3xl" data-video-id="YF0oRI1yapU" data-video-title="Red Apple Mobile Repair — iPhone Battery Repair" data-thumbnail="https://i.ytimg.com/vi/YF0oRI1yapU/hqdefault.jpg">
              <img src="https://i.ytimg.com/vi/YF0oRI1yapU/hqdefault.jpg" alt="iPhone battery repair video thumbnail" loading="lazy" decoding="async" width="480" height="360" class="absolute inset-0 h-full w-full object-cover opacity-90">
              <button type="button" data-video-play="YF0oRI1yapU" class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-950/20 text-white" aria-label="Play iPhone battery repair video">
                <span class="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-transparent text-xl shadow-none">▶</span><span class="rounded-full bg-zinc-950/65 px-3 py-1 text-[10px] font-extrabold tracking-wider">PLAY VIDEO</span>
              </button>
            </div>
            <p class="mt-2 text-center text-[10px] font-bold text-zinc-600 sm:mt-3 sm:text-xs">iPHONE REPAIR WORK</p>
          </article>
          <article class="min-w-0">
            <div class="video-player-shell relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-md sm:rounded-3xl" data-video-id="wGs8VbOBrfI" data-video-title="Red Apple Mobile Repair — iPhone 14 Pro Max Before and After" data-thumbnail="https://i.ytimg.com/vi/wGs8VbOBrfI/hqdefault.jpg">
              <img src="https://i.ytimg.com/vi/wGs8VbOBrfI/hqdefault.jpg" alt="iPhone 14 Pro Max before and after repair video thumbnail" loading="lazy" decoding="async" width="480" height="360" class="absolute inset-0 h-full w-full object-cover opacity-90">
              <button type="button" data-video-play="wGs8VbOBrfI" class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-950/20 text-white" aria-label="Play iPhone 14 Pro Max before and after video">
                <span class="flex h-12 w-12 items-center justify-center rounded-full border border-white/80 bg-transparent text-xl shadow-none">▶</span><span class="rounded-full bg-zinc-950/65 px-3 py-1 text-[10px] font-extrabold tracking-wider">PLAY VIDEO</span>
              </button>
            </div>
            <p class="mt-2 text-center text-[10px] font-bold text-zinc-600 sm:mt-3 sm:text-xs">BEFORE &amp; AFTER</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 4. GET YOUR ESTIMATE IN 30 SECONDS (ANIMATED 3D iPAD PRO ON LEFT + EXACT OWNER WHATSAPP FORMAT) -->
    <section id="estimate" class="ambient-warm border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Smart Estimate</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Get Your Estimate in <span class="text-brand-grad">30 Seconds.</span></h2>
          <p class="mt-2 text-sm text-zinc-600">No forms to fill from memory — tap your device, model and issue. Sends the exact structured repair ticket straight to our Halasuru bench WhatsApp.</p>
        </div>

        <div class="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <!-- Left: Animated 3D iPad Pro Carrying Live Info Badges -->
          <div class="flex flex-col justify-between overflow-hidden rounded-3xl border border-orange-200 bg-white p-4 shadow-md lg:col-span-5">
            <div class="stage-3d-box stage-3d-orange-bg relative h-[420px] w-full rounded-2xl sm:h-[500px]">
              <canvas id="canvas-estimate-ipad" aria-label="Animated 3D iPad Pro Estimate Showcase"></canvas>
              <div class="pointer-events-none absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-zinc-900 shadow">Front Glass from ₹2,500</div>
              <div class="pointer-events-none absolute right-3 top-14 rounded-full bg-red-600/95 px-3 py-1 text-[11px] font-bold text-white shadow">OLED Display ~45 min</div>
              <div class="pointer-events-none absolute bottom-14 left-3 rounded-full bg-emerald-600/95 px-3 py-1 text-[11px] font-bold text-white shadow">6 Months Written Warranty</div>
              <div class="pointer-events-none absolute bottom-3 right-3 rounded-full bg-zinc-950/90 px-3 py-1 text-[11px] font-bold text-orange-300 shadow">Board-level diagnosis first</div>
            </div>
            <div class="mt-3 text-center">
              <div class="font-display text-sm font-extrabold text-zinc-950">Real prices, no surprises.</div>
              <div class="text-xs text-zinc-500">10 AM – 12 AM midnight (Open all 7 days) · +91 86606 63776</div>
            </div>
          </div>

          <!-- Right: Full 15-Repair Structured WhatsApp Form -->
          <div class="rounded-3xl border border-zinc-200 bg-white p-5 shadow-md sm:p-6 lg:col-span-7">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold uppercase tracking-wider text-zinc-900">1. Choose Device &amp; Model</span>
            </div>

            <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label class="sr-only" for="est-device">Choose device type</label><select id="est-device" aria-label="Choose device" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2.5 text-xs font-bold text-zinc-900 outline-none focus:border-red-600">
                <option value="iPhone">iPhone</option>
                <option value="iPad">iPad</option>
                <option value="MacBook">MacBook</option>
                <option value="Apple Watch">Apple Watch</option>
                <option value="AirPods">AirPods</option>
              </select>
              <label class="sr-only" for="est-model">Choose device model</label><select id="est-model" aria-label="Choose model" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2.5 text-xs font-bold text-zinc-900 outline-none focus:border-red-600">
                <option value="">Select a model</option>
              </select>
            </div>

            <div class="mt-4">
              <label for="est-repair" class="text-xs font-extrabold uppercase tracking-wider text-zinc-900">2. Select Repair Type (All 15 Bench Services)</label>
              <select id="est-repair" class="mt-1.5 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2.5 text-xs font-semibold text-zinc-900 outline-none focus:border-red-600">
                <option value="Front Display Replacement" data-price="From ₹1,200" data-time="~60 min">Front Display Replacement — From ₹1,200</option>
                <option value="Front Glass Restoration (Keep Original OLED)" data-price="₹2,500 – ₹19,500" data-time="Same day (eligible devices)">Front Glass Restoration (Keep OLED) — ₹2,500 – ₹19,500</option>
                <option value="Back Glass Replacement (TBK-958 Cold UV Laser)" data-price="From ₹999" data-time="~60 min">Back Glass Replacement (TBK-958 Laser) — From ₹999</option>
                <option value="Battery Replacement" data-price="From ₹1,200" data-time="~45 min">Battery Replacement — From ₹1,200</option>
                <option value="Camera Repair (Lens / OIS Module)" data-price="From ₹999" data-time="~60 min">Camera Repair — From ₹999</option>
                <option value="Charging Port / Flex" data-price="From ₹1,450" data-time="~60 min">Charging Port / Flex — From ₹1,450</option>
                <option value="Speaker / Mic / Haptics" data-price="From ₹1,200" data-time="~45 min">Speaker / Mic / Haptics — From ₹1,200</option>
                <option value="Motherboard / IC Repair" data-price="Quote after diagnosis" data-time="1–3 days">Motherboard / IC Repair — Quote after diagnosis</option>
                <option value="Water Damage Revival" data-price="Quote after diagnosis" data-time="24–48 hrs">Water Damage Revival — Quote after diagnosis</option>
                <option value="Software / iOS Issue" data-price="Quote after diagnosis" data-time="30–120 min">Software / iOS Issue — Quote after diagnosis</option>
                <option value="Data Recovery" data-price="Quote after diagnosis" data-time="1–2 days">Data Recovery — Quote after diagnosis</option>
                <option value="Owner-Verified Factory Restore" data-price="Quote after diagnosis" data-time="By confirmation">Owner-Verified Factory Restore — Quote after diagnosis</option>
                <option value="OS / Firmware Installation" data-price="Quote after diagnosis" data-time="30–120 min">OS / Firmware Installation — Quote after diagnosis</option>
                <option value="Dent / Body / Frame Repair" data-price="From ₹1,500" data-time="3–5 days">Dent / Body / Frame Repair — From ₹1,500</option>
                <option value="Other / Not sure" data-price="Quote after diagnosis" data-time="By confirmation">Other / Not sure — Quote after diagnosis</option>
              </select>
            </div>

            <div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input id="est-wrong" type="text" placeholder="What is wrong? (e.g. Cracked glass / working display, fell down, battery draining...)" class="col-span-full w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
              <label class="sr-only" for="est-mode">Choose service or pickup option</label><select id="est-mode" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs font-medium outline-none focus:border-red-600">
                <option value="Walk-in at store">Walk-in at store</option>
                <option value="24/7 Doorstep Pickup · Free above ₹2,999">24/7 Doorstep Pickup · Free above ₹2,999</option>
              </select>
              <input id="est-when" type="text" value="Today at 2 PM" placeholder="Preferred Time" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
              <label class="sr-only" for="est-urgency">Choose repair urgency</label><select id="est-urgency" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs font-medium outline-none focus:border-red-600">
                <option value="Urgent — Need it fixed today">Urgent — Need it fixed today</option>
                <option value="Standard — Within 24 hours">Standard — Within 24 hours</option>
              </select>
              <input id="est-name" type="text" required autocomplete="name" placeholder="Your Name" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
              <input id="est-phone" type="tel" required inputmode="tel" autocomplete="tel" placeholder="Your Phone (+91...)" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
              <input id="est-email" type="email" placeholder="Your Email (Optional)" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
            </div>

            <div class="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 sm:flex-row sm:items-center">
              <div>
                <div id="est-summary-title" class="text-xs font-bold text-zinc-900">Ticket: iPhone 17 Pro Max · Front Display Replacement</div>
                <div id="est-summary-price" class="font-mono-num text-xs font-extrabold text-red-600">Model-specific pricing · listed repairs from ₹1,200 · 6 Months Hardware Warranty</div>
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="button" id="btn-copy-slip" class="rounded-full border border-zinc-300 bg-white px-3.5 py-2 text-[11px] font-bold text-zinc-800 hover:border-zinc-900">📋 Copy Estimate Slip</button>
                <button type="button" id="btn-send-wa" class="dock-wa-btn rounded-full px-4 py-2 text-[11px] font-extrabold text-white">Send Exact WhatsApp Request</button>
              </div>
            </div>
            <div id="copy-slip-msg" class="mt-2 hidden text-center text-[11px] font-bold text-emerald-700">✓ Exact structured repair ticket copied to clipboard!</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. PAIRED — YOUR DEVICE, TRACKED LIVE (IN-HOUSE CRM) -->
    <section id="paired-crm" class="ambient-clean border-b border-zinc-100 py-12">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="grid grid-cols-1 items-center gap-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-md lg:grid-cols-12">
          <div class="lg:col-span-7">
            <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Paired · Live Repair Status from Our Halasuru Bench</div>
            <h2 class="heading-breathe mt-1 font-display text-2xl font-black text-zinc-950 sm:text-3xl">Paired — your device, <span class="text-brand-grad">tracked live</span></h2>
            <p class="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">Red Apple sends live WhatsApp updates from our repair CRM at every repair stage — for walk-in and doorstep-pickup customers alike (free for eligible repairs above ₹2,999). Your CRM invoice is your 6 Months warranty record.</p>
            <div class="mt-4 flex flex-wrap gap-2 text-[11px] font-bold">
              <span class="rounded-full bg-zinc-900 px-3 py-1 text-white">1. Received</span>
              <span class="rounded-full bg-zinc-900 px-3 py-1 text-white">2. Diagnosis</span>
              <span class="rounded-full bg-red-600 px-3 py-1 text-white">3. Quote Approved</span>
              <span class="rounded-full bg-orange-700 px-3 py-1 text-white">4. Repair</span>
              <span class="rounded-full bg-emerald-700 px-3 py-1 text-white">5. Quality Check</span>
              <span class="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-emerald-800">6. Ready For Handover</span>
            </div>
          </div>
          <div class="rounded-2xl border border-orange-200 bg-orange-50/50 p-4 lg:col-span-5">
            <div class="text-xs font-extrabold text-zinc-900">In-House CRM · Red Apple Repair Backend &amp; Maintenance</div>
            <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <input id="crm-job-id" type="text" placeholder="Ticket / invoice number" aria-label="Repair ticket or invoice number" class="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-mono-num text-xs font-bold uppercase outline-none focus:border-red-600">
              <input id="crm-phone" type="tel" inputmode="tel" placeholder="Registered phone" aria-label="Registered phone number" class="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs outline-none focus:border-red-600">
              <button type="button" id="btn-crm-lookup" class="dock-quote-btn shrink-0 rounded-xl px-4 py-2 text-xs font-bold text-white">Track</button>
            </div>
            <div id="crm-lookup-res" class="mt-2.5 rounded-xl border border-zinc-200 bg-white p-3 text-xs text-zinc-700" aria-live="polite">
              Enter your repair ticket or invoice number and registered phone number to check the live status.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. 24/7 DOORSTEP PICKUP (ANIMATED 3D iPHONE + WHATSAPP ARRIVAL CONFIRMATION) -->
    <section id="pickup" class="ambient-warm border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Doorstep Convenience</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">24/7 Doorstep <span class="text-brand-grad">Pickup.</span></h2>
          <p class="mt-2 text-sm text-zinc-600">Doorstep pickup and drop are available across Bengaluru, 24 hours a day, 7 days a week. Pickup is free for eligible repairs above ₹2,999; arrival time and any applicable fee are confirmed on WhatsApp.</p>
        </div>

        <div class="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <!-- Left: 4 Policies + Pickup Area Confirmation -->
          <div class="flex flex-col gap-3 lg:col-span-4">
            <div class="rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-sm">
              <div class="text-xs font-extrabold text-zinc-950">Zero Password Policy</div>
              <p class="mt-0.5 text-[11px] text-zinc-600">Lock your device before handing it over. We repair hardware, not your data.</p>
            </div>
            <div class="rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-sm">
              <div class="text-xs font-extrabold text-zinc-950">Live WhatsApp Updates</div>
              <p class="mt-0.5 text-[11px] text-zinc-600">Photo and video from our in-house technician team at every stage.</p>
            </div>
            <div class="rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-sm">
              <div class="text-xs font-extrabold text-zinc-950">Sealed Handling &amp; Same-Address Return</div>
              <p class="mt-0.5 text-[11px] text-zinc-600">Sealed and tracked through collection, repair and same-address handover.</p>
            </div>
            <div class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
              <div class="text-[11px] font-extrabold uppercase text-emerald-800">Pickup coverage area</div>
              <label class="sr-only" for="eta-zone">Choose pickup coverage area</label><select id="eta-zone" aria-label="Pickup coverage area" class="mt-1.5 w-full rounded-xl border border-emerald-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-900">
                <option value="Halasuru / Indiranagar / MG Road">Halasuru / Indiranagar / MG Road</option>
                <option value="Koramangala / HSR / Domlur">Koramangala / HSR / Domlur</option>
                <option value="Whitefield / Marathahalli / Bellandur">Whitefield / Marathahalli / Bellandur</option>
                <option value="Jayanagar / JP Nagar / Hebbal">Jayanagar / JP Nagar / Hebbal</option>
                <option value="Other Bengaluru area">Other Bengaluru area</option>
              </select>
              <div id="eta-output" class="mt-1.5 font-mono-num text-xs font-bold text-emerald-900" aria-live="polite">Express pickup · arrival time confirmed on WhatsApp.</div>
            </div>
          </div>

          <!-- Center: Pickup Booking Form -->
          <div class="rounded-3xl border border-zinc-200 bg-white p-5 shadow-md lg:col-span-4">
            <h3 class="font-display text-base font-extrabold text-zinc-950">Request Doorstep Pickup</h3>
            <p class="mt-0.5 text-[11px] text-zinc-500">Pickup runs 24/7. Store bench hours: 10 AM – 12 AM.</p>
            <div class="mt-3 flex gap-1.5 text-[11px] font-bold">
              <button type="button" data-pdev="iPhone" class="p-dev-btn flex-1 rounded-xl bg-red-600 py-2 text-white">iPhone</button>
              <button type="button" data-pdev="iPad" class="p-dev-btn flex-1 rounded-xl bg-zinc-100 py-2 text-zinc-700">iPad</button>
              <button type="button" data-pdev="MacBook" class="p-dev-btn flex-1 rounded-xl bg-zinc-100 py-2 text-zinc-700">MacBook</button>
            </div>
            <div class="mt-3 space-y-2.5">
              <div class="grid grid-cols-2 gap-2">
                <input id="pick-name" type="text" autocomplete="name" required maxlength="80" placeholder="Your name *" aria-label="Your name" class="min-w-0 rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
                <input id="pick-phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="24" placeholder="Mobile number *" aria-label="Mobile number" class="min-w-0 rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
              </div>
              <input id="pick-flat" type="text" autocomplete="address-line2" placeholder="Flat / Floor / Apt (Optional)" aria-label="Flat, floor or apartment, optional" class="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
              <input id="pick-street" type="text" autocomplete="street-address" required placeholder="Street Address *" aria-label="Street address" class="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
              <div class="grid grid-cols-2 gap-2">
                <input id="pick-pin" type="text" inputmode="numeric" autocomplete="postal-code" maxlength="6" required placeholder="Pincode *" aria-label="Six digit pincode" class="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs outline-none focus:border-red-600">
                <input type="text" value="Bengaluru" readonly aria-label="City" class="rounded-xl border border-zinc-200 bg-zinc-100 px-3 py-2 text-xs text-zinc-600">
              </div>
              <button type="button" id="btn-book-pickup" class="dock-quote-btn w-full rounded-xl py-2.5 text-xs font-extrabold text-white">Request Pickup · Continue on WhatsApp</button>
              <p id="pickup-status" class="text-[10px] leading-relaxed text-zinc-500" aria-live="polite">Your pickup request is logged for follow-up; the team confirms the time on WhatsApp.</p>
            </div>
          </div>

          <!-- Right: Animated 3D iPhone Carrying Pickup Badges -->
          <div class="stage-3d-box stage-3d-orange-bg relative min-h-[420px] rounded-3xl sm:min-h-[480px] border border-zinc-800 shadow-lg lg:col-span-4">
            <canvas id="canvas-pickup-iphone" aria-label="Animated 3D iPhone for 24/7 Doorstep Pickup"></canvas>
            <div class="pointer-events-none absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-[11px] font-extrabold text-white shadow">24/7 Pickup</div>
            <div class="pointer-events-none absolute right-3 top-14 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-zinc-900 shadow">Sealed &amp; Tracked</div>
            <div class="pointer-events-none absolute bottom-3 left-3 right-3 rounded-xl bg-zinc-950/80 px-3 py-2 text-center text-[11px] font-semibold text-orange-200">Your device never travels unaccounted for.</div>
          </div>
        </div>

        <section id="pickup-standard" aria-labelledby="pickup-standard-title" class="mt-8 overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-sm">
          <div class="grid grid-cols-1 lg:grid-cols-12">
            <div class="border-b border-orange-100 bg-gradient-to-br from-orange-50 via-amber-50 to-white p-5 sm:p-7 lg:col-span-7 lg:border-b-0 lg:border-r">
              <div class="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-100/80 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
                <span aria-hidden="true">⚠</span> Service Standard Warning
              </div>
              <h2 id="pickup-standard-title" class="mt-3 font-display text-2xl font-black leading-tight text-zinc-950 sm:text-3xl">Why We Do Not Recommend <span class="text-brand-grad">Doorstep Repairs</span></h2>
              <p class="mt-2 text-sm leading-relaxed text-zinc-700">Many aggregators offer “doorstep service,” but true micro-electronics repair requires a sterile environment. You simply cannot safely rebuild a modern smartphone on a coffee table.</p>
              <ul class="mt-5 space-y-3 text-sm leading-relaxed text-zinc-700">
                <li class="flex gap-3"><span class="mt-0.5 font-black text-red-600" aria-hidden="true">✕</span><span><strong class="text-zinc-950">Dust Contamination:</strong> OCA lamination and internal exposure require cleanroom environments to prevent dust under the screen.</span></li>
                <li class="flex gap-3"><span class="mt-0.5 font-black text-red-600" aria-hidden="true">✕</span><span><strong class="text-zinc-950">Missing Equipment:</strong> TBK lasers, vacuum laminators, and EEPROM programmers weigh over 40kg and cannot be carried in a backpack.</span></li>
                <li class="flex gap-3"><span class="mt-0.5 font-black text-red-600" aria-hidden="true">✕</span><span><strong class="text-zinc-950">Rushed Jobs:</strong> Doorstep agents are pressured to finish quickly, often skipping crucial thermal pasting and water-seal adhesives.</span></li>
              </ul>
            </div>
            <div class="flex flex-col justify-center bg-zinc-950 p-5 text-white sm:p-7 lg:col-span-5">
              <div class="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">Our Solution</div>
              <h3 class="font-display text-2xl font-black leading-tight sm:text-3xl">Professional Lab Repair <span class="text-orange-400">&amp; Secure Pickup/Drop</span></h3>
              <p class="mt-3 text-sm leading-relaxed text-zinc-300">We collect your device free of charge, keep it sealed and tracked, complete the repair on our specialist bench, then return it securely.</p>
              <div class="mt-5 flex flex-wrap gap-2 text-[11px] font-bold">
                <span class="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-100">24/7 Collection · Free above ₹2,999</span>
                <span class="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-100">In-house TBK Equipment</span>
                <span class="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-100">Live CRM Tracking</span>
                <span class="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-100">Secure Return</span>
              </div>
              <a href="#paired-crm" class="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-orange-500 px-4 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-orange-600">Track Your Repair <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>
      </div>
    </section>

    <!-- 7. BEFORE, AFTER, & THE BENCH IN BETWEEN + WIDE GLASS RESTORATION VISUALISER -->
    <section class="ambient-clean border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">The Work, Shown Plainly</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Before, After, &amp; the <span class="text-brand-grad">Bench in Between</span></h2>
          <p class="mt-2 text-sm text-zinc-600">Anyone can promise a repair. These are the two we are asked for most, photographed on our own bench.</p>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div class="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div class="studio-photo-frame relative h-72 bg-amber-500/20 sm:h-80">
              <img loading="lazy" decoding="async" width="1800" height="993" src="/images/optimized/craft/before-after-screen.webp" alt="Screen replacement Before and After" class="h-full w-full object-cover object-center" onerror="this.src='/images/craft/before-after-screen.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-3 py-1 text-[10px] font-bold uppercase text-white">Screen Replacement · Before / After</span>
            </div>
            <div class="p-4">
              <div class="font-display text-base font-extrabold text-zinc-950"><span class="text-red-600">Shattered</span> → Flawless</div>
              <p class="mt-1 text-xs text-zinc-600">OEM-grade display, True Tone preserved, fitted the same day.</p>
            </div>
          </div>

          <div class="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div class="studio-photo-frame relative h-72 bg-amber-500/20 sm:h-80">
              <img loading="lazy" decoding="async" width="1800" height="1150" src="/images/optimized/craft/before-after-backglass.webp" alt="Back glass Before and After" class="h-full w-full object-cover object-center" onerror="this.src='/images/craft/before-after-backglass.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
              <span class="absolute left-3 top-3 z-20 rounded-full bg-zinc-950/80 px-3 py-1 text-[10px] font-bold uppercase text-white">Back Glass · Before / After</span>
            </div>
            <div class="p-4">
              <div class="font-display text-base font-extrabold text-zinc-950"><span class="text-red-600">Cracked</span> → Factory finish</div>
              <p class="mt-1 text-xs text-zinc-600">Laser-separated, not chiselled. Camera module untouched.</p>
            </div>
          </div>
        </div>

        <!-- Wide Interactive Glass Restoration Visualiser (Honest UI Illustration) -->
        <div class="glass-visualiser-static mt-6 rounded-3xl border border-zinc-200 bg-zinc-950 p-3 sm:p-4 text-white shadow-lg">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-orange-400">Interactive Glass Restoration Visualiser</div>
              <div class="text-xs text-zinc-400">Drag to compare. Page scrolling stays smooth on touch devices. Illustrative OCA glass restoration.</div>
            </div>
            <span id="ba-pct-lbl" class="rounded-full bg-zinc-800 px-3 py-1 font-mono-num text-xs font-bold text-orange-300">50% Restored</span>
          </div>
          <div id="ba-slider-box" role="slider" tabindex="0" aria-label="Before and after glass restoration comparison" aria-valuemin="5" aria-valuemax="95" aria-valuenow="50" class="relative min-h-[190px] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-r from-indigo-950 via-blue-900 to-zinc-900 sm:h-56" style="touch-action: pan-y;">
            <!-- Restored side: label lives ONLY in the right half so it never overlaps the cracked label -->
            <div class="absolute inset-y-0 right-0 flex w-1/2 items-center justify-end px-3 text-right sm:px-8">
              <div>
                <div class="font-display text-xs font-extrabold leading-tight text-white drop-shadow sm:text-2xl">Factory-Grade OLED &amp; Glass Engineering</div>
                <div class="mt-1 text-[10px] font-semibold text-blue-200 sm:text-xs">Original OLED · True Tone · 90L Zero-Bubble OCA Finish</div>
              </div>
            </div>
            <!-- Cracked side: full-width overlay clipped by the slider; label pinned inside the visible LEFT half -->
            <div id="ba-overlay" class="absolute inset-0 overflow-hidden bg-[#17171a]/95" style="clip-path: inset(0 50% 0 0);">
              <svg class="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 800 320" preserveAspectRatio="none">
                <path d="M120,20 L260,110 L420,40 M260,110 L180,210 M260,110 L470,190 M260,110 L650,90 M60,130 L260,110" stroke="#f87171" stroke-width="2" fill="none"/>
              </svg>
              <span class="absolute left-0 top-1/2 w-1/2 -translate-y-1/2 px-3 text-center font-display text-xs font-extrabold leading-tight text-rose-400 drop-shadow sm:px-6 sm:text-2xl">Cracked Outer Glass Layer</span>
            </div>
            <div id="ba-line" class="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 bg-red-500"></div>
            <div id="ba-knob" class="pointer-events-none absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white shadow-lg">↔</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. INSIDE THE BENCH + EVERY REPAIR ON RECORD (CRM COLLAGE) -->
    <section class="ambient-warm border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Inside the Bench</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">The Machines Most Shops <span class="text-brand-grad">Do Not Own</span></h2>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div class="card-sheen overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div class="studio-photo-frame h-56 bg-zinc-900">
              <img loading="lazy" decoding="async" width="1200" height="1551" src="/images/optimized/craft/uv-laser-station.webp" alt="UV Laser Separation" class="h-full w-full object-cover object-center" onerror="this.src='/images/craft/uv-laser-station.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
            </div>
            <div class="p-4">
              <h3 class="font-display text-base font-extrabold text-zinc-950">UV Laser Separation</h3>
              <p class="mt-1 text-xs text-zinc-600">Back glass comes off with a laser, not a heat gun and a blade. The frame stays straight and the camera glass is never in the path.</p>
            </div>
          </div>
          <div class="card-sheen overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div class="studio-photo-frame h-56 bg-zinc-900">
              <img loading="lazy" decoding="async" width="1200" height="1600" src="/images/optimized/craft/microsolder-setup.webp" alt="Micro-Soldering Station" class="h-full w-full object-cover object-center" onerror="this.src='/images/craft/microsolder-setup.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
            </div>
            <div class="p-4">
              <h3 class="font-display text-base font-extrabold text-zinc-950">Micro-Soldering Station</h3>
              <p class="mt-1 text-xs text-zinc-600">Microscope, hot air, and a bench multimeter reading to three decimals — real board-level repair in-house.</p>
            </div>
          </div>
          <div class="card-sheen overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div class="studio-photo-frame h-56 bg-zinc-900">
              <img loading="lazy" decoding="async" width="1200" height="1805" src="/images/optimized/craft/bench-overhead-tools.webp" alt="Organised by Part, Not by Habit" class="h-full w-full object-cover object-center" onerror="this.src='/images/craft/bench-overhead-tools.webp'">
              <span class="studio-laser-hairline" aria-hidden="true"></span>
            </div>
            <div class="p-4">
              <h3 class="font-display text-base font-extrabold text-zinc-950">Organised by Part, Not by Habit</h3>
              <p class="mt-1 text-xs text-zinc-600">Every drawer is a different screw, bracket and flex. Nothing is fished out of a pile, so nothing gets fitted twice.</p>
            </div>
          </div>
        </div>

        <!-- Every Repair, On Record (Preserved CRM Editorial Collage with Signature Orange Glass Effect) -->
        <div class="mt-8 grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-md lg:grid-cols-12">
          <div class="studio-photo-frame min-h-[260px] bg-zinc-900 lg:col-span-6">
            <img loading="lazy" decoding="async" width="1800" height="1350" src="/images/optimized/craft/website-crm-desk.webp" alt="Every Repair On Record CRM Desk" class="h-full w-full object-cover object-center" onerror="this.src='/images/craft/website-crm-desk.webp'">
            <span class="studio-laser-hairline" aria-hidden="true"></span>
          </div>
          <div class="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
            <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Every Repair, On Record</div>
            <h3 class="mt-1 font-display text-2xl font-extrabold text-zinc-950">Your Job Card Lives in Our CRM — and the Invoice Comes from It</h3>
            <p class="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">The moment your device is booked in, it gets a job number in a CRM built for this shop. Every part fitted, technician note, and status change is logged against that number.</p>
            <ul class="mt-3 space-y-1.5 text-xs font-medium text-zinc-700">
              <li>• CRM Tracked Invoice generated from the CRM, not written by hand</li>
              <li>• Serial-tracked parts, so warranty claim is one lookup</li>
              <li>• Status updates sent to you on WhatsApp at each stage</li>
              <li>• Your repair history stays on file for the next visit</li>
            </ul>
            <a href="#estimate" class="dock-quote-btn mt-4 w-fit rounded-full px-5 py-2.5 text-xs font-extrabold text-white">Get an instant estimate</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. RED APPLE GLASS RESTORATION + SUPPORT · PRICE GUIDE · CAPABILITIES -->
    <section id="glass-lab" class="laser-stage ambient-clean border-b border-zinc-100 py-12 sm:py-16"><span class="laser-line" aria-hidden="true"></span>
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Glass Restoration</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Keep the Original OLED. <span class="text-brand-grad">Restore the Glass.</span></h2>
          <p class="mt-2 text-sm text-zinc-600">Why replace a ₹1,40,000 iPhone when only the top glass is cracked? Using specialised TBK machinery, we bond new glass to your original OLED and preserve touch sensitivity and True Tone.</p>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <!-- Interactive Price Card (All 32 Models) -->
          <div class="flex flex-col justify-between rounded-3xl bg-zinc-950 p-6 text-white shadow-xl lg:col-span-5">
            <div>
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Select Your iPhone</span>
                <span class="rounded-full border border-orange-500/40 bg-orange-500/15 px-2.5 py-0.5 text-[10px] font-bold text-orange-300">6 Months WARRANTY</span>
              </div>
              <label class="sr-only" for="glass-model-select">Choose iPhone model for glass restoration</label><select id="glass-model-select" class="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm font-bold text-white outline-none focus:border-orange-500"></select>
              <div id="glass-price-display" class="price-breathe mt-4 font-display text-4xl font-extrabold text-orange-400 font-mono-num">₹16,500</div>
              <div id="glass-model-sub" class="mt-1 text-xs text-zinc-400">iPhone 17 Pro Max · front glass restoration only</div>
              <p class="mt-3 rounded-xl border border-zinc-800 bg-zinc-900/80 p-3 text-[11px] leading-relaxed text-zinc-300">
                Eligibility is confirmed on inspection. If the OLED or touch layer itself is damaged, we recommend a full display replacement instead.
              </p>
            </div>
            <div class="mt-5">
              <a id="btn-book-glass" href="#estimate" class="dock-quote-btn block w-full rounded-xl py-3 text-center text-xs font-extrabold text-white">Book iPhone 17 Pro Max glass restoration</a>
              <div class="mt-2.5 flex items-center justify-between text-[11px] text-zinc-400">
                <span>Published range ₹2,500 – ₹19,500</span>
                <span class="font-bold text-amber-400">★ 4.9 · 1,107 reviews</span>
              </div>
            </div>
          </div>

          <!-- Repair vs New iPhone Savings Calculator + What Changes -->
          <div class="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm lg:col-span-7">
            <div>
              <div class="text-xs font-extrabold uppercase tracking-wider text-red-600">Repair vs. Replace Savings Calculator</div>
              <h3 class="mt-1 font-display text-lg font-extrabold text-zinc-950">See How Much You Save Keeping Your Original OLED</h3>
              <div class="mt-3 rounded-2xl border border-orange-200 bg-orange-50/60 p-4">
                <div class="flex items-center justify-between text-xs font-bold">
                  <span>Selected: <span id="calc-model-name" class="text-red-600">iPhone 17 Pro Max</span></span>
                  <span class="font-mono-num text-emerald-700">You Save: <strong id="calc-savings">₹1,28,400</strong></span>
                </div>
                <div class="mt-2 grid grid-cols-2 gap-3 text-xs">
                  <div class="rounded-xl bg-white p-2.5 shadow-sm">
                    <div class="text-[10px] text-zinc-500">New iPhone Cost</div>
                    <div id="calc-new-price" class="font-mono-num text-sm font-extrabold text-zinc-900">₹1,44,900</div>
                  </div>
                  <div class="rounded-xl bg-white p-2.5 shadow-sm">
                    <div class="text-[10px] text-zinc-500">Red Apple Glass Restore</div>
                    <div id="calc-restore-price" class="font-mono-num text-sm font-extrabold text-red-600">₹16,500</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div class="rounded-2xl border border-zinc-200 bg-zinc-50 p-3"><strong>6 Months hardware warranty</strong><div class="text-[11px] text-zinc-500">On every glass restoration</div></div>
              <div class="rounded-2xl border border-zinc-200 bg-zinc-50 p-3"><strong>Zero-password privacy</strong><div class="text-[11px] text-zinc-500">We never ask for your passcode</div></div>
              <div class="rounded-2xl border border-zinc-200 bg-zinc-50 p-3"><strong>Apple Diagnostic Mode</strong><div class="text-[11px] text-zinc-500">Post-repair testing, no account access</div></div>
              <div class="rounded-2xl border border-zinc-200 bg-zinc-50 p-3"><strong>Original OLED retained</strong><div class="text-[11px] text-zinc-500">Touch and True Tone preserved</div></div>
            </div>
          </div>
        </div>

        <!-- Zero-Jitter Full Price List (All 32 Listed iPhones — Zero Nested Scroll Trap) -->
        <div class="mt-8 rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="kicker-shift font-mono-num text-[10px] font-bold uppercase tracking-widest">Front-Glass Price List · 32 Listed Models</div>
              <h3 class="font-display text-xl font-extrabold text-zinc-950">Front-Glass Restoration Prices, <span class="text-red-600">One Glance</span></h3>
            </div>
            <input id="price-search" type="text" placeholder="Filter model (e.g. 16 Pro)..." class="rounded-full border border-zinc-300 bg-zinc-50 px-4 py-2 text-xs outline-none focus:border-red-600">
          </div>
          <div id="full-price-grid" class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"></div>
        </div>

        <!-- Single merged glass-restoration support panel -->
        <div class="ra-glass-support mt-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-5">
          <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div class="min-w-0 lg:max-w-[38rem]">
              <p class="text-[9px] font-bold uppercase tracking-[.14em] text-zinc-500">Glass Restoration</p>
              <h3 class="mt-0.5 font-display text-lg font-extrabold tracking-tight text-zinc-950 sm:text-xl">Glass Restoration And Repair Support</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">Specialist front-glass restoration that retains your original OLED, backed by precision TBK equipment, post-repair diagnostics and a six-month repair warranty.</p>
              <div class="ra-glass-tags mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[9px] font-semibold text-zinc-500">
                <span>Original OLED retained</span><span>TBK-958 cold UV laser</span><span>OCA lamination</span><span>Post-repair diagnostics</span><span>Zero-password policy</span>
              </div>
            </div>
            <div class="flex shrink-0 flex-row flex-wrap gap-2">
              <a href="#estimate" class="dock-quote-btn inline-flex min-h-9 items-center justify-center rounded-lg px-3.5 py-2 text-[11px] font-bold text-white">Get a Glass-restoration Quote</a>
              <a href="tel:+918660663776" class="inline-flex min-h-9 items-center justify-center rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-[11px] font-semibold text-zinc-950">Call The Lab · +91 86606 63776</a>
            </div>
          </div>
          <div class="mt-3 border-t border-zinc-100 pt-3">
            <h4 class="font-display text-xs font-bold text-zinc-800">Our Glass Restoration Capabilities</h4>
            <ul class="ra-glass-capabilities mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              <li>Front Glass Restoration</li>
              <li>TBK OCA Vacuum Lamination</li>
              <li>90-Litre Bubble Remover</li>
              <li>TBK-958 Cold UV Laser</li>
              <li>Original OLED Retained</li>
              <li>6-Month Repair Warranty</li>
              <li>Zero-Password Privacy</li>
              <li>Apple Diagnostic Mode Testing</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 10. THREE MACHINES. ONE ORIGINAL DISPLAY (LARGE REAL PHOTO ON TOP + HIGH-CONTRAST METALLIC 3D BELOW) -->
    <section id="tbk-machines" class="laser-stage ambient-warm border-b border-zinc-100 py-12 sm:py-16"><span class="laser-line" aria-hidden="true"></span>
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="mx-auto max-w-2xl text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">The Equipment Behind the Finish</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Three Machines. <span class="text-brand-grad">One Original Display.</span></h2>
          <p class="mt-2 text-sm text-zinc-600">This is not a heat-gun and a suction cup. Glass restoration runs through a calibrated TBK line photographed on our Halasuru bench, paired with live interactive 3D models below each machine.</p>
        </div>

        <div class="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <!-- Machine 01 -->
          <div class="reveal-up grid grid-cols-1 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-md">
            <div class="flex flex-col">
              <div class="studio-photo-frame machine-frame relative aspect-[3/4] w-full overflow-hidden bg-[#F7EFE6]">
                <img loading="lazy" decoding="async" width="1613" height="2160" src="/images/optimized/tbk-oca-studio.webp" alt="TBK OCA Laminating Vacuum Hydraulic Press" class="h-full w-full object-contain object-center p-1" onerror="this.src='/images/machines/tbk-oca-press.webp'">
                <span class="studio-laser-hairline" aria-hidden="true"></span>
                <span class="absolute left-3 top-3 z-20 rounded-full bg-red-700/90 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">01 · OCA VACUUM LAMINATION</span>
              </div>
              <div class="flex flex-1 flex-col p-5 sm:p-6">
                <div class="kicker-shift font-mono-num text-[10px] font-bold uppercase tracking-widest text-red-600">Bench equipment 01 of 03</div>
                <h3 class="mt-1 font-display text-xl font-extrabold text-zinc-950 sm:text-2xl">TBK OCA Laminating Vacuum Hydraulic Press</h3>
                <p class="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">Aligns and bonds new front glass to your original OLED under vacuum and controlled hydraulic pressure.</p>
                <div class="mt-3 flex flex-wrap gap-1.5"><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">OCA VACUUM LAMINATION</span><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">VACUUM PRESS</span><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">ORIGINAL OLED SAFE</span></div>
              </div>
            </div>
            <div class="stage-3d-box stage-3d-orange-bg relative h-[480px] w-full border-t border-orange-100 sm:h-[520px]">
              <canvas id="canvas-tbk-oca" aria-label="Interactive 4D TBK OCA Laminating Vacuum Hydraulic Press"></canvas>
              <span class="pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold bg-zinc-950/80 text-orange-300">Interactive 4D · Drag to Orbit</span>
              <span class="pointer-events-none absolute bottom-3 left-3 right-3 text-center text-[10px] font-semibold text-zinc-400">Drag to orbit · scroll-safe</span>
            </div>
          </div>

          <!-- Machine 02 -->
          <div class="reveal-up grid grid-cols-1 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-md">
            <div class="flex flex-col">
              <div class="studio-photo-frame machine-frame relative aspect-[3/4] w-full overflow-hidden bg-[#F7EFE6]">
                <img loading="lazy" decoding="async" width="1613" height="2160" src="/images/optimized/tbk-90l-studio.webp" alt="TBK 90-Litre High-Pressure Bubble Remover Chamber" class="h-full w-full object-contain object-center p-1" onerror="this.src='/images/machines/tbk-bubble-chamber.webp'">
                <span class="studio-laser-hairline" aria-hidden="true"></span>
                <span class="absolute left-3 top-3 z-20 rounded-full bg-red-700/90 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">02 · 90-LITRE AUTOCLAVE</span>
              </div>
              <div class="flex flex-1 flex-col p-5 sm:p-6">
                <div class="kicker-shift font-mono-num text-[10px] font-bold uppercase tracking-widest text-red-600">Bench equipment 02 of 03</div>
                <h3 class="mt-1 font-display text-xl font-extrabold text-zinc-950 sm:text-2xl">TBK 90-Litre High-Pressure Bubble Remover</h3>
                <p class="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">Cures OCA under high pressure inside a 90-litre chamber, eliminating microscopic air bubbles permanently.</p>
                <div class="mt-3 flex flex-wrap gap-1.5"><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">90-LITRE AUTOCLAVE</span><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">ZERO-BUBBLE OCA</span><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">PRESSURE CURVED</span></div>
              </div>
            </div>
            <div class="stage-3d-box stage-3d-orange-bg relative h-[480px] w-full border-t border-orange-100 sm:h-[520px]">
              <canvas id="canvas-tbk-90l" aria-label="Interactive 4D TBK 90-Litre High-Pressure Bubble Remover"></canvas>
              <span class="pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold bg-zinc-950/80 text-orange-300">Interactive 4D · Drag to Orbit</span>
              <span class="pointer-events-none absolute bottom-3 left-3 right-3 text-center text-[10px] font-semibold text-zinc-400">Drag to orbit · scroll-safe</span>
            </div>
          </div>

          <!-- Machine 03 -->
          <div class="reveal-up grid grid-cols-1 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-md">
            <div class="flex flex-col">
              <div class="studio-photo-frame machine-frame relative aspect-[3/4] w-full overflow-hidden bg-[#F7EFE6]">
                <img loading="lazy" decoding="async" width="1613" height="2160" src="/images/optimized/tbk-958-studio.webp" alt="TBK-958 Cold UV Purple Laser" class="h-full w-full object-contain object-center p-1" onerror="this.src='/images/machines/tbk-uv-laser.webp'">
                <span class="studio-laser-hairline" aria-hidden="true"></span>
                <span class="absolute left-3 top-3 z-20 rounded-full bg-red-700/90 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-white">03 · COLD UV LASER</span>
              </div>
              <div class="flex flex-1 flex-col p-5 sm:p-6">
                <div class="kicker-shift font-mono-num text-[10px] font-bold uppercase tracking-widest text-red-600">Bench equipment 03 of 03</div>
                <h3 class="mt-1 font-display text-xl font-extrabold text-zinc-950 sm:text-2xl">TBK-958 Cold UV Purple Laser</h3>
                <p class="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">Separates front bezel and removes back glass with 355nm low-temperature UV laser precision.</p>
                <div class="mt-3 flex flex-wrap gap-1.5"><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">COLD UV LASER</span><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">355NM PRECISION</span><span class="rounded-full border border-orange-100 bg-orange-50 px-2.5 py-1 text-[10px] font-bold text-orange-700">BACK GLASS SAFE</span></div>
              </div>
            </div>
            <div class="stage-3d-box stage-3d-orange-bg relative h-[480px] w-full border-t border-orange-100 sm:h-[520px]">
              <canvas id="canvas-tbk-958" aria-label="Interactive 4D TBK-958 Cold UV Purple Laser"></canvas>
              <span class="pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold bg-purple-950/85 text-purple-200">Interactive 4D · 355nm Beam</span>
              <span class="pointer-events-none absolute bottom-3 left-3 right-3 text-center text-[10px] font-semibold text-zinc-400">Drag to orbit · scroll-safe</span>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 11. STACKED APPLE ECOSYSTEM 3D SUITE (ALL DEVICES ONE BELOW ANOTHER SO VISITORS INTERACT DIRECTLY) -->
    <section id="ecosystem-3d" class="laser-stage ambient-clean border-b border-zinc-100 py-12 sm:py-16"><span class="laser-line" aria-hidden="true"></span>
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="mx-auto max-w-3xl text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Mastered Inside &amp; Out · Every Apple Device</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">We Know &amp; Master Every <span class="text-brand-grad">Apple Device Inside Out.</span></h2>
          <p class="mt-2 text-sm text-zinc-600">From the latest iPhone Pro Max teardown to AirPods Pro, iPad Pro, Apple Watch &amp; MacBook Pro — explore and rotate every Apple architecture we service in Halasuru.</p>
        </div>

        <div class="mt-9 flex flex-col gap-5">
          <!-- Stacked 3D #1: iPhone 17 Pro Max Internal Teardown -->
          <div class="grid grid-cols-1 items-center overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm lg:grid-cols-12">
            <div class="stage-3d-box stage-3d-orange-bg relative h-[520px] lg:col-span-7 sm:h-[600px]">
              <canvas id="canvas-internals" aria-label="Interactive 4D iPhone Internal Teardown"></canvas>
              <span class="pointer-events-none absolute left-3 top-3 rounded-full bg-zinc-950/80 px-3 py-1 text-[11px] font-bold text-orange-300">iPhone 17 Pro Max · 4-Layer Internal Teardown</span>
            </div>
            <div class="p-6 lg:col-span-5">
              <h3 class="font-display text-xl font-extrabold text-zinc-950">Component-Level Architecture</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">Slide to separate the OLED display, A-series logic board, copper vapor chamber, L-shaped battery &amp; MagSafe coil.</p>
              <div class="mt-4">
                <label for="sl-internals" class="flex justify-between text-[11px] font-bold text-zinc-700"><span>Explode Internal Layers</span><span id="val-internals" class="font-mono-num text-red-600">65%</span></label>
                <input id="sl-internals" type="range" min="0" max="100" value="65" class="mt-1 w-full accent-red-600">
              </div>
              <a href="#estimate" class="mt-4 inline-block rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-red-600">Get iPhone Quote →</a>
            </div>
          </div>

          <!-- Stacked 3D #2: Realistic AirPods Pro + Opening Case (Matched Dark Obsidian-Crimson-Orange Studio Backdrop) -->
          <div class="grid grid-cols-1 items-center overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm lg:grid-cols-12">
            <div class="order-2 p-6 lg:order-1 lg:col-span-5">
              <h3 class="font-display text-xl font-extrabold text-zinc-950">AirPods Pro &amp; Charging Case</h3>
              <p class="mt-1.5 text-xs leading-relaxed text-zinc-600">Battery cell replacement, charging case port &amp; hinge repair, acoustic mesh cleaning, and microphone calibration.</p>
              <div class="mt-4">
                <label for="sl-airpods" class="flex justify-between text-[11px] font-bold text-zinc-700"><span>Open Case &amp; Lift Buds</span><span id="val-airpods" class="font-mono-num text-red-600">70%</span></label>
                <input id="sl-airpods" type="range" min="0" max="100" value="70" class="mt-1 w-full accent-red-600">
              </div>
              <a href="#estimate" class="mt-4 inline-block rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-red-600">Get AirPods Quote →</a>
            </div>
            <div class="stage-3d-box stage-3d-orange-bg relative order-1 h-[520px] w-full border-b border-zinc-800 sm:h-[600px] lg:col-span-7 lg:order-2 lg:border-b-0">
              <canvas id="canvas-airpods" aria-label="Interactive 4D Realistic AirPods Pro"></canvas>
              <span class="pointer-events-none absolute left-3 top-3 rounded-full bg-zinc-950/80 px-3 py-1 text-[11px] font-bold text-orange-300">AirPods Pro · Interactive 4D</span>
            </div>
          </div>

          <!-- Stacked 3D #3: Apple Watch & MacBook Pro Pair -->
          <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div class="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
              <div class="stage-3d-box stage-3d-orange-bg relative h-[520px] sm:h-[600px]">
                <canvas id="canvas-watch" aria-label="Interactive 4D Apple Watch Ultra"></canvas>
                <span class="pointer-events-none absolute left-3 top-3 rounded-full bg-zinc-950/80 px-3 py-1 text-[11px] font-bold text-orange-300">Apple Watch Ultra &amp; Series</span>
              </div>
              <div class="p-5">
                <h3 class="font-display text-lg font-extrabold text-zinc-950">Apple Watch Display, Glass &amp; Sensors</h3>
                <p class="mt-1 text-xs text-zinc-600">Front glass restoration, OLED panels, battery cells, Digital Crown &amp; water-resistance resealing.</p>
              </div>
            </div>

            <div class="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
              <div class="stage-3d-box stage-3d-orange-bg relative h-[520px] sm:h-[600px]">
                <canvas id="canvas-macbook" aria-label="Interactive 4D MacBook Pro"></canvas>
                <span class="pointer-events-none absolute left-3 top-3 rounded-full bg-zinc-950/80 px-3 py-1 text-[11px] font-bold text-orange-300">MacBook Pro / Air · Logic Board &amp; Display</span>
              </div>
              <div class="p-5">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-display text-lg font-extrabold text-zinc-950">MacBook Pro, Air, iMac &amp; Mini</h3>
                  <input id="sl-macbook" type="range" min="10" max="100" value="75" class="w-24 accent-red-600" title="Open/close MacBook lid">
                </div>
                <p class="mt-1 text-xs text-zinc-600">Retina displays, batteries, keyboards, USB-C power ICs &amp; liquid-spill logic board recovery.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 12. WHERE WE EXCEL + OUR PROCESS + SURPRISE #2: 32-POINT QC INSPECTOR -->
    <section class="ambient-warm border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Where We Excel</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">iPhone Display &amp; Back Glass <span class="text-brand-grad">Restored Right.</span></h2>
          <p class="mt-2 text-sm text-zinc-600">Every iPhone — from 6 to 18 Pro Max — restored with precision tools and OEM-grade panels.</p>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div class="card-sheen rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
            <span class="rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">Most Popular</span>
            <h3 class="mt-3 font-display text-lg font-extrabold text-zinc-950">Front Display</h3>
            <p class="mt-1 text-xs text-zinc-600">OEM-grade OLED with True Tone, fitted and calibrated for a clean, factory-like finish.</p>
            <div class="mt-3 text-xs font-bold text-emerald-700">● ~45 min while you wait</div>
          </div>
          <div class="card-sheen rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
            <span class="rounded-full bg-zinc-900 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">Pro Max Specialist</span>
            <h3 class="mt-3 font-display text-lg font-extrabold text-zinc-950">Back Glass</h3>
            <p class="mt-1 text-xs text-zinc-600">Laser-aligned factory-grade back glass, MagSafe-compatible with a seamless finish.</p>
            <div class="mt-3 text-xs font-bold text-emerald-700">● ~60 min while you wait</div>
          </div>
          <div class="card-sheen rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm">
            <span class="rounded-full bg-orange-600 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">Best Value</span>
            <h3 class="mt-3 font-display text-lg font-extrabold text-zinc-950">Screen + Back Combo</h3>
            <p class="mt-1 text-xs text-zinc-600">Both sides restored in one careful visit, with priority handling for Pro and Pro Max models.</p>
            <div class="mt-3 text-xs font-bold text-emerald-700">● Same day while you wait</div>
          </div>
        </div>

        <!-- Our Process + Interactive 32-Point QC Inspector -->
        <div class="mt-12 rounded-3xl border border-zinc-200 bg-white p-6 shadow-md">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Our Process · Precision at Every Step</div>
              <h3 class="font-display text-2xl font-extrabold text-zinc-950">Interactive 32-Point Quality Check Inspector</h3>
            </div>
            <button type="button" id="btn-run-qc" class="dock-quote-btn rounded-full px-5 py-2.5 text-xs font-extrabold text-white">▶ Run Live QC Check</button>
          </div>
          <div id="qc-grid" class="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div class="qc-item rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-zinc-700">01. True Tone Calibration</div>
            <div class="qc-item rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-zinc-700">02. Face ID &amp; Flood IR</div>
            <div class="qc-item rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-zinc-700">03. 120Hz ProMotion Touch</div>
            <div class="qc-item rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-zinc-700">04. MagSafe &amp; Qi Coil</div>
            <div class="qc-item rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-zinc-700">05. LiDAR &amp; OIS Cameras</div>
            <div class="qc-item rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-zinc-700">06. Battery Peak Current</div>
            <div class="qc-item rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-zinc-700">07. Earpiece, Mics &amp; Haptics</div>
            <div class="qc-item rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs font-semibold text-zinc-700">08. Water-Seal Gasket</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 13. EVERY REPAIR. ONE EXPERT TEAM (ALL 12 SERVICES) + ONLY THE BEST PARTS -->
    <section class="ambient-clean border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Repair Services</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Every Repair. <span class="text-brand-grad">One Expert Team.</span></h2>
        </div>

        <div id="services-grid" class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"></div>

        <!-- Only the Best Parts (Sleek Dark Hardware Grid) -->
        <div class="mt-12 rounded-3xl bg-zinc-950 p-6 text-white shadow-xl sm:p-8">
          <div class="text-center">
            <div class="font-mono-num text-[11px] font-bold uppercase tracking-widest text-orange-400">Quality Parts</div>
            <h3 class="mt-1 font-display text-2xl font-extrabold sm:text-3xl">Only the Best Parts for Your Device.</h3>
            <p class="mt-1 text-xs text-zinc-400">OEM-grade, precision-tested components inspected before installation.</p>
          </div>
          <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div class="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4"><div class="text-[10px] font-bold text-orange-400">OEM-GRADE TRUE TONE</div><div class="mt-1 font-bold text-sm">OLED Display Panel</div><div class="text-[11px] text-zinc-400">iPhone 11 – 18 Series</div></div>
            <div class="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4"><div class="text-[10px] font-bold text-emerald-400">TESTED CAPACITY CELLS</div><div class="mt-1 font-bold text-sm">Battery Cell</div><div class="text-[11px] text-zinc-400">iPhone, iPad, MacBook</div></div>
            <div class="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4"><div class="text-[10px] font-bold text-red-400">MAGSAFE COMPATIBLE</div><div class="mt-1 font-bold text-sm">Back Glass Panel</div><div class="text-[11px] text-zinc-400">Laser-aligned fit</div></div>
            <div class="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4"><div class="text-[10px] font-bold text-orange-400">OEM SENSOR ASSEMBLY</div><div class="mt-1 font-bold text-sm">Camera Module</div><div class="text-[11px] text-zinc-400">OIS &amp; LiDAR calibrated</div></div>
            <div class="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4"><div class="text-[10px] font-bold text-blue-400">PRECISION CONNECTOR</div><div class="mt-1 font-bold text-sm">Charging Port Flex</div><div class="text-[11px] text-zinc-400">Fast-charge &amp; data tested</div></div>
            <div class="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-4"><div class="text-[10px] font-bold text-purple-400">MICRO-SOLDERED IC</div><div class="mt-1 font-bold text-sm">Logic Board Components</div><div class="text-[11px] text-zinc-400">PMIC, NAND &amp; Baseband</div></div>
          </div>
        </div>
      </div>
    </section>

    <!-- 14. REPAIR TRIAGE + SOFTWARE & SIGNED RESTORE (STUDIO WARM GLOW) -->
    <section class="ambient-warm border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Repair Triage</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Not Sure What’s Wrong? <span class="text-brand-grad">Start Here.</span></h2>
        </div>

        <div class="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div class="rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm lg:col-span-7">
            <label for="triage-device" class="text-[11px] font-bold uppercase text-zinc-500">Your Device (All Apple Models)</label>
            <select id="triage-device" class="mt-1 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2.5 text-xs font-bold text-zinc-900 outline-none focus:border-red-600">
              <optgroup label="iPhone — All Models">
                <option>iPhone 18 Pro Max</option>
                <option>iPhone 18 Pro</option>
                <option>iPhone 18 Plus</option>
                <option>iPhone 18</option>
                <option>iPhone 17 Pro Max</option>
                <option>iPhone 17 Pro</option>
                <option>iPhone 17 Slim/Air</option>
                <option>iPhone 17 Plus</option>
                <option>iPhone 17</option>
                <option>iPhone 16 Pro Max</option>
                <option>iPhone 16 Pro</option>
                <option>iPhone 16 Plus</option>
                <option>iPhone 16</option>
                <option>iPhone 15 Pro Max</option>
                <option>iPhone 15 Pro</option>
                <option>iPhone 15 Plus</option>
                <option>iPhone 15</option>
                <option>iPhone 14 Pro Max</option>
                <option>iPhone 14 Pro</option>
                <option>iPhone 14 Plus</option>
                <option selected>iPhone 14</option>
                <option>iPhone 13 Pro Max</option>
                <option>iPhone 13 Pro</option>
                <option>iPhone 13 mini</option>
                <option>iPhone 13</option>
                <option>iPhone 12 Pro Max</option>
                <option>iPhone 12 Pro</option>
                <option>iPhone 12 mini</option>
                <option>iPhone 12</option>
                <option>iPhone 11 Pro Max</option>
                <option>iPhone 11 Pro</option>
                <option>iPhone 11</option>
                <option>iPhone XS Max</option>
                <option>iPhone XS</option>
                <option>iPhone XR</option>
                <option>iPhone X</option>
                <option>iPhone SE (3rd Gen)</option>
                <option>iPhone SE (2nd Gen)</option>
                <option>iPhone 8 Plus</option>
                <option>iPhone 8</option>
                <option>iPhone 7 Plus</option>
                <option>iPhone 7</option>
                <option>iPhone 6s Plus</option>
                <option>iPhone 6s</option>
                <option>iPhone 6 Plus</option>
                <option>iPhone 6</option>
              </optgroup>
              <optgroup label="iPad — All Models">
                <option>iPad Pro 13" M4</option>
                <option>iPad Pro 12.9"</option>
                <option>iPad Pro 11"</option>
                <option>iPad Air (M2 / M1)</option>
                <option>iPad 10th Gen</option>
                <option>iPad 9th Gen</option>
                <option>iPad Mini (6th / 7th Gen)</option>
              </optgroup>
              <optgroup label="Apple Watch — All Series">
                <option>Apple Watch Ultra 3</option>
                <option>Apple Watch Ultra 2</option>
                <option>Apple Watch Ultra</option>
                <option>Apple Watch Series 10</option>
                <option>Apple Watch Series 9</option>
                <option>Apple Watch Series 8</option>
                <option>Apple Watch Series 7</option>
                <option>Apple Watch SE 2</option>
              </optgroup>
              <optgroup label="Mac & MacBook">
                <option>MacBook Pro (M4 / M3 / M2 / M1)</option>
                <option>MacBook Air (M3 / M2 / M1)</option>
                <option>Mac mini</option>
                <option>iMac</option>
                <option>Mac Studio</option>
              </optgroup>
              <optgroup label="AirPods & iPod">
                <option>AirPods Pro (2nd Gen)</option>
                <option>AirPods Pro (1st Gen)</option>
                <option>AirPods (4th / 3rd Gen)</option>
                <option>AirPods Max</option>
                <option>iPod Touch 7th Gen</option>
                <option>iPod Touch 6th Gen</option>
                <option>iPod Classic</option>
              </optgroup>
            </select>
            <div class="mt-3 text-[11px] font-bold uppercase text-zinc-500">What's Happening?</div>
            <div id="triage-symptoms" class="mt-2 flex flex-wrap gap-2 text-xs font-semibold"></div>
          </div>
          <div class="flex flex-col justify-between rounded-3xl border border-orange-200 bg-white p-5 shadow-md lg:col-span-5">
            <div>
              <span class="rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-orange-800">Likely Service</span>
              <h3 id="triage-service" class="mt-2 font-display text-xl font-extrabold text-zinc-950">Front Display Replacement</h3>
              <div id="triage-price" class="price-breathe mt-2 font-mono-num text-3xl font-extrabold text-red-600">₹11,600</div>
              <div id="triage-alt" class="mt-1 text-xs font-semibold text-orange-700">Front Glass Restoration option: ₹5,500 if OLED is intact</div>
              <ul class="mt-3 space-y-1 text-xs text-zinc-600">
                <li>✓ Free diagnosis before any charge</li>
                <li>✓ 6 Months warranty · CRM invoice is your record</li>
                <li>✓ Zero-password privacy policy</li>
              </ul>
            </div>
            <a id="triage-wa-btn" href="https://wa.me/918660663776" target="_blank" rel="noopener noreferrer" class="dock-quote-btn mt-4 block w-full rounded-xl py-3 text-center text-xs font-extrabold text-white">Confirm on WhatsApp</a>
          </div>
        </div>

        <!-- Software & Signed Restore (Preserved Orange Glass Effect) -->
        <div class="mt-12 grid grid-cols-1 items-center gap-6 rounded-3xl border border-orange-200 bg-white p-6 shadow-md lg:grid-cols-12">
          <div class="lg:col-span-6">
            <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Software &amp; Signed Restore</div>
            <h3 class="mt-1 font-display text-2xl font-extrabold text-zinc-950 sm:text-3xl">Not Just Hardware — <span class="text-brand-grad">Your Data &amp; OS Too.</span></h3>
            <p class="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">A dedicated desk for operating systems, signed firmware restores, and board-level storage IC faults — handled under a strict zero-passcode-first process.</p>
            <div class="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold text-zinc-700">
              <span class="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5">iOS</span>
              <span class="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5">iPadOS</span>
              <span class="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5">macOS</span>
              <span class="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5">watchOS</span>
              <span class="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5">Firmware</span>
            </div>
          </div>
          <div class="studio-photo-frame relative h-56 rounded-2xl border-2 border-orange-300 bg-zinc-900 shadow-lg lg:col-span-6">
            <img loading="lazy" decoding="async" width="1400" height="620" src="/images/optimized/gallery/waiting-area.webp" alt="Software and Signed Restore Desk" class="h-full w-full object-cover object-center" onerror="this.src='/images/gallery/waiting-area.jpg'">
            <span class="studio-laser-hairline" aria-hidden="true"></span>
            <span class="absolute bottom-3 left-3 z-20 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-orange-800 shadow">Data-Safe First</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 15. COMPARISON + FOUR REASONS ₹1,00,000 + SURPRISE #3: 3D HOLOGRAPHIC WARRANTY CARD -->
    <section id="comparison" class="perf-text-zone laser-stage ambient-clean border-b border-zinc-100 py-12 sm:py-16"><span class="laser-line" aria-hidden="true"></span>
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">The Honest Comparison</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Red Apple vs <span class="text-brand-grad">Standard Brand Mail-In Centers</span></h2>
        </div>

        <div class="mt-7 overflow-x-auto rounded-3xl border border-zinc-200 bg-white shadow-sm">
          <table class="w-full min-w-[540px] text-left text-xs">
            <thead class="border-b border-zinc-200 bg-zinc-50 text-[11px] uppercase text-zinc-500">
              <tr>
                <th class="px-4 py-3">Feature</th>
                <th class="px-4 py-3 text-red-600">Red Apple Mobile Repair Store</th>
                <th class="px-4 py-3">Standard Brand Mail-In Center</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-zinc-100">
              <tr><td class="px-4 py-3 font-bold">Turnaround</td><td class="px-4 py-3 font-semibold text-emerald-700">Display ~60 min · battery ~45 min (typical)</td><td class="px-4 py-3 text-zinc-500">3–7 days leave-at-store</td></tr>
              <tr><td class="px-4 py-3 font-bold">Board-Level Repair</td><td class="px-4 py-3 font-semibold text-emerald-700">Micro-soldering &amp; chip-level fix</td><td class="px-4 py-3 text-zinc-500">Full unit replacement</td></tr>
              <tr><td class="px-4 py-3 font-bold">Doorstep Pickup</td><td class="px-4 py-3 font-semibold text-emerald-700">24/7 pickup &amp; drop; free for eligible repairs above ₹2,999</td><td class="px-4 py-3 text-zinc-500">Not available</td></tr>
              <tr><td class="px-4 py-3 font-bold">Data Privacy</td><td class="px-4 py-3 font-semibold text-emerald-700">Sealed Zero-Passcode Workflow</td><td class="px-4 py-3 text-zinc-500">Standard service policies vary</td></tr>
              <tr><td class="px-4 py-3 font-bold">Warranty</td><td class="px-4 py-3 font-semibold text-emerald-700">6 Months Hardware Warranty on Covered Repairs</td><td class="px-4 py-3 text-zinc-500">Standard service warranty</td></tr>
            </tbody>
          </table>
        </div>
        <p class="mt-2.5 text-center text-[11px] text-zinc-500">Apple is a trademark of Apple Inc. Red Apple is an independent repair service and is not affiliated with, authorised by, or endorsed by Apple Inc.</p>

        <!-- Four Reasons People Hand Us a Phone Worth ₹1,00,000 + Surprise #3 Holographic Warranty Card -->
        <div class="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">The Standard</div>
            <h3 class="mt-1 font-display text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">Four Reasons People Hand Us a Phone Worth <span class="quote-color-shift">₹1,00,000</span></h3>
            <p class="mt-2 text-xs leading-relaxed text-zinc-600">Every repair shop says they are careful. These are the four things we can actually prove — and why other shops quietly send us their board-level work.</p>
            <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div class="card-sheen rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                <div class="text-[11px] font-black tracking-tight text-red-600">01 · BOARD-LEVEL</div>
                <div class="mt-1 font-display text-sm font-black tracking-tight text-zinc-950">Board-Level, Not Part-Swapping</div>
                <p class="mt-1 text-[11px] text-zinc-600">We micro-solder at component level under stereo microscopes instead of writing off logic boards.</p>
              </div>
              <div class="card-sheen rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                <div class="text-[11px] font-black tracking-tight text-orange-600">02 · FIXED QUOTE</div>
                <div class="mt-1 font-display text-sm font-black tracking-tight text-zinc-950">One Price, Quoted Before Opening</div>
                <p class="mt-1 text-[11px] text-zinc-600">Written estimate before any screw comes out. Nothing added to the bill after work is done.</p>
              </div>
              <div class="card-sheen rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                <div class="text-[11px] font-black tracking-tight text-red-600">03 · SAME-DAY</div>
                <div class="mt-1 font-display text-sm font-black tracking-tight text-zinc-950">Same-Day, Because You Need It</div>
                <p class="mt-1 text-[11px] text-zinc-600">Display replacement ~60 min · battery replacement ~45 min, subject to diagnosis and parts; 24/7 pickup requests.</p>
              </div>
              <div class="card-sheen rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                <div class="text-[11px] font-black tracking-tight text-emerald-700">04 · FULL TRANSPARENCY</div>
                <div class="mt-1 font-display text-sm font-black tracking-tight text-zinc-950">You Watch the Whole Repair</div>
                <p class="mt-1 text-[11px] text-zinc-600">CRM WhatsApp updates at every stage with strict Zero-Password Privacy.</p>
              </div>
            </div>
          </div>

          <!-- Surprise #3: Interactive 4D-Tilt Holographic 6 Months CRM Warranty Card -->
          <div class="lg:col-span-5">
            <div id="holo-warranty" class="holo-card relative overflow-hidden rounded-3xl border border-orange-500/40 p-6 text-white shadow-2xl">
              <div class="holo-glare"></div>
              <div class="relative z-10 flex items-center justify-between">
                <span class="font-mono-num text-[10px] font-bold uppercase tracking-widest text-orange-300">RED APPLE · CRM VERIFIED</span>
                <span class="rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] font-bold shadow">6 Months</span>
              </div>
              <div class="relative z-10 mt-5 font-display text-2xl font-black tracking-tight">Written Repair Warranty</div>
              <p id="holo-device-line" class="relative z-10 mt-1 text-xs text-zinc-200">iPhone 17 Pro Max · Front Glass &amp; OLED Coverage — Linked to your Halasuru CRM Job ID &amp; serial-tracked part record.</p>
              <div class="relative z-10 mt-4 flex items-center justify-between rounded-xl bg-black/30 px-3 py-2 font-mono-num text-[11px] text-orange-200">
                <span id="holo-job-id">JOB ID: RA-2048-CERT</span>
                <span class="text-emerald-300">✓ 32-PT QC PASSED</span>
              </div>
              <div class="relative z-10 mt-3 flex items-center justify-between text-[10px] text-zinc-400">
                <span>Halasuru · Bengaluru</span>
                <span>Excludes physical/liquid &amp; board work</span>
              </div>
            </div>
            <div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div class="flex gap-1.5">
                <button type="button" data-wcard="RA-2048-CERT|iPhone 17 Pro Max · Front Glass & OLED Coverage" class="wcard-btn rounded-full bg-zinc-900 px-2.5 py-1 font-bold text-white">Display</button>
                <button type="button" data-wcard="RA-2051-CERT|iPhone 16 Pro Max · TBK-958 Cold UV Back Glass" class="wcard-btn rounded-full border border-zinc-300 bg-white px-2.5 py-1 font-bold text-zinc-700">Back Glass</button>
                <button type="button" data-wcard="RA-2064-CERT|MacBook Pro M3 · Battery & Port Service" class="wcard-btn rounded-full border border-zinc-300 bg-white px-2.5 py-1 font-bold text-zinc-700">MacBook</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 16. CUSTOMER REVIEWS (STATIC TRUST PANEL) -->
    <section id="reviews" class="ambient-warm border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="flex flex-col items-center text-center">
          <div class="logo-laser relative mb-5 flex h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96 items-center justify-center rounded-3xl border border-red-200 bg-white p-2 shadow-xl">
            <span class="aura-ring"></span>
            <span class="aura-ring aura-ring-2"></span>
            <img loading="lazy" decoding="async" width="512" height="512" src="/icon-512.png" srcset="/images/optimized/brandmark-96.webp 96w, /images/optimized/brandmark-320.webp 320w" sizes="320px" alt="Red Apple Original Logo" class="relative z-10 h-[94%] w-[94%] object-contain" onerror="this.src='/logo.png'">
          </div>
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Reviews · Apple Device Repairs, Perfected.</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Trusted by <span class="text-brand-grad">Halasuru &amp; Bengaluru.</span></h2>
          <div class="mt-3 inline-flex items-center gap-3 rounded-2xl border border-amber-200 bg-white px-5 py-3 shadow-sm">
            <span class="font-display text-3xl font-extrabold text-zinc-950 font-mono-num">4.9</span>
            <div class="text-left text-xs">
              <div class="font-bold text-amber-700">★★★★★</div>
              <div class="font-bold text-zinc-800">1,107 Verified Google Reviews</div>
            </div>
          </div>
        </div>

        <div class="mt-7 py-2">
          <div class="marquee-track grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div class="reveal-up rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"><div class="text-xs font-extrabold text-red-600">Verified Rating 4.9 / 5</div><p class="mt-1 text-xs text-zinc-600">Our public Google rating, shown exactly as Google displays it.</p></div>
            <div class="reveal-up rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"><div class="text-xs font-extrabold text-orange-600">1,107 Google Reviews</div><p class="mt-1 text-xs text-zinc-600">Genuine customer feedback live on our Google Business Profile.</p></div>
            <div class="reveal-up rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"><div class="text-xs font-extrabold text-emerald-700">Owner-confirmed Halasuru Address</div><p class="mt-1 text-xs text-zinc-600">Metro Pillar No. 125, No. 38, next to Vignesh Dresses, opposite Bhadra Landmark.</p></div>
            <div class="reveal-up rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"><div class="text-xs font-extrabold text-zinc-900">Reviews Stay at Source</div><p class="mt-1 text-xs text-zinc-600">We never invent, stage or edit testimonials on this site.</p></div>
            
          </div>
        </div>
      </div>
    </section>

    <!-- 17. FAQ — ALL 16 POLICY QUESTIONS -->
    <section id="faq" class="ambient-clean border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-4xl px-4 sm:px-6">
        <div class="text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">FAQ</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Questions? <span class="text-brand-grad">Answered.</span></h2>
          <p class="mt-1 text-xs text-zinc-600">Straight answers on warranty, claims, WhatsApp updates and pickup.</p>
        </div>
        <div id="faq-list" class="mt-7 space-y-2.5"></div>
      </div>
    </section>

    <!-- 19. LARGE HALASURU GOOGLE MAPS EMBED (#halasuru-map) -->
    <section id="halasuru-map" class="ambient-warm border-b border-zinc-100 py-12 sm:py-16">
      <div class="mx-auto max-w-6xl px-4 sm:px-6">
        <div class="text-center">
          <div class="kicker-shift font-mono-num text-[11px] font-bold uppercase tracking-widest">Visit Us</div>
          <h2 class="heading-breathe mt-1 font-display text-3xl font-black text-zinc-950 sm:text-4xl">Easy to Reach. <span class="text-brand-grad">Right in Halasuru.</span></h2>
          <p class="mx-auto mt-2 max-w-2xl p-0 text-center text-sm text-zinc-600" style="text-indent:0;">${SITE.address}.</p>
        </div>

        <div class="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div class="overflow-hidden rounded-3xl border-2 border-orange-200 bg-white shadow-md lg:col-span-7">
            <iframe
              title="Red Apple Mobile Repair Halasuru Bengaluru Google Map"
              src="${SITE.mapsEmbed.replace(/&/g, "&amp;")}"
              class="h-[360px] w-full border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
          <div class="flex flex-col justify-between rounded-3xl border border-zinc-200 bg-white p-6 shadow-md lg:col-span-5">
            <div class="space-y-3 text-xs">
              <span class="inline-block rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-800">✓ Google Business Profile &amp; Maps · 4.9 (1,107)</span>
              <div class="rounded-xl border p-2.5 border-orange-100 bg-orange-50/70 text-red-700"><strong>Address:</strong><div class="text-zinc-700">${SITE.address}</div></div>
              <div class="rounded-xl border p-2.5 border-red-100 bg-red-50/60 text-red-700"><strong>Timings:</strong><div class="text-zinc-700">10 AM – 12 AM midnight (Open all 7 days)</div></div>
              <div class="rounded-xl border p-2.5 border-emerald-100 bg-emerald-50/70 text-emerald-700"><strong>Metro:</strong><div class="text-zinc-700">Halasuru Metro — 1 min walk</div></div>
              <div class="rounded-xl border p-2.5 border-amber-100 bg-amber-50/70 text-amber-700"><strong>Pickup &amp; Drop:</strong><div class="text-zinc-700">Free across Bengaluru (24/7)</div></div>
            </div>
            <div class="mt-5 flex flex-wrap gap-2.5">
              <a href="${SITE.mapsUrl}" target="_blank" rel="noopener noreferrer" class="dock-quote-btn flex-1 rounded-xl py-3 text-center text-xs font-extrabold text-white">Get Directions</a>
              <a href="https://wa.me/918660663776" target="_blank" rel="noopener noreferrer" class="dock-wa-btn flex-1 rounded-xl py-3 text-center text-xs font-extrabold text-white">WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 19. FINAL CTA -->
    <section class="border-t border-red-200 bg-[#F7F3EE] py-12 text-center text-zinc-900">
      <div class="mx-auto max-w-3xl px-4">
        <div class="font-mono-num text-[11px] font-bold uppercase tracking-widest text-orange-600">Apple Repair · Halasuru, Bengaluru</div>
        <h2 class="heading-breathe mt-2 font-display text-3xl font-black sm:text-4xl">Your Apple Device, <span class="text-brand-grad">Fixed Right.</span></h2>
        <p class="mt-2 text-xs text-zinc-600 sm:text-sm">Tell us the device and the fault. We'll send a fixed estimate and a convenient slot — usually within minutes. Apple Device Repairs, Perfected.</p>
        <div class="mt-5 flex flex-wrap justify-center gap-3">
          <a href="#estimate" class="dock-quote-btn rounded-full px-6 py-3 text-xs font-extrabold text-white">Get Instant Estimate</a>
          <a href="tel:+918660663776" class="rounded-full border border-zinc-700 bg-zinc-900 px-6 py-3 font-mono-num text-xs font-bold text-white hover:border-orange-500">+91 86606 63776</a>
        </div>
      </div>
    </section>
  </main>

  <!-- 20. COMPLETE 4-COLUMN FOOTER WITH ENLARGED STORE PHOTO, SOCIAL/DIRECTORY HUB & TRACKED PIXEL FORGE CREDIT -->
  <footer id="footer-contact" class="premium-footer footer-light-modern mb-0 pb-[66px] lg:pb-4 text-xs text-zinc-600">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <!-- Enlarged Real Store Photo Banner -->
      <div class="mb-8 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50 p-4 sm:p-5 lg:grid-cols-12">
        <div class="studio-photo-frame h-64 overflow-hidden rounded-2xl bg-zinc-900 lg:col-span-5 sm:h-72">
          <img loading="lazy" decoding="async" width="1600" height="1200" src="/images/optimized/gallery/store-glass-front.webp" srcset="/images/optimized/responsive/store-glass-front-480.webp 480w, /images/optimized/responsive/store-glass-front-640.webp 640w, /images/optimized/responsive/store-glass-front-960.webp 960w" sizes="(min-width: 1024px) 658px, (min-width: 640px) 50vw, 100vw" alt="Red Apple Mobile Repair storefront in Halasuru, Bengaluru" class="aspect-square h-full w-full object-cover object-center" onerror="this.src='/images/gallery/store-glass-front.webp'">
          <span class="studio-laser-hairline" aria-hidden="true"></span>
        </div>
        <div class="lg:col-span-7">
          <div class="font-display text-lg font-extrabold"><span class="text-zinc-950">Red Apple</span> <span class="text-red-600">Mobile Repairs</span></div>
          <p class="mt-1 leading-relaxed text-zinc-600">Apple repairs, perfected. The independent Apple repair specialist in Halasuru, Bengaluru — iPhone, iPad, Watch, AirPods, Mac &amp; MacBook, hardware, software and board-level storage IC repair. Halasuru · open 10 AM – 12 AM.</p>
          <p class="mt-2 leading-relaxed text-zinc-600">Store Open 10 AM – 12 AM Midnight, All 7 Days. Customer Assistance on WhatsApp 24/7. Walk-ins Welcome.</p>
          <div class="mt-3 flex flex-nowrap flex-wrap gap-1 text-[10px] font-bold sm:gap-1.5">
            <a href="${SITE.facebookUrl}" target="_blank" rel="noopener noreferrer" class="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-blue-700 hover:bg-blue-100">Facebook</a>
            <a href="${SITE.instagramUrl}" target="_blank" rel="noopener noreferrer" class="rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-orange-700 hover:bg-orange-100">Instagram</a>
            <a href="https://youtube.com/@redmobilerepairinginstitute340" target="_blank" rel="noopener noreferrer" class="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-red-700 hover:bg-red-100">YouTube</a>
            <a href="#halasuru-map" class="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">Google Maps</a>
            <a href="https://share.google/Md28q8mNSzq3tA4bW" target="_blank" rel="noopener noreferrer" class="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-amber-800">JustDial</a>
            <a href="https://share.google/B6bJqzYHRkMOXYNwz" target="_blank" rel="noopener noreferrer" class="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700">Namma Directory</a>
            <a href="https://share.google/8NXiSWoPN4wJKR5et" target="_blank" rel="noopener noreferrer" class="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-1 text-purple-700">magicpin</a>
            <a href="https://share.google/B8QdSD7l1QrMrOyfs" target="_blank" rel="noopener noreferrer" class="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-sky-700">LinkedIn</a>
            <a href="${SITE.appleMapsUrl}" target="_blank" rel="noopener noreferrer" class="rounded-full border border-zinc-300 bg-white px-2.5 py-1 text-zinc-800">Apple Maps</a>
          </div>
        </div>
      </div>

      <!-- 4 Footer Columns — left-aligned, v11 light editorial theme -->
      <div class="footer-light-cols grid grid-cols-1 gap-6 pb-8 text-left sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div class="footer-light-heading font-display text-xs font-extrabold uppercase text-zinc-950">Services</div>
          <ul class="mt-2.5 space-y-1.5">
            <li><a href="#estimate" class="footer-light-link hover:text-red-600">iPhone Repair — All Models</a></li>
            <li><a href="#estimate" class="footer-light-link hover:text-red-600">iPhone Display Replacement</a></li>
            <li><a href="#glass-lab" class="footer-light-link hover:text-red-600">Front Glass Restoration</a></li>
            <li><a href="#tbk-machines" class="footer-light-link hover:text-red-600">iPhone Back Glass Replacement</a></li>
            <li><a href="#ecosystem-3d" class="footer-light-link hover:text-red-600">iPad, Watch &amp; AirPods Repair</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-light-heading font-display text-xs font-extrabold uppercase text-zinc-950">Company</div>
          <ul class="mt-2.5 space-y-1.5">
            <li><a href="#estimate" class="footer-light-link hover:text-red-600">Get a Quote</a></li>
            <li><a href="#paired-crm" class="footer-light-link hover:text-red-600">Repair Status (CRM)</a></li>
            <li><a href="#halasuru-map" class="footer-light-link hover:text-red-600">Contact &amp; Halasuru Map</a></li>
            <li><a href="#faq" class="footer-light-link hover:text-red-600">FAQ</a></li>
            <li><a href="#reviews" class="footer-light-link hover:text-red-600">Google Reviews</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-light-heading font-display text-xs font-extrabold uppercase text-zinc-950">Legal</div>
          <ul class="mt-2.5 space-y-1.5">
            <li><a href="/privacy" class="footer-light-link hover:text-red-600">Privacy Policy</a></li>
            <li><a href="/terms" class="footer-light-link hover:text-red-600">Terms of Service</a></li>
            <li><a href="/refund-policy" class="footer-light-link hover:text-red-600">Refund &amp; 6 Months Warranty</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-light-heading font-display text-xs font-extrabold uppercase text-zinc-950">Contact</div>
          <ul class="mt-2.5 space-y-1.5">
            <li><button id="copy-address" data-copy-address="${SITE.address}" type="button" class="footer-light-link m-0 p-0 text-left hover:underline hover:text-red-600" style="text-indent:0;">${SITE.address}</button><span id="address-copied" class="ml-1.5 hidden text-[9px] font-semibold text-emerald-600">✓ copied</span></li>
            <li class="footer-light-hours font-semibold text-zinc-900">10 AM – 12 AM (All 7 Days)</li>
            <li><a href="tel:+918660663776" class="footer-light-link font-mono-num font-bold text-red-600">+91 86606 63776</a></li>
            <li><a href="https://youtube.com/@redmobilerepairinginstitute340" target="_blank" rel="noopener noreferrer" class="footer-light-link">YouTube Channel</a></li>
            <li><a href="mailto:support@redmobilerepair.in" aria-label="Email Red Apple Mobile Repair" class="footer-light-link text-xs break-words font-semibold text-red-600">support@redmobilerepair.in</a></li>
          </ul>
        </div>
      </div>

      <!-- Bottom Independent Disclaimer + ONLY Tracked Pixel Forge Studio Credit — anchored near footer bottom edge -->
      <div class="footer-bottom-edge-bar mb-0 border-t border-zinc-200 py-5 text-center">
        <p class="footer-light-sub text-[11px] text-zinc-500">© 2026 Red Apple · Halasuru, Bengaluru 560008 · Independent Apple repair studio — not affiliated with Apple Inc. Apple is a trademark of Apple Inc.</p>
        <div class="mt-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
          <a href="https://wa.me/919620024812?text=The%20Pixel%20Forge%20Studio%2C%20I%20would%20like%20to%20discuss%20a%20Business%20Build.%20I%20came%20via%20redmobilerepair.in%20website%20that%20you%20have%20build." target="_blank" rel="noopener noreferrer" class="footer-light-link font-display text-xs font-extrabold text-zinc-950 hover:text-red-600">
            Developed by The Pixel Forge Studio · 96200 24812
          </a>
          <div class="footer-light-sub mt-0.5 text-[11px] text-zinc-600">Contact Us for your Business Build — Website · App · CRM · AI Integration &amp; All Business Management.</div>
        </div>
      </div>
    </div>
  </footer>

  <!-- SLEEK MATTE CHARCOAL FLOATING ACTION DOCK (Get Estimate · WhatsApp · Call) + RIGHT AI BENCH BUTTON -->
  <div class="floating-dock fixed bottom-4 left-1/2 z-40 flex items-center gap-2 rounded-2xl border border-zinc-200/90 bg-white p-1.5 shadow-2xl">
    <a href="#estimate" class="dock-dark-btn dock-estimate-action inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold active:scale-95">
      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
      <span>Get Estimate</span>
    </a>
    <a href="https://wa.me/918660663776" target="_blank" rel="noopener noreferrer" class="dock-dark-btn dock-whatsapp-action inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold active:scale-95">
      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      <span>WhatsApp</span>
    </a>
    <a href="tel:+918660663776" aria-label="Call Red Apple Lab" class="dock-dark-btn dock-call-action inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl px-2 text-[10px] font-extrabold active:scale-95">
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      <span>Call Now</span>
    </a>
    <button type="button" id="btn-open-ai" aria-label="Open Red Apple AI Bench Chat" title="Red Apple AI Bench" class="ai-launcher dock-dark-btn inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/50 shadow-lg active:scale-95">
      <svg class="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="4"/><path d="M12 8V4H8"/><circle cx="9" cy="14" r="1.2" fill="currentColor"/><circle cx="15" cy="14" r="1.2" fill="currentColor"/></svg>
    </button>
  </div>

  <!-- Surprise: Non-Annoying 10-Second Auto-Dismiss AI Concierge Toast (Triggers after 3 mins active browsing or manual preview) -->
  <div id="ai-auto-toast" class="fixed bottom-[96px] right-4 z-40 hidden w-72 rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-2xl">
    <div class="flex items-start justify-between gap-2">
      <div>
        <div class="text-xs font-extrabold text-zinc-950">Need a fixed Apple repair quote?</div>
        <p class="mt-0.5 text-[11px] text-zinc-600">Ask Red Apple AI Bench for instant published prices or a Halasuru slot.</p>
      </div>
      <button type="button" id="btn-dismiss-toast" class="text-xs font-bold text-zinc-400 hover:text-zinc-900">✕</button>
    </div>
    <div class="mt-2.5 flex items-center justify-between">
      <button type="button" id="btn-toast-open-ai" class="dock-quote-btn rounded-full px-3 py-1 text-[11px] font-bold text-white">Open AI Bench →</button>
      <span id="toast-countdown" class="font-mono-num text-[10px] font-bold text-zinc-400">Auto-hides in 10s</span>
    </div>
  </div>

  <!-- UPGRADED AI BENCH CONCIERGE DRAWER (FULL MANUAL TEXT CHAT + SMART REPLIES + WHATSAPP HANDOFF) -->
  <div id="ai-drawer" class="fixed bottom-[148px] right-4 z-50 hidden w-[360px] max-w-[94vw] flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl">
    <div class="dock-ai-header flex items-center justify-between px-4 py-3.5 text-white">
      <div class="flex items-center gap-2.5">
        <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20 text-sm font-extrabold">✦</span>
        <div>
          <div class="text-xs font-extrabold leading-tight">Red Apple AI Bench</div>
          <div class="flex items-center gap-1.5 text-[10px] text-white/85"><span class="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300"></span>Online · Halasuru Specialist Assistant</div>
        </div>
      </div>
      <div class="flex items-center gap-1.5">
        <button type="button" id="btn-clear-ai" class="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-white/25">Reset</button>
        <button type="button" id="btn-close-ai" class="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white hover:bg-white/25">✕</button>
      </div>
    </div>

    <div id="ai-messages" class="flex max-h-72 flex-col gap-2.5 overflow-y-auto bg-zinc-50 p-3.5 text-xs">
      <div class="rounded-2xl rounded-tl-sm border border-zinc-200 bg-white p-3 text-zinc-700 shadow-sm">
        <strong>Hi! I'm Red Apple AI Bench.</strong> Type any Apple model or repair question below (e.g. <em>"iPhone 16 Pro glass price"</em>, <em>"motherboard cost"</em>, or <em>"warranty"</em>).
      </div>
    </div>

    <div class="border-t border-zinc-200 bg-white px-3 pt-2.5">
      <div class="mb-2 relative"><input id="ai-typing-input" type="text" data-lpignore="true" autocomplete="off" placeholder="Type your first message…" class="w-full rounded-xl border border-red-300 bg-white px-3.5 py-3 pr-22 text-[11px] font-bold placeholder:text-zinc-400 shadow-sm focus:border-red-600 focus:shadow-[0_0_0_3px_rgba(220,38,38,0.1)]" /><button id="ai-typing-send" type="button" class="absolute inset-y-1 right-1 rounded-xl bg-red-600 px-3 text-[10px] font-extrabold text-white shadow-sm transition hover:bg-red-700">Ask AI →</button></div>
      <div class="mb-2 flex items-center gap-2">
        <button type="button" id="ai-voice-button" aria-label="Dictate a message" aria-pressed="false" class="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-300 bg-zinc-50 px-2.5 text-[10px] font-bold text-zinc-700 hover:border-red-300">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/></svg>Mic
        </button>
        <label class="sr-only" for="ai-voice-language">Choose voice input language</label><select id="ai-voice-language" aria-label="Voice input language" class="h-8 min-w-0 rounded-lg border border-zinc-300 bg-white px-2 text-[10px] font-semibold text-zinc-700">
          <option value="en-IN">English</option>
          <option value="hi-IN">हिन्दी</option>
          <option value="kn-IN">ಕನ್ನಡ</option>
        </select>
        <button type="button" id="ai-speak-last" aria-label="Read latest AI reply aloud" disabled class="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-300 bg-zinc-50 px-2.5 text-[10px] font-bold text-zinc-700 disabled:opacity-40">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/></svg>Listen
        </button>
        <span id="ai-voice-status" class="min-w-0 flex-1 text-[9px] leading-tight text-zinc-500" aria-live="polite">Optional voice input · review dictation before sending</span>
      </div>
      <div class="mb-2 flex items-center gap-2">
        <input id="ai-photo-input" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden />
        <button type="button" id="btn-ai-photo" class="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-[10px] font-bold text-zinc-700 hover:border-red-300">＋ Add photo</button>
        <span id="ai-photo-status" class="min-w-0 text-[10px] text-zinc-500" aria-live="polite">Attach up to 3 repair photos</span>
      </div>
      <div id="ai-photo-preview" class="ai-photo-preview hidden" aria-live="polite"></div>
      <div id="ai-photo-consent-wrap" class="ai-photo-consent hidden"><label for="ai-photo-consent"><input id="ai-photo-consent" type="checkbox" class="mr-2 h-4 w-4 accent-red-600" />I agree to send this device photo through Red Apple AI Bench (Google Gemini) for image analysis. Google Gemini processes the image for this reply. On free-tier processing, submitted prompts and images may be used by that service to improve its products. Upload device-only photos. Do not include names, phone numbers, passcodes, Apple IDs, or other personal or sensitive information.</label></div>
      
      <div id="ai-triage" class="grid grid-cols-3 gap-1.5 pb-2">
        <label class="sr-only" for="ai-device">Choose device for AI repair assistant</label><select id="ai-device" aria-label="Device" class="rounded-xl border border-zinc-300 bg-zinc-50 px-1.5 py-2 text-[10px] font-bold text-zinc-800 outline-none focus:border-red-600">
          <option value="">Device</option>
          <option value="iPhone">iPhone</option>
          <option value="iPad">iPad</option>
          <option value="MacBook">MacBook</option>
          <option value="Apple Watch">Apple Watch</option>
          <option value="AirPods">AirPods</option>
        </select>
        <label class="sr-only" for="ai-model">Choose model for AI repair assistant</label><select id="ai-model" aria-label="Model" disabled class="rounded-xl border border-zinc-300 bg-zinc-50 px-1.5 py-2 text-[10px] font-bold text-zinc-800 outline-none focus:border-red-600">
          <option value="">Model</option>
        </select>
        <label class="sr-only" for="ai-issue">Choose repair issue for AI assistant</label><select id="ai-issue" aria-label="Issue" class="rounded-xl border border-zinc-300 bg-zinc-50 px-1.5 py-2 text-[10px] font-bold text-zinc-800 outline-none focus:border-red-600">
          <option value="">Issue</option>
          <option>Front Glass Restoration (Keep OLED)</option>
          <option>Front Display Replacement</option>
          <option>Back Glass (TBK-958 Laser)</option>
          <option>Battery Replacement</option>
          <option>Motherboard / IC Repair</option>
          <option>Camera / Port / Water Damage</option>
          <option>Warranty / Policy</option>
        </select>
      </div>
      <div class="flex items-center gap-1.5 pb-3">
        <button type="button" id="btn-ai-price" class="dock-quote-btn flex-1 rounded-xl py-2 text-[10px] font-extrabold text-white">Ask AI &amp; Get Price</button>
        <a id="ai-wa-handoff" href="https://wa.me/918660663776" target="_blank" rel="noopener noreferrer" class="shrink-0 rounded-xl bg-emerald-600 px-2.5 py-2 text-[10px] font-extrabold text-white">WhatsApp →</a>
      </div>

    </div>
  </div>



  <!-- Web Tour — the only retained floating utility -->
  <div id="tour-dock" class="fixed bottom-3 left-2 z-40 flex items-center">
    <div class="flex items-center gap-2">
      <button type="button" id="tour-start" aria-label="Start Web Tour" title="Web Tour" aria-pressed="false" class="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 shadow-lg shadow-red-950/10 transition-transform active:scale-95 hover:border-red-400 hover:bg-red-50">
        <svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.6 5.1-5.1 2.6 2.6-5.1 5.1-2.6Z"/><path d="M12 3v1M21 12h-1M12 21v-1M3 12h1"/></svg>
      </button>
      <span id="web-tour-progress" class="web-tour-progress" aria-live="polite"></span>
    </div>
  </div>
  </div>`;