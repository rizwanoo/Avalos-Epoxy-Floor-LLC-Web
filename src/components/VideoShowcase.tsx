import { Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { OFFICIAL_LINKS, VIDEO_FEATURES } from '../data/brandData';
import { HardCta } from './HardCta';

export function VideoShowcase() {
  const [activeTab, setActiveTab] = useState<'tiktok' | 'facebook' | 'instagram'>('tiktok');

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://www.tiktok.com/embed.js"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.tiktok.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const currentFeature =
    VIDEO_FEATURES.find((item) => item.id === activeTab) || VIDEO_FEATURES[0];

  return (
    <section
      id="videos"
      aria-labelledby="video-showcase-heading"
      className="bg-[#0D1520] text-white py-20 md:py-28 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#E5C17B] mb-3">
              Official Video Showcase &middot; Live Installations
            </p>
            <h2
              id="video-showcase-heading"
              className="font-display font-black text-4xl sm:text-5xl lg:text-[3.75rem] uppercase leading-[0.95] tracking-tight"
            >
              Watch Avalos Transform Real Concrete.
            </h2>
          </div>

          {/* Interactive Video Channel Switcher */}
          <div className="flex flex-wrap items-center gap-2.5">
            {VIDEO_FEATURES.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-5 py-3 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-[#2563EB] text-white shadow-[0_10px_25px_-6px_rgba(37,99,235,0.6)]'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Split Theater: Left Feature Info + Right Embedded Official Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 bg-[#162233] rounded-2xl p-7 sm:p-10 border border-white/10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E5C17B]">
                {currentFeature.handle}
              </span>
              <h3 className="font-display font-black text-3xl sm:text-4xl uppercase leading-[0.98] tracking-tight mt-3 text-white">
                {currentFeature.headline}
              </h3>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                {currentFeature.description}
              </p>

              <div className="mt-8 pt-6 border-t border-white/15">
                <span className="block text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400 mb-3">
                  Featured In These Videos
                </span>
                <ul className="space-y-2.5 text-sm font-semibold text-white">
                  {currentFeature.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5C17B] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <HardCta href={currentFeature.url} external tone="gold" size="md">
                {currentFeature.ctaLabel}
              </HardCta>
              <HardCta href={OFFICIAL_LINKS.whatsapp} external tone="glass" size="md">
                Request Quote
              </HardCta>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white text-[#0D1520] rounded-2xl p-4 sm:p-6 overflow-hidden flex flex-col justify-between">
            {activeTab === 'tiktok' && (
              <div className="w-full">
                <div className="flex items-center justify-between gap-4 pb-3 mb-3 border-b border-slate-200">
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2563EB]">
                    Official TikTok Video Stream &middot; @rjoseavalos
                  </span>
                  <a
                    href={OFFICIAL_LINKS.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-[#0D1520] hover:text-[#2563EB]"
                  >
                    Open App &rarr;
                  </a>
                </div>
                <div className="min-h-[420px] w-full overflow-x-auto">
                  <blockquote
                    className="tiktok-embed"
                    cite={OFFICIAL_LINKS.tiktok}
                    data-unique-id="rjoseavalos"
                    data-embed-from="oembed"
                    data-embed-type="creator"
                    style={{ maxWidth: '100%', minWidth: '288px', margin: 0 }}
                  >
                    <section>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={`${OFFICIAL_LINKS.tiktok}?refer=creator_embed`}
                      >
                        @rjoseavalos
                      </a>
                    </section>
                  </blockquote>
                </div>
              </div>
            )}

            {activeTab === 'facebook' && (
              <div className="w-full flex flex-col h-full">
                <div className="flex items-center justify-between gap-4 pb-3 mb-3 border-b border-slate-200">
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#2563EB]">
                    Official Facebook Video &amp; Project Timeline
                  </span>
                  <a
                    href={OFFICIAL_LINKS.facebookVideos}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold uppercase tracking-wider text-[#0D1520] hover:text-[#2563EB]"
                  >
                    All Videos &rarr;
                  </a>
                </div>
                <iframe
                  title="Avalos Epoxy Floor Official Facebook Video Timeline"
                  src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2F477829875422227&tabs=timeline&width=500&height=430&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=false"
                  width="100%"
                  height="430"
                  className="w-full border-0 overflow-hidden rounded-xl bg-slate-50"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  loading="lazy"
                />
              </div>
            )}

            {activeTab === 'instagram' && (
              <div className="w-full flex flex-col justify-between h-full min-h-[420px] bg-gradient-to-br from-[#0D1520] via-[#1B2B42] to-[#2563EB] text-white rounded-xl p-8 sm:p-12">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E5C17B]">
                    Verified Profile &middot; 98+ Posts
                  </span>
                  <h3 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight mt-4">
                    @expoxyflooravalos Reels
                  </h3>
                  <p className="mt-4 text-base text-slate-200 max-w-xl leading-relaxed">
                    Instagram restricts third-party iframe embeds to logged-in users.
                    Tap below to launch Avalos Epoxy Floor&rsquo;s official Reels feed
                    directly in Instagram and see every completed garage and quartz slab.
                  </p>
                </div>

                <div className="pt-8 flex flex-wrap gap-4">
                  <HardCta
                    href={OFFICIAL_LINKS.instagramReels}
                    external
                    tone="gold"
                    size="lg"
                  >
                    Watch Instagram Reels
                  </HardCta>
                  <HardCta
                    href={OFFICIAL_LINKS.instagram}
                    external
                    tone="light"
                    size="lg"
                  >
                    View Full Profile
                  </HardCta>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
