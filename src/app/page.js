"use client";

import Image from 'next/image';
import { useState, useEffect } from 'react';
import './page.css';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  

  // Add new state for banners
  const [currentBirthdayBanner, setCurrentBirthdayBanner] = useState(0);
  const [currentPersonalizedBanner, setCurrentPersonalizedBanner] = useState(0);

  const slides = [
    { image: "/banner1.jpg", title: "Welcome to GiftShop", subtitle: "Find the perfect gift for every occasion" },
    { image: "/banner2.jpg", title: "Personalized Gifts", subtitle: "Make every moment special with custom designs" },
    { image: "/banner3.png", title: "Premium Quality", subtitle: "Handpicked items for discerning customers" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "The personalized gifts are absolutely amazing! My friend loved the custom photo frame. Quality is outstanding and delivery was perfect.",
      location: "New York, USA"
    },
    {
      name: "Michael Chen",
      text: "Best gift shop I've found online. The birthday collection is fantastic and the prices are very reasonable. Highly recommended!",
      location: "London, UK"
    },
    {
      name: "Emily Rodriguez",
      text: "The floral arrangements are beautiful and fresh. Customer service is excellent and they always deliver on time.",
      location: "Paris, France"
    }
  ];

  const floralProducts = [
    { name: "Rose Bouquet", price: "$42.99", image: "/floral/floral1.jpg" },
    { name: "Tulip Arrangement", price: "$38.99", image: "/floral/floral2.jpg" },
    { name: "Sunflower Bundle", price: "$35.99", image: "/floral/floral3.jpg" },
    { name: "Lily Collection", price: "$45.99", image: "/floral/floral4.jpg" }
  ];

  // Arrays of images for sliding banners
  const birthdayBannerImages = [
    "/Birthday/banner-birthday-1.jpg",
    "/Birthday/banner-birthday-2.jpg",
    "/Birthday/banner-birthday-3.jpg",
  ];
  const personalizedBannerImages = [
    "/personalised/personalised-banner1.jpg",
    "/personalised/personalised-banner2.jpg",
    "/personalised/personalised-banner-3.jpg",
  ];

  // Auto-slide effect for banners
  useEffect(() => {
    const birthdayTimer = setInterval(() => {
      setCurrentBirthdayBanner((prev) => (prev + 1) % birthdayBannerImages.length);
    }, 4000);
    const personalizedTimer = setInterval(() => {
      setCurrentPersonalizedBanner((prev) => (prev + 1) % personalizedBannerImages.length);
    }, 4000);
    return () => {
      clearInterval(birthdayTimer);
      clearInterval(personalizedTimer);
    };
  }, [birthdayBannerImages.length, personalizedBannerImages.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };
  
  // Sections removed: Our Story, Why Choose Us, Testimonials, Featured Brands, Newsletter

  // Cakes and Fashion Accessories data
  const cakeProducts = [
    { name: "Chocolate Truffle Cake", price: "$24.99", image: "/cake/cake1.jpg" },
    { name: "Red Velvet Cake", price: "$29.99", image: "/cake/cake2.jpg" },
    { name: "Butterscotch Cake", price: "$22.99", image: "/cake/cake3.jpg" },
    { name: "Black Forest Cake", price: "$26.99", image: "/cake/cake4.jpg" },
    { name: "Strawberry Cake", price: "$21.49", image: "/cake/cake5.jpg" },
    { name: "Pineapple Cake", price: "$19.99", image: "/cake/cake6.jpg" },
    { name: "Cheesecake", price: "$31.99", image: "/cake/cake7.jpg" },
    { name: "Fruit Cake", price: "$27.49", image: "/cake/cake8.jpg" }
  ];

  const fashionAccessories = [
    { name: "Personalized Jewelry", price: "$65.99", image: "/personalised/personalised2.jpg" },
    { name: "Engraved Watch", price: "$89.99", image: "/personalised/personalised3.jpg" },
    { name: "Custom T-Shirt", price: "$24.99", image: "/personalised/personalised4.jpg" },
    { name: "Custom Phone Case", price: "$19.99", image: "/personalised/personalised6.jpg" }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Category Filters */}
      <section className="bg-white py-4 sm:py-6 px-3 sm:px-4 border-b border-gray-200 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-nowrap justify-center gap-1 xs:gap-2 sm:gap-3 overflow-x-auto lg:overflow-visible hide-scrollbar">
            <button className="flex items-center gap-1 sm:gap-2 bg-amber-50 text-amber-800 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium category-button flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-5 sm:h-5" // Increased size for mobile, normal for sm+
                viewBox="0 0 24 24"
              >
                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 8.25v-1.5m0 1.5q-2.033 0-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871q2.033 0 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.35 3.35 0 0 1-3 0a3.35 3.35 0 0 0-3 0a3.35 3.35 0 0 1-3 0a3.35 3.35 0 0 0-3 0a3.35 3.35 0 0 1-3 0L3 16.5m15-3.379a49 49 0 0 0-6-.371q-3.05.002-6 .371m12 0q.585.073 1.163.16c1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A48 48 0 0 1 6 13.12m6.265-10.01a.375.375 0 1 1-.53 0L12 2.845zm-3 0a.375.375 0 1 1-.53 0L9 2.845zm6 0a.375.375 0 1 1-.53 0L15 2.845z"/>
              </svg>
              <span className="hidden lg:inline">Cake</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 bg-amber-50 text-amber-800 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium category-button flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-5 sm:h-5"
                viewBox="0 0 256 256"
              >
                <path fill="currentColor" d="M208.35 132.82a51 51 0 0 0-12.59-4.82a51 51 0 0 0 12.59-4.82a36 36 0 0 0-36-62.36a51.5 51.5 0 0 0-10.47 8.5A51.3 51.3 0 0 0 164 56a36 36 0 0 0-72 0a51.3 51.3 0 0 0 2.12 13.32a51.5 51.5 0 0 0-10.47-8.5a36 36 0 1 0-36 62.36A51 51 0 0 0 60.24 128a51 51 0 0 0-12.59 4.82a36 36 0 1 0 36 62.36a51.5 51.5 0 0 0 10.47-8.5A51.3 51.3 0 0 0 92 200a36 36 0 0 0 72 0a51.3 51.3 0 0 0-2.12-13.32a51.5 51.5 0 0 0 10.47 8.5a35.85 35.85 0 0 0 18 4.84a36.2 36.2 0 0 0 9.37-1.25a36 36 0 0 0 8.68-66Zm-32-65.07a28 28 0 0 1 28 48.5c-6.95 4-19.82 6.66-37.44 7.74l-3.16-.17a36 36 0 0 0-14.26-24.68c.49-1 1-1.9 1.44-2.84c9.74-14.71 18.47-24.53 25.42-28.55M128 156a28 28 0 1 1 28-28a28 28 0 0 1-28 28m0-128a28 28 0 0 1 28 28c0 8-4.14 20.5-12 36.3c-.58.87-1.15 1.75-1.73 2.65a35.94 35.94 0 0 0-28.52 0c-.58-.9-1.15-1.78-1.73-2.65C104.14 76.5 100 64 100 56a28 28 0 0 1 28-28m-76.35 88.25a28 28 0 1 1 28-48.5c6.95 4 15.68 13.84 25.42 28.55c.47.94 1 1.88 1.44 2.84a36 36 0 0 0-14.26 24.68l-3.16.17c-17.62-1.08-30.49-3.73-37.44-7.74m28 72a28 28 0 1 1-28-48.5c7-4 19.82-6.66 37.44-7.74l3.16.17a36 36 0 0 0 14.26 24.68c-.49 1-1 1.9-1.44 2.84c-9.74 14.71-18.47 24.53-25.42 28.55M128 228a28 28 0 0 1-28-28c0-8 4.14-20.5 12-36.3c.58-.87 1.15-1.75 1.73-2.65a35.94 35.94 0 0 0 28.52 0c.58.9 1.15 1.78 1.73 2.65c7.87 15.8 12 28.27 12 36.3A28 28 0 0 1 128 228m86.6-50a28 28 0 0 1-38.25 10.25c-6.95-4-15.68-13.84-25.42-28.55c-.47-.94-1-1.88-1.44-2.84a36 36 0 0 0 14.26-24.68l3.16-.17c17.62 1.08 30.49 3.73 37.44 7.74A28 28 0 0 1 214.6 178"/>
              </svg>
              <span className="hidden lg:inline">Flowers</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 bg-amber-50 text-amber-800 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium category-button flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-5 sm:h-5"
                viewBox="0 0 24 24"
              >
                <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1">
                  <path d="M18 10s-6 4-6 11m-2.651-9.817a4.114 4.114 0 0 1-5.37-.388C1.555 8.372 2.039 3.04 2.039 3.04s5.333-.485 7.756 1.939a4.1 4.1 0 0 1 1.16 3.521"/>
                  <path d="M14.964 12.818a3.656 3.656 0 0 1 .107-5.06c2.154-2.154 6.894-1.723 6.894-1.723s.43 4.74-1.724 6.894a3.65 3.65 0 0 1-2.741 1.068M6 7s6 5 6 14"/>
                </g>
              </svg>
              <span className="hidden lg:inline">Plants</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 bg-amber-50 text-amber-800 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium category-button flex-shrink-0">
              {/* New SVG for Personalised Gifts */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-5 sm:h-5"
                viewBox="0 0 24 24"
              >
                <path fill="currentColor" d="M12 4.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5M8.5 7a3.5 3.5 0 1 1 7 0a3.5 3.5 0 0 1-7 0m.87 5.546q-.35.09-.693.202l-.959.315a2.48 2.48 0 0 0-1.626 1.71l-.399 2.88c-.09.647.253 1.18.796 1.31c1.067.255 2.851.537 5.51.537c2.66 0 4.445-.282 5.512-.537c.543-.13.885-.663.796-1.31l-.4-2.88a2.48 2.48 0 0 0-1.626-1.71l-.959-.315q-.343-.113-.692-.202a4.5 4.5 0 0 1-.572.382a4.2 4.2 0 0 1-2.058.558c-.86 0-1.57-.283-2.058-.558a4.5 4.5 0 0 1-.573-.382m.285-1.095l.194.191l.005.005l.024.022q.035.032.111.092c.1.08.251.188.444.296c.387.218.927.429 1.567.429s1.18-.21 1.567-.429a3.5 3.5 0 0 0 .554-.388l.025-.023l.004-.003l.194-.192l.268.062q.516.118 1.022.285l.96.315a3.47 3.47 0 0 1 2.29 2.44l.007.027l.406 2.936c.147 1.06-.42 2.15-1.554 2.42c-1.15.274-3.013.564-5.743.564s-4.593-.29-5.743-.564c-1.134-.27-1.701-1.36-1.555-2.42l.407-2.936l.007-.027a3.47 3.47 0 0 1 2.29-2.44l.96-.315q.506-.166 1.022-.285z" strokeWidth="1" stroke="currentColor"/>
              </svg>
              <span className="hidden lg:inline">Personalised Gifts</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 bg-amber-50 text-amber-800 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium category-button flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-5 sm:h-5"
                viewBox="0 0 24 24"
              >
                <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1">
                  <path d="m16.2 14.689l-6.889-6.89c-.462-.462-.693-.693-.978-.766a1 1 0 0 0-.322-.032c-.294.016-.566.197-1.11.56l-.139.093c-1.103.735-1.654 1.102-1.741 1.538c-.047.234-.014.477.092.69c.2.398.828.607 2.085 1.027c.404.134.606.202.76.33q.13.106.221.25c.108.169.15.377.233.795l.27 1.35c.136.68.204 1.02.434 1.25s.57.298 1.25.434l1.35.27c.418.083.626.125.796.233q.142.09.25.22c.127.155.195.357.33.761c.418 1.257.628 1.886 1.025 2.085c.214.106.457.139.69.092c.436-.087.804-.638 1.54-1.741l.092-.14c.363-.543.544-.816.56-1.11a1 1 0 0 0-.032-.32c-.073-.286-.304-.517-.766-.98"/>
                  <path d="m13.5 18l-1.774 1.856C10.296 21.286 9.58 22 8.693 22s-1.603-.715-3.032-2.144l-1.517-1.517C2.714 16.91 2 16.195 2 15.307s.715-1.603 2.144-3.033L6 10.5m3-2.792l3.646-3.646C14.02 2.687 14.708 2 15.563 2c.854 0 1.541.687 2.916 2.062l1.459 1.459C21.313 6.896 22 7.583 22 8.437s-.687 1.542-2.062 2.917L16.292 15M19.6 4.4l-7.2 7.2M12 4l8 8"/>
                </g>
              </svg>
              <span className="hidden lg:inline">Chocolates</span>
            </button>
            <button className="flex items-center gap-1 sm:gap-2 bg-amber-50 text-amber-800 px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium category-button flex-shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6 sm:w-5 sm:h-5"
                viewBox="0 0 24 24"
              >
                <path fill="currentColor" d="M19.5 7.75h-1.4c.4-.48.65-1.08.65-1.75c0-1.52-1.23-2.75-2.75-2.75c-1.68 0-3.16.89-4 2.21a4.75 4.75 0 0 0-4-2.21C6.48 3.25 5.25 4.48 5.25 6c0 .67.25 1.27.65 1.75H4.5c-.69 0-1.25.56-1.25 1.25v2.5c0 .6.43 1.08 1 1.2v6.8c0 .69.56 1.25 1.25 1.25h13c.69 0 1.25-.56 1.25-1.25v-6.8c.57-.12 1-.6 1-1.2V9c0-.69-.56-1.25-1.25-1.25m-.25 3.5h-6.5v-2h6.5zM16 4.75a1.25 1.25 0 0 1 0 2.5h-3.16c.34-1.43 1.63-2.5 3.16-2.5m-8 0c1.53 0 2.82 1.07 3.16 2.5H8a1.25 1.25 0 0 1 0-2.5m-3.25 4.5h6.5v2h-6.5zm1 3.5h5.5v6.5h-5.5zm12.5 6.5h-5.5v-6.5h5.5z"/>
              </svg>
              <span className="hidden lg:inline">Hampers</span>
            </button>
          </div>
        </div>
      </section>

      
  

      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-20 flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 hero-background"
          style={{
            backgroundImage: `url('${slides[currentSlide].image}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white hero-content px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">{slides[currentSlide].title}</h1>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto">
            {slides[currentSlide].subtitle}
          </p>
          <button className="bg-theme-brown text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg text-base sm:text-lg font-semibold shop-now-button hover:bg-theme-brown-dark transition-all duration-300">
            Shop Now
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-1 sm:space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full dot-indicator ${
                index === currentSlide 
                  ? 'bg-theme-brown' 
                  : 'bg-white bg-opacity-50 hover:bg-opacity-75'
              }`}
            ></button>
          ))}
        </div>
      </section>

      {/* Shop by Occasion Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">Shop by Occasion</h2>
          <div className="flex flex-nowrap gap-4 sm:gap-8 md:gap-10 lg:gap-12 overflow-x-auto pb-4 px-3 sm:px-4 scroll-smooth hide-scrollbar">
            {[
              { name: "Birthday", image: "/Birthday/banner-birthday-1.jpg", count: "150+ Items" },
              { name: "Anniversary", image: "/occasion/anniversery.jpg", count: "120+ Items" },
              { name: "Wedding", image: "/occasion/wedding.jpg", count: "200+ Items" },
              { name: "Corporate", image: "/occasion/coporate.jpg", count: "95+ Items" },
              { name: "Holiday", image: "/occasion/Holiday.jpg", count: "180+ Items" },
              { name: "Baby Shower", image: "/occasion/babyshower.jpg", count: "110+ Items" },
              { name: "Housewarming", image: "/occasion/housewarming.jpg", count: "75+ Items" },
              { name: "Birth", image: "/occasion/birth.jpg", count: "60+ Items" }
            ].map((occasion, index) => (
              <div key={index} className="group cursor-pointer flex-shrink-0 w-64 sm:w-72 md:w-80 lg:w-96">
                <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100 relative">
                  <div className="h-32 sm:h-48 md:h-56 relative overflow-hidden">
                    <Image 
                      src={occasion.image}
                      alt={occasion.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Overlay for content */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full p-4 flex flex-col items-start">
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white mb-1 group-hover:text-theme-primary transition-colors duration-300 drop-shadow">
                        {occasion.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white group-hover:scale-110 transition-transform duration-300 drop-shadow">
                        {occasion.count}
                      </p>
                    </div>
                  </div>
                  {/* Remove the old content below image */}
                  {/* <div className="p-2 sm:p-4 text-center">
                    <h3 className="text-xs sm:text-base md:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 group-hover:text-theme-primary transition-colors duration-300">{occasion.name}</h3>
                    <p className="text-xs sm:text-sm text-theme-primary group-hover:scale-110 transition-transform duration-300">{occasion.count}</p>
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Birthday Banner Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">Birthday Special</h2>
          <div className="relative h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-[1.02]">
            <Image
              src={birthdayBannerImages[currentBirthdayBanner]}
              alt="Birthday Celebration"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white rounded-2xl p-6">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">Birthday Special</h2>
                <p className="text-lg sm:text-xl md:text-2xl font-medium">Make Their Day Unforgettable</p>
                <button className="mt-4 bg-white text-theme-primary px-4 py-2 rounded-full text-sm font-semibold hover:bg-theme-primary-lighter hover:scale-105 transition-all duration-300 shadow-lg"
                  style={{ marginTop: '1rem' }}>
                  Explore Birthday Gifts
                </button>
              </div>
            </div>
            {/* Dots for banner */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
              {birthdayBannerImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentBirthdayBanner(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentBirthdayBanner ? 'bg-theme-primary scale-125' : 'bg-white/70'}`}
                  aria-label={`Go to birthday banner ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Birthday Gifts Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">Birthday Gift Collection</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 md:gap-6 lg:gap-8">
            {[
              { name: "Birthday Cake", price: "$25.99", image: "/Birthday/birthday1.jpg" },
              { name: "Gift Hamper", price: "$45.99", image: "/Birthday/birthday2.jpg" },
              { name: "Personalized Mug", price: "$18.99", image: "/Birthday/birthday3.jpg" },
              { name: "Flower Bouquet", price: "$32.99", image: "/Birthday/birthday4.jpg" },
              { name: "Chocolate Box", price: "$22.99", image: "/Birthday/birthday5.jpg" },
              { name: "Birthday Balloons", price: "$15.99", image: "/Birthday/birthday6.jpg" },
              { name: "Gift Card", price: "$50.00", image: "/Birthday/birthday7.jpg" },
              { name: "Birthday Wreath", price: "$38.99", image: "/Birthday/birthdya8.jpg" }
            ].map((gift, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
                  <div className="h-32 sm:h-40 md:h-48 lg:h-64 relative overflow-hidden">
                    <Image 
                      src={gift.image}
                      alt={gift.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-3 sm:p-4 md:p-6 text-center">
                    <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-gray-800 mb-2 group-hover:text-theme-primary transition-colors duration-300">{gift.name}</h3>
                    <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">{gift.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personalized Gifts Banner Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">Personalized Gifts</h2>
          <div className="relative h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-[1.02]">
            <Image
              src={personalizedBannerImages[currentPersonalizedBanner]}
              alt="Personalized Gifts"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white rounded-2xl p-6">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">Personalized Gifts</h2>
                <p className="text-lg sm:text-xl md:text-2xl font-medium">Add Your Personal Touch</p>
                <button className="mt-4 bg-white text-theme-primary px-4 py-2 rounded-full text-sm font-semibold hover:bg-theme-primary-lighter hover:scale-105 transition-all duration-300 shadow-lg"
                  style={{ marginTop: '1rem' }}>
                  Customize Now
                </button>
              </div>
            </div>
            {/* Dots for banner */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
              {personalizedBannerImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPersonalizedBanner(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentPersonalizedBanner ? 'bg-theme-primary scale-125' : 'bg-white/70'}`}
                  aria-label={`Go to personalized banner ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Personalized Gifts Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">Personalized Gift Collection</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { name: "Custom Photo Frame", price: "$28.99", image: "/personalised/personalised1.jpg" },
              { name: "Personalized Jewelry", price: "$65.99", image: "/personalised/personalised2.jpg" },
              { name: "Engraved Watch", price: "$89.99", image: "/personalised/personalised3.jpg" },
              { name: "Custom T-Shirt", price: "$24.99", image: "/personalised/personalised4.jpg" },
              { name: "Personalized Book", price: "$35.99", image: "/personalised/personalised5.jpg" },
              { name: "Custom Phone Case", price: "$19.99", image: "/personalised/personalised6.jpg" },
              { name: "Engraved Keychain", price: "$12.99", image: "/personalised/personalised7.jpg" },
              { name: "Personalized Pillow", price: "$42.99", image: "/personalised/personalised8.jpg" }
            ].map((gift, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
                  <div className="h-32 sm:h-48 md:h-56 relative overflow-hidden">
                    <Image 
                      src={gift.image}
                      alt={gift.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-2 sm:p-4 text-center">
                    <h3 className="text-xs sm:text-base md:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 group-hover:text-theme-primary transition-colors duration-300">{gift.name}</h3>
                    <p className="text-sm sm:text-xl md:text-2xl font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">{gift.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


{/* Cake Collection Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">
            Cake Collection
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {cakeProducts.map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
                  <div className="h-32 sm:h-48 md:h-56 relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-2 sm:p-4 text-center">
                    <h3 className="text-xs sm:text-base md:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 group-hover:text-theme-primary transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-sm sm:text-xl md:text-2xl font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">
                      {item.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fashion Accessories Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">
            Fashion Accessories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {fashionAccessories.map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
                  <div className="h-32 sm:h-48 md:h-56 relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-2 sm:p-4 text-center">
                    <h3 className="text-xs sm:text-base md:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 group-hover:text-theme-primary transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-sm sm:text-xl md:text-2xl font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">
                      {item.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Removed: Our Story, Why Choose Us, Testimonials, Featured Brands, Newsletter */}

      {/* On Sale Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">On Sale - Limited Time!</h2>
          <div className="flex flex-nowrap gap-4 sm:gap-6 overflow-x-auto pb-4 px-3 sm:px-4 scroll-smooth hide-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6">
            {[
              { name: "Premium Gift Box", price: "$79.99", originalPrice: "$129.99", rating: 4.8, badge: "Best Seller", image: "/onslae/sale1.jpg" },
              { name: "Luxury Chocolate Set", price: "$34.99", originalPrice: "$49.99", rating: 4.6, badge: "Premium", image: "/onslae/sale2.jpg" },
              { name: "Flower Arrangement", price: "$28.99", originalPrice: "$45.99", rating: 4.9, badge: "Offer", image: "/onslae/sale3.jpg" },
              { name: "Gift Basket", price: "$55.99", originalPrice: "$89.99", rating: 4.7, badge: "Best Seller", image: "/onslae/sale4.jpg" },
              { name: "Personalized Mug Set", price: "$19.99", originalPrice: "$32.99", rating: 4.5, badge: "Premium", image: "/onslae/sale5.jpg" },
              { name: "Birthday Cake", price: "$22.99", originalPrice: "$38.99", rating: 4.8, badge: "Offer", image: "/onslae/sale6.jpg" },
              { name: "Gift Hamper", price: "$42.99", originalPrice: "$69.99", rating: 4.6, badge: "Best Seller", image: "/onslae/sale7.jpg" },
              { name: "Chocolate Truffles", price: "$24.99", originalPrice: "$39.99", rating: 4.7, badge: "Premium", image: "/onslae/sale8.jpg" }
            ].map((product, index) => (
              <div key={index} className="group cursor-pointer flex-shrink-0 w-64 sm:w-auto">
                <div className="bg-white rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 sm:hover:-translate-y-3 border border-gray-100 relative">
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 z-10">
                    <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-bold text-white ${
                      product.badge === "Best Seller" ? "bg-yellow-500" :
                      product.badge === "Premium" ? "bg-purple-500" : "bg-red-500"
                    }`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="h-48 sm:h-56 md:h-64 relative overflow-hidden">
                    <Image 
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2 sm:mb-3 group-hover:text-theme-primary transition-colors duration-300">{product.name}</h3>
                    <div className="flex items-center mb-2 sm:mb-3">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-3 h-3 sm:w-4 sm:h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-gray-300'}`} viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-2 text-xs sm:text-sm text-gray-600">({product.rating})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg sm:text-xl md:text-2xl font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">{product.price}</span>
                      <span className="text-sm sm:text-base md:text-lg text-gray-400 line-through">{product.originalPrice}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrival - Festive Season Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">New Arrivals - Festive Season</h2>
          {/* <p className="text-center text-base sm:text-lg text-theme-primary-dark mb-8 sm:mb-12 max-w-3xl mx-auto">Designs that make you feel special and bring joy to every celebration</p> */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { name: "Festive Gift Box", price: "$89.99", image: "/festive/fes1.jpg" },
              { name: "Holiday Wreath", price: "$45.99", image: "/festive/fes2.jpg" },
              { name: "Seasonal Flowers", price: "$38.99", image: "/festive/fes3.jpg" },
              { name: "Celebration Cake", price: "$52.99", image: "/festive/fes4.jpg" },
              { name: "Party Decorations", price: "$28.99", image: "/festive/fes1.jpg" },
              { name: "Festive Chocolates", price: "$32.99", image: "/festive/fes2.jpg" },
              { name: "Gift Wrapping Set", price: "$18.99", image: "/festive/fes3.jpg" },
              { name: "Holiday Candles", price: "$24.99", image: "/festive/fes4.jpg" }
            ].map((product, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
                  <div className="h-32 sm:h-48 md:h-56 relative overflow-hidden">
                    <Image 
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-2 sm:p-4 text-center">
                    <h3 className="text-xs sm:text-base md:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 group-hover:text-theme-primary transition-colors duration-300">{product.name}</h3>
                    <p className="text-sm sm:text-xl md:text-2xl font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">
                      {product.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finest Floral Moment Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">Finest Floral Moments</h2>
          {/* Mobile: horizontally scrollable row */}
          <div className="flex flex-nowrap gap-4 overflow-x-auto pb-4 px-3 scroll-smooth hide-scrollbar sm:hidden">
            {floralProducts.map((product, index) => (
              <div key={index} className="group cursor-pointer flex-shrink-0 w-64">
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-500 transform border border-gray-100">
                  <div className="h-40 relative overflow-hidden">
                    <Image 
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-3 text-center">
                    <h3 className="text-sm font-semibold text-gray-800 mb-1 group-hover:text-theme-primary transition-colors duration-300">{product.name}</h3>
                    <p className="text-base font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">{product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Tablet/Desktop: grid */}
          <div className="hidden sm:grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {floralProducts.map((product, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white rounded-lg sm:rounded-xl md:rounded-2xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
                  <div className="h-32 sm:h-40 md:h-48 lg:h-64 relative overflow-hidden">
                    <Image 
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-3 sm:p-4 md:p-5 text-center">
                    <h3 className="text-xs sm:text-sm md:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 group-hover:text-theme-primary transition-colors duration-300">{product.name}</h3>
                    <p className="text-sm sm:text-base md:text-2xl font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">{product.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Banner Section */}
      <section className="py-8 px-3 sm:px-4 bg-gradient-to-r from-[#f7ede2] via-[#f9fafb] to-[#f7ede2]">
        <div className="max-w-7xl mx-auto rounded-2xl shadow-lg flex flex-col items-center justify-center gap-6 px-6 py-8">
          <div className="w-full max-w-xl flex flex-col items-center">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-theme-primary-darker mb-2 text-center">
              Find the Best Products
            </h3>
            <p className="text-sm sm:text-base text-theme-primary-dark mb-4 text-center">
              Search for your favourite gifts and discover our top picks for every occasion.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full justify-center">
              <input
                type="text"
                placeholder="Search product..."
                className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-theme-primary w-full sm:w-64 focus:border-theme-primary"
              />
              <button
                className="bg-theme-brown text-white px-5 py-2 rounded-lg font-semibold hover:bg-theme-brown-dark transition-all duration-300 w-full sm:w-auto border-2 border-transparent focus:outline-none focus:border-theme-primary"
                onFocus={e => e.currentTarget.classList.add('border-theme-primary')}
                onBlur={e => e.currentTarget.classList.remove('border-theme-primary')}
              >
                View Products
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Budget Friendly Section */}
      <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-theme-primary-darker px-4 mb-8 sm:mb-10 md:mb-12 text-left">
            Budget Friendly Picks
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {[
              { name: "Mini Flower Bouquet", price: "$9.99", image: "/budget/bg1.jpg" },
              { name: "Cute Mug", price: "$7.99", image: "/budget/bg2.jpg" },
              { name: "Chocolate Bar", price: "$5.99", image: "/budget/bg3.jpg" },
              { name: "Greeting Card", price: "$3.99", image: "/budget/bg4.jpg" },
              { name: "Keychain", price: "$4.99", image: "/budget/bg5.jpg" },
              { name: "Scented Candle", price: "$8.99", image: "/budget/bg6.jpg" },
              { name: "Budget Gift Box", price: "$12.99", image: "/budget/bg7.jpg" },
              { name: "Photo Frame", price: "$10.99", image: "/budget/bg8.jpg" }
            ].map((item, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="bg-white rounded-lg sm:rounded-xl shadow-md sm:shadow-lg overflow-hidden hover:shadow-xl sm:hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
                  <div className="h-32 sm:h-48 md:h-56 relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-2 sm:p-4 text-center">
                    <h3 className="text-xs sm:text-base md:text-lg font-semibold text-gray-800 mb-1 sm:mb-2 group-hover:text-theme-primary transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-sm sm:text-xl md:text-2xl font-bold text-theme-primary group-hover:scale-110 transition-transform duration-300">
                      {item.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </div>
  );
}