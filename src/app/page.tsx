import { ArrowRight, MapPin, Phone, Mail, CheckCircle, Users, Award, Clock, Star } from 'lucide-react'

// Mock SERVICES data for demo
const SERVICES = {
  planning: {
    title: "Physical Planning & Master Plans",
    description: "Comprehensive master planning and physical development plans for residential, commercial, and mixed-use projects.",
    icon: "🏗️",
    features: ["Site Analysis", "Master Planning", "Development Permits"]
  },
  eia: {
    title: "Environmental Impact Assessment",
    description: "Complete EIA services ensuring NEMA compliance for all types of development projects.",
    icon: "🌱",
    features: ["NEMA Compliance", "Environmental Studies", "Impact Mitigation"]
  },
  gis: {
    title: "GIS Mapping & Surveying", 
    description: "Advanced GIS mapping, land surveying, and spatial analysis using cutting-edge technology.",
    icon: "📍",
    features: ["Land Surveying", "GIS Mapping", "Spatial Analysis"]
  },
  subdivisions: {
    title: "Land Subdivisions",
    description: "Professional land subdivision services with full regulatory compliance and documentation.",
    icon: "📋",
    features: ["Title Processing", "Subdivision Plans", "Legal Documentation"]
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Dark Mode Support */}
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-gray-800 dark:from-gray-900 dark:via-black dark:to-gray-800 text-white">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10 dark:opacity-15">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white dark:bg-gray-300 rounded-full mix-blend-soft-light animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-300 dark:bg-white rounded-full mix-blend-soft-light animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gray-400 dark:bg-gray-200 rounded-full mix-blend-soft-light animate-pulse delay-500"></div>
        </div>
        
        {/* Glowing Circles */}
        <div className="absolute inset-0 opacity-30 dark:opacity-20">
          <div className="absolute top-20 right-20 w-80 h-80 border-4 border-white dark:border-gray-400 rounded-full animate-pulse" style={{boxShadow: '0 0 100px rgba(255, 255, 255, 0.1)'}}></div>
          <div className="absolute bottom-32 left-32 w-48 h-48 border-2 border-gray-300 dark:border-gray-500 rounded-full animate-pulse delay-700" style={{boxShadow: '0 0 60px rgba(255, 255, 255, 0.05)'}}></div>
          <div className="absolute top-1/2 right-1/3 w-32 h-32 border-2 border-white dark:border-gray-400 rounded-full animate-pulse delay-1000" style={{boxShadow: '0 0 40px rgba(255, 255, 255, 0.08)'}}></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 border border-gray-400 dark:border-gray-500 rounded-full animate-pulse delay-300" style={{boxShadow: '0 0 30px rgba(255, 255, 255, 0.05)'}}></div>
        </div>
        
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 dark:bg-gray-800/40 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border-2 border-white/50 dark:border-gray-600/50">
              <Star className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">NEMA Licensed • Trusted Since 2010</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="block text-white">Transform Your</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent border-b-4 border-white/20 dark:border-gray-400/30 pb-2">
                Land & Vision
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-gray-300 dark:text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Leading Physical Planning, GIS Specialists & Land Surveyors in Nairobi. 
              From master plans to environmental compliance - we make it happen.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href="/contact"
                className="group bg-white dark:bg-gray-200 text-black dark:text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 dark:hover:bg-white transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-2xl border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-400"
              >
                Get Free Quote
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/services"
                className="group border-2 border-white dark:border-gray-300 text-white dark:text-gray-200 px-8 py-4 rounded-full font-semibold text-lg hover:bg-white dark:hover:bg-gray-200 hover:text-black dark:hover:text-gray-900 transition-all duration-300 flex items-center gap-2 shadow-lg"
              >
                View Services
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="bg-white/5 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30 dark:border-gray-600/40 hover:border-white/50 dark:hover:border-gray-500/60 transition-all">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-gray-300 dark:text-gray-200">Projects Completed</div>
              </div>
              <div className="bg-white/5 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30 dark:border-gray-600/40 hover:border-white/50 dark:hover:border-gray-500/60 transition-all">
                <div className="text-2xl font-bold text-white">5+</div>
                <div className="text-sm text-gray-300 dark:text-gray-200">Years Experience</div>
              </div>
              <div className="bg-white/5 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30 dark:border-gray-600/40 hover:border-white/50 dark:hover:border-gray-500/60 transition-all">
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-sm text-gray-300 dark:text-gray-200">NEMA Compliance</div>
              </div>
              <div className="bg-white/5 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border-2 border-white/30 dark:border-gray-600/40 hover:border-white/50 dark:hover:border-gray-500/60 transition-all">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-sm text-gray-300 dark:text-gray-200">Support Available</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white dark:border-gray-300 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white dark:bg-gray-300 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Grid Section with Dark Mode */}
      <section className="py-24 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4 relative">
              Our Expert Services
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-black dark:bg-white"></div>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive planning and environmental solutions for your development needs in Nairobi and beyond
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Object.entries(SERVICES).map(([key, service], index) => (
              <div
                key={key}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl dark:hover:shadow-gray-700/20 transition-all duration-300 hover:-translate-y-2 border-2 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white"
              >
                <div className="text-4xl mb-4 p-3 bg-black dark:bg-white rounded-full text-white dark:text-black w-fit">{service.icon}</div>
                <h3 className="text-xl font-bold text-black dark:text-white mb-3 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                {service.features && (
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <CheckCircle className="w-4 h-4 text-black dark:text-white" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                <a
                  href={`/services#${key}`}
                  className="inline-flex items-center gap-2 text-black dark:text-white font-semibold hover:gap-3 transition-all duration-300 border-b-2 border-transparent hover:border-black dark:hover:border-white pb-1"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose UPS Section with Dark Mode */}
      <section className="py-24 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-6 relative">
                Why Choose UPS Consulting?
                <div className="absolute -bottom-2 left-0 w-16 h-1 bg-black dark:bg-white"></div>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Located in the heart of Ruiru, we serve the entire Nairobi metropolitan area with 
                professional expertise and local knowledge that makes the difference.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4 group hover:bg-gray-50 dark:hover:bg-gray-700 p-4 rounded-lg transition-all border-l-4 border-transparent hover:border-black dark:hover:border-white">
                  <div className="flex-shrink-0 w-12 h-12 bg-black dark:bg-white rounded-xl flex items-center justify-center">
                    <Award className="w-6 h-6 text-white dark:text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-black dark:text-white mb-2">NEMA Licensed Professionals</h3>
                    <p className="text-gray-600 dark:text-gray-300">Fully licensed and certified for all environmental assessments and compliance work.</p>
                  </div>
                </div>

                <div className="flex gap-4 group hover:bg-gray-50 dark:hover:bg-gray-700 p-4 rounded-lg transition-all border-l-4 border-transparent hover:border-black dark:hover:border-white">
                  <div className="flex-shrink-0 w-12 h-12 bg-gray-800 dark:bg-gray-200 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white dark:text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Local Nairobi Expertise</h3>
                    <p className="text-gray-600 dark:text-gray-300">Deep understanding of local regulations, land laws, and development requirements.</p>
                  </div>
                </div>

                <div className="flex gap-4 group hover:bg-gray-50 dark:hover:bg-gray-700 p-4 rounded-lg transition-all border-l-4 border-transparent hover:border-black dark:hover:border-white">
                  <div className="flex-shrink-0 w-12 h-12 bg-black dark:bg-white rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white dark:text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Fast Turnaround</h3>
                    <p className="text-gray-600 dark:text-gray-300">Quick project delivery without compromising on quality or compliance standards.</p>
                  </div>
                </div>

                <div className="flex gap-4 group hover:bg-gray-50 dark:hover:bg-gray-700 p-4 rounded-lg transition-all border-l-4 border-transparent hover:border-black dark:hover:border-white">
                  <div className="flex-shrink-0 w-12 h-12 bg-gray-800 dark:bg-gray-200 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white dark:text-black" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-black dark:text-white mb-2">Dedicated Support</h3>
                    <p className="text-gray-600 dark:text-gray-300">Personal attention and ongoing support throughout your project lifecycle.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-black to-gray-800 dark:from-gray-900 dark:to-black rounded-3xl p-8 text-white border-4 border-gray-200 dark:border-gray-600">
                {/* Accent circles */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 dark:bg-gray-700/20 rounded-full border-2 border-white/20 dark:border-gray-500/30"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 dark:bg-gray-700/20 rounded-full border-2 border-white/20 dark:border-gray-500/30"></div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6 border-b-2 border-white/20 dark:border-gray-500/30 pb-2">Ready to Start Your Project?</h3>
                  <p className="text-gray-300 dark:text-gray-200 mb-8">
                    Get expert consultation and a detailed quote for your planning, surveying, or environmental assessment needs.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-2 rounded-lg border border-white/20 dark:border-gray-600/30">
                      <Phone className="w-5 h-5 text-white" />
                      <span>+254 714 259 968</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-lg border border-white/20 dark:border-gray-600/30">
                      <Mail className="w-5 h-5 text-white" />
                      <span>info@upsconsulting.co.ke</span>
                    </div>
                    <div className="flex items-start gap-3 p-2 rounded-lg border border-white/20 dark:border-gray-600/30">
                      <MapPin className="w-5 h-5 text-white mt-1" />
                      <span>Ruiru Town, CK Business Center<br/>4th Floor Room No 165</span>
                    </div>
                  </div>

                  <a
                    href="/contact"
                    className="inline-block bg-white dark:bg-gray-200 text-black dark:text-gray-900 px-6 py-3 rounded-full font-semibold mt-6 hover:bg-gray-200 dark:hover:bg-white transition-colors border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-400"
                  >
                    Contact Us Today
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section with Dark Mode */}
      <section className="py-24 bg-black dark:bg-gray-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          {/* Decorative border elements */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white dark:bg-gray-400"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Transform Your Land Development Dreams Into Reality
          </h2>
          <p className="text-xl text-gray-300 dark:text-gray-200 mb-8 max-w-3xl mx-auto">
            Join hundreds of satisfied clients who trust UPS Consulting for their planning, 
            surveying, and environmental compliance needs across Nairobi and Kenya.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-white dark:bg-gray-200 text-black dark:text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 dark:hover:bg-white transition-colors shadow-lg border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-400"
          >
            Start Your Project Today
            <ArrowRight className="w-5 h-5" />
          </a>
          
          {/* Bottom decorative border */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white dark:bg-gray-400"></div>
        </div>
      </section>
    </div>
  )
}