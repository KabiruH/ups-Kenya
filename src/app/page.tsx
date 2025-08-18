import Link from 'next/link'
import { ArrowRight, MapPin, Phone, Mail, CheckCircle, Users, Award, Clock, Star } from 'lucide-react'
import { SERVICES } from '@/lib/utils'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Animated Background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ups-blue-500 via-primary to-ups-green-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white">
        {/* Animated Background Elements - Different for dark mode */}
        <div className="absolute inset-0 opacity-20 dark:opacity-30">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white dark:bg-ups-green-400 rounded-full mix-blend-soft-light animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-ups-green-300 dark:bg-primary rounded-full mix-blend-soft-light animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-ups-blue-300 dark:bg-ups-green-500 rounded-full mix-blend-soft-light animate-pulse delay-500"></div>
        </div>
        
        {/* Dark Mode Glowing Circles - Like your image */}
        <div className="hidden dark:block absolute inset-0 opacity-40">
          <div className="absolute top-20 right-20 w-80 h-80 border-2 border-ups-green-400 rounded-full animate-pulse" style={{boxShadow: '0 0 100px rgba(34, 197, 94, 0.3)'}}></div>
          <div className="absolute bottom-32 left-32 w-48 h-48 border border-primary rounded-full animate-pulse delay-700" style={{boxShadow: '0 0 60px rgba(56, 189, 248, 0.2)'}}></div>
          <div className="absolute top-1/2 right-1/3 w-32 h-32 border border-ups-green-300 rounded-full animate-pulse delay-1000" style={{boxShadow: '0 0 40px rgba(34, 197, 94, 0.15)'}}></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 border border-ups-blue-400 rounded-full animate-pulse delay-300" style={{boxShadow: '0 0 30px rgba(56, 189, 248, 0.1)'}}></div>
        </div>
        
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 dark:opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-in border border-white/10 dark:border-ups-green-400/20">
              <Star className="w-4 h-4 text-yellow-300 dark:text-ups-green-400" />
              <span className="text-sm font-medium">NEMA Licensed • Trusted Since 2010</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
              <span className="block">Transform Your</span>
              <span className="block text-gradient bg-gradient-to-r from-yellow-300 to-green-300 bg-clip-text text-transparent">
                Land & Vision
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in">
              Leading Physical Planning, GIS Specialists & Land Surveyors in Nairobi. 
              From master plans to environmental compliance - we make it happen.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in">
              <Link
                href="/contact"
                className="group bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
              >
                Get Free Quote
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="group border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300 flex items-center gap-2"
              >
                View Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center animate-fade-in">
              <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border border-white/10 dark:border-ups-green-400/20">
                <div className="text-2xl font-bold text-yellow-300 dark:text-ups-green-400">500+</div>
                <div className="text-sm text-blue-100 dark:text-gray-300">Projects Completed</div>
              </div>
              <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border border-white/10 dark:border-ups-green-400/20">
                <div className="text-2xl font-bold text-yellow-300 dark:text-ups-green-400">15+</div>
                <div className="text-sm text-blue-100 dark:text-gray-300">Years Experience</div>
              </div>
              <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border border-white/10 dark:border-ups-green-400/20">
                <div className="text-2xl font-bold text-yellow-300 dark:text-ups-green-400">100%</div>
                <div className="text-sm text-blue-100 dark:text-gray-300">NEMA Compliance</div>
              </div>
              <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border border-white/10 dark:border-ups-green-400/20">
                <div className="text-2xl font-bold text-yellow-300 dark:text-ups-green-400">24/7</div>
                <div className="text-sm text-blue-100 dark:text-gray-300">Support Available</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our Expert Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive planning and environmental solutions for your development needs in Nairobi and beyond
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(SERVICES).map(([key, service], index) => (
              <div
                key={key}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl dark:hover:shadow-ups-green-500/10 transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                {service.features && (
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle className="w-4 h-4 text-ups-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                <Link
                  href={`/services#${key}`}
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose UPS Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose UPS Consulting?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Located in the heart of Ruiru, we serve the entire Nairobi metropolitan area with 
                professional expertise and local knowledge that makes the difference.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">NEMA Licensed Professionals</h3>
                    <p className="text-gray-600">Fully licensed and certified for all environmental assessments and compliance work.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-ups-green-500/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-ups-green-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Local Nairobi Expertise</h3>
                    <p className="text-gray-600">Deep understanding of local regulations, land laws, and development requirements.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast Turnaround</h3>
                    <p className="text-gray-600">Quick project delivery without compromising on quality or compliance standards.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-ups-green-500/10 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-ups-green-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Dedicated Support</h3>
                    <p className="text-gray-600">Personal attention and ongoing support throughout your project lifecycle.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-primary to-ups-green-500 rounded-3xl p-8 text-white">
                <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 rounded-full"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/20 rounded-full"></div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6">Ready to Start Your Project?</h3>
                  <p className="text-blue-100 mb-8">
                    Get expert consultation and a detailed quote for your planning, surveying, or environmental assessment needs.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-yellow-300" />
                      <span>+254 712 571 118</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-yellow-300" />
                      <span>info@upsconsulting.co.ke</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-yellow-300 mt-1" />
                      <span>Ruiru Town, CK Business Center<br />4th Floor Room No 165</span>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-block bg-white text-primary px-6 py-3 rounded-full font-semibold mt-6 hover:bg-gray-100 transition-colors"
                  >
                    Contact Us Today
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-gray-900 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Transform Your Land Development Dreams Into Reality
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join hundreds of satisfied clients who trust UPS Consulting for their planning, 
            surveying, and environmental compliance needs across Nairobi and Kenya.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors shadow-lg"
          >
            Start Your Project Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}