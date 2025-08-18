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
    gradient: 'from-ups-blue-500 to-ups-blue-600',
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
    ],
    pricing: 'From KES 150,000',
    timeline: '2-6 weeks',
    certifications: ['Registered Planners', 'County Approved']
  },
  {
    id: 'eia',
    title: 'Environmental Impact Assessment (EIA)',
    subtitle: 'NEMA Licensed Environmental Services',
    description: 'Ensure your project meets all environmental standards with our NEMA-licensed EIA services. We provide comprehensive environmental assessments that guarantee compliance and sustainability.',
    icon: '🌍',
    gradient: 'from-ups-green-500 to-ups-green-600',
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
    ],
    pricing: 'From KES 200,000',
    timeline: '4-8 weeks',
    certifications: ['NEMA Licensed', 'EIA Certified Experts']
  },
  {
    id: 'ea',
    title: 'Environmental Audit (EA)',
    subtitle: 'Compliance & Performance Monitoring',
    description: 'Maintain environmental compliance with our thorough environmental audit services. We help existing projects stay compliant and identify improvement opportunities.',
    icon: '📊',
    gradient: 'from-primary to-ups-blue-500',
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
    ],
    pricing: 'From KES 100,000',
    timeline: '1-3 weeks',
    certifications: ['Environmental Auditors', 'NEMA Approved']
  },
  {
    id: 'gis',
    title: 'GIS Mapping & Surveying',
    subtitle: 'Advanced Geospatial Solutions',
    description: 'Leverage cutting-edge GIS technology for precise mapping and spatial analysis. Our advanced systems provide accurate data for informed decision-making.',
    icon: '🗺️',
    gradient: 'from-ups-green-500 to-primary',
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
    ],
    pricing: 'From KES 80,000',
    timeline: '1-4 weeks',
    certifications: ['Licensed Surveyors', 'GIS Certified']
  },
  {
    id: 'subdivisions',
    title: 'Land Subdivisions',
    subtitle: 'Property Development Solutions',
    description: 'Professional land subdivision services with complete legal documentation. We handle the entire process from planning to final approval.',
    icon: '📐',
    gradient: 'from-ups-blue-600 to-ups-green-500',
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
    ],
    pricing: 'From KES 120,000',
    timeline: '3-8 weeks',
    certifications: ['Licensed Surveyors', 'Legal Compliance']
  },
  {
    id: 'printing',
    title: 'Large Format Printing',
    subtitle: 'Professional Printing Services',
    description: 'High-quality large format printing from A4 to A0. Perfect for blueprints, maps, CAD drawings, and professional presentations.',
    icon: '🖨️',
    gradient: 'from-primary to-ups-blue-600',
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
    ],
    pricing: 'From KES 500 per print',
    timeline: '1-2 days',
    certifications: ['Professional Printing', 'Quality Guaranteed']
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
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-ups-blue-500 via-primary to-ups-green-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20 dark:opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white dark:bg-ups-green-400 rounded-full mix-blend-soft-light animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-300 dark:bg-primary rounded-full mix-blend-soft-light animate-pulse delay-1000"></div>
        </div>

        {/* Dark Mode Glowing Circles */}
        <div className="hidden dark:block absolute inset-0 opacity-40">
          <div className="absolute top-32 right-32 w-72 h-72 border-2 border-ups-green-400 rounded-full animate-pulse" style={{boxShadow: '0 0 80px rgba(34, 197, 94, 0.2)'}}></div>
          <div className="absolute bottom-40 left-40 w-48 h-48 border border-primary rounded-full animate-pulse delay-700" style={{boxShadow: '0 0 60px rgba(56, 189, 248, 0.15)'}}></div>
        </div>

        <div className="relative container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/10 dark:border-ups-green-400/20">
              <Star className="w-5 h-5 text-yellow-300 dark:text-ups-green-400" />
              <span className="font-semibold">Complete Planning & Environmental Solutions</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="block">Professional Services</span>
              <span className="block bg-gradient-to-r from-yellow-300 to-green-300 bg-clip-text text-transparent">
                That Deliver Results
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-blue-100 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              From master planning to environmental compliance, we provide comprehensive solutions 
              for all your development needs in Nairobi and beyond.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10 dark:border-ups-green-400/20">
                <div className="text-2xl font-bold text-yellow-300 dark:text-ups-green-400">6</div>
                <div className="text-sm">Core Services</div>
              </div>
              <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10 dark:border-ups-green-400/20">
                <div className="text-2xl font-bold text-yellow-300 dark:text-ups-green-400">500+</div>
                <div className="text-sm">Projects</div>
              </div>
              <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10 dark:border-ups-green-400/20">
                <div className="text-2xl font-bold text-yellow-300 dark:text-ups-green-400">100%</div>
                <div className="text-sm">Compliance</div>
              </div>
              <div className="bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10 dark:border-ups-green-400/20">
                <div className="text-2xl font-bold text-yellow-300 dark:text-ups-green-400">24/7</div>
                <div className="text-sm">Support</div>
              </div>
            </div>

            <Link
              href="#services"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Explore Our Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Complete Service Portfolio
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
                className="group bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl dark:hover:shadow-ups-green-500/10 transition-all duration-500 overflow-hidden border border-gray-100 dark:border-gray-700 hover:-translate-y-1"
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${service.gradient} text-white p-8`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">{service.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                      <p className="text-blue-100">{service.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-blue-100 leading-relaxed">{service.description}</p>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Quick Info */}
                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div className="text-center">
                      <div className="font-bold text-primary">{service.pricing}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Starting Price</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-ups-green-600">{service.timeline}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Timeline</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-ups-blue-600 dark:text-ups-blue-400">Certified</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">Professionals</div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">What's Included:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-ups-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Benefits:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/contact"
                      className="flex-1 bg-primary text-white px-6 py-3 rounded-full font-semibold text-center hover:bg-primary/90 transition-colors"
                    >
                      Get Quote
                    </Link>
                    <Link
                      href="/contact"
                      className="flex-1 border-2 border-primary text-primary dark:text-primary px-6 py-3 rounded-full font-semibold text-center hover:bg-primary hover:text-white dark:hover:text-white transition-colors"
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

      {/* Why Choose Us */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose UPS Consulting?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We combine technical expertise with local knowledge to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg dark:hover:shadow-ups-green-500/10 transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-gray-800"
              >
                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Real feedback from satisfied clients across Nairobi and Central Kenya
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl dark:hover:shadow-ups-green-500/10 transition-shadow border border-gray-100 dark:border-gray-700"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                  <div className="text-sm text-primary">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-ups-green-500 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get a free consultation and detailed quote for your planning, environmental, or surveying needs
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-8">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-300" />
                <span>+254 712 571 118</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-yellow-300" />
                <span>info@upsconsulting.co.ke</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                Get Free Quote
              </Link>
              <Link
                href="tel:+254712571118"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-primary transition-colors"
              >
                Call Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}