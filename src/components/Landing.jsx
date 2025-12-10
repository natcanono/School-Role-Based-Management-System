import { useState, useEffect } from 'react'
import AuthModal from './AuthModal'
import pic1 from '../assets/pic1.png'
import pic2 from '../assets/pic2.png'
import pic3 from '../assets/pic3.jpg'
import pic4 from '../assets/pic4.jpg'

export default function Landing() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const slides = [
    { id: 1, image: pic1, title: 'Premium Quality', subtitle: 'Discover excellence' },
    { id: 2, image: pic2, title: 'Modern Design', subtitle: 'Stunning visuals' },
    { id: 3, image: pic3, title: 'Creative Solutions', subtitle: 'Innovation awaits' },
    { id: 4, image: pic4, title: 'Excellence', subtitle: 'Your success matters' },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <div className="w-full">
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      {/* Navigation Bar */}
      <nav className={`bg-white/40 shadow-md fixed w-full top-0 z-50 backdrop-blur-xl border-b border-white/20 transition-all duration-300 ${isAuthModalOpen ? 'blur-sm' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-red-900">Syncademy</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-red-900 font-medium transition">Home</a>
              <a href="#" className="text-gray-700 hover:text-red-900 font-medium transition">About</a>
              <a href="#" className="text-gray-700 hover:text-red-900 font-medium transition">Services</a>
              <a href="#" className="text-gray-700 hover:text-red-900 font-medium transition">Contact</a>
            </div>
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-red-900 text-white px-6 py-2 rounded-lg hover:bg-red-800 transition font-medium cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Carousel */}
      <div className="flex flex-col">
        <div className="relative w-full h-96 sm:h-104 md:h-128 lg:h-screen overflow-hidden bg-gray-200">
          {/* Slides */}
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute w-full h-full transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40"></div>
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
                <h1 className="text-5xl md:text-6xl font-bold mb-4">{slide.title}</h1>
                <p className="text-xl md:text-2xl mb-8 font-light">{slide.subtitle}</p>
                <button className="bg-red-900 hover:bg-red-800 text-white px-8 py-3 rounded-lg font-semibold text-lg transition cursor-pointer">
                  Learn More
                </button>
              </div>
            </div>
          ))}

          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-red-900/80 hover:bg-red-900 text-white p-3 rounded-full transition backdrop-blur-sm cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-red-900/80 hover:bg-red-900 text-white p-3 rounded-full transition backdrop-blur-sm cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-3 rounded-full transition-all shadow-lg cursor-pointer ${
                  index === currentSlide
                    ? 'bg-red-900 w-8'
                    : 'bg-white hover:bg-white/80 w-3'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Features Section */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Why Choose Us</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="w-12 h-12 bg-red-900 rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Lightning Fast</h3>
                <p className="text-gray-600">Experience blazing fast performance with our optimized platform.</p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="w-12 h-12 bg-red-900 rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">Secure & Reliable</h3>
                <p className="text-gray-600">Your data is protected with enterprise-grade security measures.</p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="w-12 h-12 bg-red-900 rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m6 2a8 8 0 11-16 0 8 8 0 0116 0zm-5 9v-2a3 3 0 00-6 0v2a3 3 0 006 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">24/7 Support</h3>
                <p className="text-gray-600">Our dedicated team is always here to help you succeed.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-red-900 text-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 text-red-100">Join thousands of satisfied customers today.</p>
            <button className="bg-white text-red-900 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition cursor-pointer">
              Start Your Journey
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="text-white font-bold mb-4">Syncademy</h3>
                <p className="text-sm">Building amazing experiences for our customers.</p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Product</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-white transition">Features</a></li>
                  <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                  <li><a href="#" className="hover:text-white transition">Security</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-white transition">About</a></li>
                  <li><a href="#" className="hover:text-white transition">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition">Careers</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                  <li><a href="#" className="hover:text-white transition">Terms</a></li>
                  <li><a href="#" className="hover:text-white transition">Contact</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8">
              <p className="text-center text-sm">&copy; 2025 Syncademy. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
