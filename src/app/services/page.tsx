import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Star, Clock, Award, Phone, Mail, Download, Zap, Shield, TrendingUp, Users, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Services - Physical Planning, GIS & Environmental Solutions',
  description: 'Comprehensive physical planning, GIS mapping, land surveying, EIA, environmental audits, and large format printing services in Nairobi. NEMA licensed professionals.',
  keywords: ['Physical Planning Nairobi', 'GIS Mapping Kenya', 'EIA Services', 'Land Surveying', 'Environmental Audit', 'Master Plans', 'NEMA License', 'Large Format Printing'],
}

const services = [
  {
    id: 'planning',
    title: 'Physical Planning & Master Plans',
    subtitle: 'Comprehensive Development Planning',
    description: 'Transform your vision into reality with our expert physical planning services. From residential developments to commercial complexes, we create sustainable master plans that comply with all regulations.',
    icon: '🏗️',
    features: [
      'Residential & Commercial Master Plans',
      'Change of Use Applications',
      'Development Control & Compliance',
      'Zoning & Land Use Planning',
      'Subdivision Planning',
      'Infrastructure Planning'
    ],
    benefits: [
      'Regulatory Compliance Guaranteed',
      'Faster Approval Process',
      'Sustainable Development Focus',
      'Cost-Effective Solutions'
    ],
    process: [
      'Site Analysis & Assessment',
      'Stakeholder Consultation',
      'Concept Development',
      'Detailed Planning',
      'Approval & Implementation'
    ]
  },
  {
    id: 'eia',
    title: 'Environmental Impact Assessment (EIA)',
    subtitle: 'NEMA Licensed Environmental Services',
    description: 'Ensure your project meets all environmental standards with our NEMA-licensed EIA services. We provide comprehensive environmental assessments that guarantee compliance and sustainability.',
    icon: '🌍',
    features: [
      'Full Environmental Impact Studies',
      'NEMA License Applications',
      'Environmental Management Plans',
      'Baseline Environmental Studies',
      'Public Participation Programs',
      'Environmental Monitoring'
    ],
    benefits: [
      'NEMA License Guarantee',
      '100% Compliance Record',
      'Expert Environmental Team',
      'Fast-Track Processing'
    ],
    process: [
      'Project Screening',
      'Scoping & Terms of Reference',
      'Impact Assessment',
      'Mitigation Measures',
      'NEMA Submission & Approval'
    ]
  },
  {
    id: 'ea',
    title: 'Environmental Audit (EA)',
    subtitle: 'Compliance & Performance Monitoring',
    description: 'Maintain environmental compliance with our thorough environmental audit services. We help existing projects stay compliant and identify improvement opportunities.',
    icon: '📊',
    features: [
      'Environmental Compliance Audits',
      'Performance Monitoring',
      'Waste Management Audits',
      'Air & Water Quality Assessment',
      'Compliance Reporting',
      'Corrective Action Plans'
    ],
    benefits: [
      'Compliance Assurance',
      'Risk Mitigation',
      'Cost Savings',
      'Regulatory Peace of Mind'
    ],
    process: [
      'Audit Planning',
      'Site Inspection',
      'Data Collection & Analysis',
      'Report Generation',
      'Follow-up & Monitoring'
    ]
  },
  {
    id: 'gis',
    title: 'GIS Mapping & Surveying',
    subtitle: 'Advanced Geospatial Solutions',
    description: 'Leverage cutting-edge GIS technology for precise mapping and spatial analysis. Our advanced systems provide accurate data for informed decision-making.',
    icon: '🗺️',
    features: [
      'Topographical Mapping',
      'Boundary Surveys',
      'Remote Sensing & Satellite Imagery',
      'Spatial Data Analysis',
      'Digital Mapping Solutions',
      'GPS Coordinate Mapping'
    ],
    benefits: [
      'High Precision Accuracy',
      'Advanced Technology',
      'Quick Turnaround',
      'Digital Deliverables'
    ],
    process: [
      'Project Planning',
      'Field Data Collection',
      'Data Processing',
      'Map Production',
      'Quality Assurance & Delivery'
    ]
  },
  {
    id: 'subdivisions',
    title: 'Land Subdivisions',
    subtitle: 'Property Development Solutions',
    description: 'Professional land subdivision services with complete legal documentation. We handle the entire process from planning to final approval.',
    icon: '📐',
    features: [
      'Property Subdivision Planning',
      'Legal Documentation',
      'Survey Plans & Beacons',
      'Title Processing Support',
      'Land Advocacy Reports',
      'Subdivision Approvals'
    ],
    benefits: [
      'Complete Legal Support',
      'Faster Processing',
      'Expert Documentation',
      'Regulatory Compliance'
    ],
    process: [
      'Site Survey & Analysis',
      'Subdivision Planning',
      'Documentation Preparation',
      'Approval Applications',
      'Final Registration'
    ]
  },
  {
    id: 'printing',
    title: 'Large Format Printing',
    subtitle: 'Professional Printing Services',
    description: 'High-quality large format printing from A4 to A0. Perfect for blueprints, maps, CAD drawings, and professional presentations.',
    icon: '🖨️',
    features: [
      'A4 to A0 Format Printing',
      'Blueprint & Technical Drawings',
      'CAD & GIS Map Printing',
      'Architectural Plans',
      'Engineering Drawings',
      'Presentation Materials'
    ],
    benefits: [
      'Professional Quality',
      'Quick Turnaround',
      'Competitive Pricing',
      'Various Paper Types'
    ],
    process: [
      'File Submission',
      'Quality Check',
      'Printing & Finishing',
      'Quality Control',
      'Delivery or Pickup'
    ]
  }
]

