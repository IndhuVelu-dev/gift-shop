"use client";
import Image from 'next/image';
import Link from 'next/link';

export default function AboutUs() {
  const storyPoints = [
    {
      year: '2018',
      title: 'The Beginning',
      text:
        'The Gifted was founded with a vision to create a haven for unique and meaningful gifts.',
    },
    {
      year: '2020',
      title: 'Expansion',
      text:
        'We broadened our collection with more artisanal goods and personalized items.',
    },
    {
      year: '2023',
      title: 'New Collections',
      text:
        'Launched fresh lines featuring handcrafted items from local artisans.',
    }
  ];

  const features = [
    {
      title: 'Handcrafted Quality',
      text: 'Each product is curated for lasting beauty and function.',
      icon: 'star'
    },
    {
      title: 'Personalized Options',
      text: 'Add names, messages, or custom designs to your gifts.',
      icon: 'adjustments'
    },
    {
      title: 'Fast, Safe Delivery',
      text: 'Reliable shipping with eco-friendly packaging.',
      icon: 'truck'
    },
    {
      title: 'Thoughtful Support',
      text: 'Real people helping you pick the perfect gift.',
      icon: 'chat'
    }
  ];

  const Icon = ({ name, className = 'w-5 h-5 text-amber-700' }) => {
    switch (name) {
      case 'check':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        );
      case 'star':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        );
      case 'adjustments':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="12" r="2" />
            <path d="M4 6h4M4 18h4M14 6h6M14 18h6M18 8v8M6 4v4M6 16v4" />
          </svg>
        );
      case 'truck':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 17h4V6H2v11h2" />
            <path d="M14 8h5l3 3v6h-2" />
            <circle cx="7" cy="17" r="2" />
            <circle cx="17" cy="17" r="2" />
          </svg>
        );
      case 'chat':
        return (
          <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a4 4 0 0 1-4 4H8l-4 4V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center">
        <Image
          src="/about/shop2.png"
          alt="GiftShop About Hero"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            About GiftShop
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-6 drop-shadow">
            Where every gift tells a story. Discover our journey, values, and what makes us unique.
          </p>
          <Link
            href="/catalogue"
            className="inline-block rounded-lg bg-theme-brown px-6 py-3 text-white font-semibold hover:bg-theme-brown-dark transition"
          >
            Explore Gifts
          </Link>
        </div>
      </section>

      {/* Classic Carded About Section */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-white">
              <Image
                src="/about/about-main.jpg"
                alt="GiftShop Team"
                width={520}
                height={400}
                className="object-cover w-full h-72 md:h-96"
                priority
              />
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-theme-primary-darker mb-4">
              Our Story
            </h2>
            <p className="text-gray-700 text-base md:text-lg mb-6">
              GiftShop was founded with a simple idea: to make gifting meaningful, memorable, and effortless. From humble beginnings, we have grown into a destination for curated, high-quality gifts that celebrate every occasion and relationship.
            </p>
            <div className="space-y-4">
              <div className="border-l-4 border-theme-brown pl-4">
                <div className="font-semibold text-theme-primary-darker">2018 – The Beginning</div>
                <div className="text-gray-600 text-sm">A vision to create a haven for unique and meaningful gifts.</div>
              </div>
              <div className="border-l-4 border-theme-brown pl-4">
                <div className="font-semibold text-theme-primary-darker">2020 – Expansion</div>
                <div className="text-gray-600 text-sm">Broadened our collection with more artisanal and personalized items.</div>
              </div>
              <div className="border-l-4 border-theme-brown pl-4">
                <div className="font-semibold text-theme-primary-darker">2023 – New Collections</div>
                <div className="text-gray-600 text-sm">Launched fresh lines featuring handcrafted items from local artisans.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose GiftShop - Clean Feature Grid */}
      <section className="bg-[#f9fafb] py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-bold text-theme-primary-darker text-center mb-10">
            Why Choose GiftShop
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex flex-col items-start hover:shadow-lg transition">
              <div className="w-10 h-1 bg-theme-brown mb-4 rounded"></div>
              <div className="font-semibold text-theme-primary-darker mb-2">Handcrafted Quality</div>
              <p className="text-gray-600 text-sm">
                Every product is curated for lasting beauty and function.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex flex-col items-start hover:shadow-lg transition">
              <div className="w-10 h-1 bg-theme-brown mb-4 rounded"></div>
              <div className="font-semibold text-theme-primary-darker mb-2">Personalized Options</div>
              <p className="text-gray-600 text-sm">
                Add names, messages, or custom designs to your gifts.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex flex-col items-start hover:shadow-lg transition">
              <div className="w-10 h-1 bg-theme-brown mb-4 rounded"></div>
              <div className="font-semibold text-theme-primary-darker mb-2">Fast, Safe Delivery</div>
              <p className="text-gray-600 text-sm">
                Reliable shipping with eco-friendly packaging.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 flex flex-col items-start hover:shadow-lg transition">
              <div className="w-10 h-1 bg-theme-brown mb-4 rounded"></div>
              <div className="font-semibold text-theme-primary-darker mb-2">Thoughtful Support</div>
              <p className="text-gray-600 text-sm">
                Real people helping you pick the perfect gift.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section - Modern, Clean */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-theme-primary-darker mb-8 text-center">
          A Glimpse Into Our World
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative md:col-span-2 aspect-[16/10] rounded-xl overflow-hidden shadow-lg">
            <Image src="/banner1.jpg" alt="Store view 1" fill className="object-cover" />
          </div>
          <div className="grid grid-rows-2 gap-6">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-lg">
              <Image src="/banner2.jpg" alt="Store view 2" fill className="object-cover" />
            </div>
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-lg">
              <Image src="/main-banner1.png" alt="Store view 3" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