const whyChooseUs = [
  {
    icon: Award,
    title: 'NEMA Licensed Professionals',
    description: 'Fully certified and licensed for all environmental and planning services'
  },
  {
    icon: Clock,
    title: 'Fast Turnaround Times',
    description: 'Quick project delivery without compromising on quality standards'
  },
  {
    icon: Shield,
    title: '100% Compliance Guarantee',
    description: 'All our services meet regulatory requirements and industry standards'
  },
  {
    icon: TrendingUp,
    title: 'Advanced Technology',
    description: 'Latest GIS, remote sensing, and digital mapping technologies'
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: '15+ experienced professionals with diverse technical expertise'
  },
  {
    icon: MapPin,
    title: 'Local Expertise',
    description: 'Deep knowledge of Nairobi and Central Kenya regulations'
  }
]

const testimonials = [
  {
    name: 'John Mwangi',
    role: 'Real Estate Developer',
    company: 'Mwangi Properties Ltd',
    content: 'UPS Consulting delivered our master plan ahead of schedule. Their expertise in Nairobi regulations saved us months of delays.',
    rating: 5
  },
  {
    name: 'Grace Njoroge',
    role: 'Environmental Manager',
    company: 'KenBuild Construction',
    content: 'The EIA process was seamless. NEMA approval came through without any issues thanks to their thorough work.',
    rating: 5
  },
  {
    name: 'David Kimani',
    role: 'Architect',
    company: 'Kimani & Associates',
    content: 'Their GIS mapping services are incredibly accurate. The digital deliverables exceeded our expectations.',
    rating: 5
  }
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Black & White */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-gray-800 dark:from-black dark:via-gray-900 dark:to-gray-800 text-white overflow-hidden">
        {/* Minimalist Background Elements */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-soft-light animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-300 rounded-full mix-blend-soft-light animate-pulse delay-1000"></div>
        </div>

        {/* Glowing Border Circles */}
        <div className="absolute inset-0 opacity-20 dark:opacity-30">
          <div className="absolute top-32 right-32 w-72 h-72 border-2 border-white rounded-full animate-pulse" style={{boxShadow: '0 0 80px rgba(255, 255, 255, 0.1)'}}></div>
          <div className="absolute bottom-40 left-40 w-48 h-48 border border-gray-400 rounded-full animate-pulse delay-700" style={{boxShadow: '0 0 60px rgba(255, 255, 255, 0.05)'}}></div>
        </div>

        <div className="relative container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border-2 border-white/30 dark:border-white/30">
              <Star className="w-5 h-5 text-white" />
              <span className="font-semibold text-white">Complete Planning & Environmental Solutions</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="block text-white">Professional Services</span>
              <span className="block text-white border-b-4 border-white/30 dark:border-white/50 pb-2 mt-2">
                That Deliver Results
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              From master planning to environmental compliance, we provide comprehensive solutions 
              for all your development needs in Nairobi and beyond.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border-2 border-white/30 dark:border-white/30">
                <div className="text-2xl font-bold text-white">6</div>
                <div className="text-sm text-gray-300">Core Services</div>
              </div>
              <div className="bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border-2 border-white/30 dark:border-white/30">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-gray-300">Projects</div>
              </div>
              <div className="bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border-2 border-white/30 dark:border-white/30">
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-sm text-gray-300">Compliance</div>
              </div>
              <div className="bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border-2 border-white/30 dark:border-white/30">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-sm text-gray-300">Support</div>
              </div>
            </div>

            <Link
              href="#services"
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-colors shadow-lg border-2 border-transparent hover:border-gray-300"
            >
              Explore Our Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid - Light Gray Background */}
      <section id="services" className="section-padding bg-gray-100 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4 relative">
              Complete Service Portfolio
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-black dark:bg-white"></div>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Everything you need for successful development projects, from initial planning to final approvals
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className="group bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl dark:hover:shadow-white/10 transition-all duration-500 overflow-hidden border-2 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white hover:-translate-y-1"
              >
                {/* Header - Black Background */}
                <div className="bg-black dark:bg-gradient-to-r dark:from-black dark:to-gray-800 text-white p-8 border-b-2 border-gray-200 dark:border-gray-600">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl bg-white dark:bg-gray-800 rounded-full w-16 h-16 flex items-center justify-center">{service.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                      <p className="text-gray-300 dark:text-gray-300 border-b border-gray-500 dark:border-gray-500 pb-1 inline-block">{service.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 dark:text-gray-300 leading-relaxed">{service.description}</p>
                </div>

                {/* Content */}
                <div className="p-8">

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-black dark:text-white mb-3 border-b-2 border-gray-200 dark:border-gray-600 pb-1">What's Included:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-black dark:text-white flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-black dark:text-white mb-3 border-b-2 border-gray-200 dark:border-gray-600 pb-1">Key Benefits:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-black dark:text-white flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/contact"
                      className="flex-1 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full font-semibold text-center hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors border-2 border-transparent hover:border-gray-600 dark:hover:border-gray-400"
                    >
                      Get Quote
                    </Link>
                    <Link
                      href="/contact"
                      className="flex-1 border-2 border-black dark:border-white text-black dark:text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Pure White */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4 relative">
              Why Choose UPS Consulting?
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-black dark:bg-white"></div>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We combine technical expertise with local knowledge to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:shadow-lg dark:hover:shadow-white/10 transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-gray-800 hover:border-black dark:hover:border-white"
              >
                <div className="w-16 h-16 bg-black dark:bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-gray-800 dark:group-hover:bg-gray-200 transition-colors">
                  <item.icon className="w-8 h-8 text-white dark:text-black" />
                </div>
                <h3 className="text-lg font-bold text-black dark:text-white mb-3 border-b border-gray-200 dark:border-gray-600 pb-1">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Light Gray */}
      <section className="section-padding bg-gray-100 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-4 relative">
              What Our Clients Say
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-black dark:bg-white"></div>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Real feedback from satisfied clients across Nairobi and Central Kenya
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl dark:hover:shadow-white/10 transition-all duration-300 border-2 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white hover:-translate-y-1"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-black dark:text-white fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="border-t-2 border-gray-200 dark:border-gray-600 pt-4">
                  <div className="font-semibold text-black dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                  <div className="text-sm text-black dark:text-white font-medium">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Black Background */}
      <section className="section-padding bg-black dark:bg-black text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center relative">
            {/* Top border decoration */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 dark:text-gray-300 mb-8">
              Get a free consultation and detailed quote for your planning, environmental, or surveying needs
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8">
              <div className="flex items-center gap-3 p-3 rounded-lg border border-white/30">
                <Phone className="w-5 h-5 text-white" />
                <span>+254 714 259 968</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-white/30">
                <Mail className="w-5 h-5 text-white" />
                <span>info@upsconsulting.co.ke</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-colors shadow-lg border-2 border-transparent hover:border-gray-300"
              >
                Get Free Quote
              </Link>
              <Link
                href="tel:+254714259968"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-colors"
              >
                Call Now
              </Link>
            </div>
            
            {/* Bottom border decoration */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white"></div>
          </div>
        </div>
      </section>
    </div>
  )
}