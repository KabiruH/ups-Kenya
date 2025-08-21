import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Mail, Users, Award, Target, Heart, ArrowRight, CheckCircle, Building, Lightbulb, TrendingUp, Globe } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About Us - Our Story & Team',
  description: 'Learn about UPS Consulting Ltd - Physical Planning, GIS Specialists, and Land Surveyors serving Nairobi since 2020. Meet our expert team and discover our mission.',
  keywords: ['About UPS Consulting', 'Physical Planning Team Nairobi', 'GIS Specialists Kenya', 'Land Surveyors Ruiru', 'Company History', 'Planning Consultants'],
}

const timelineEvents = [
  {
    year: '2020',
    title: 'Foundation & Vision',
    description: 'UPS Consulting Ltd was established in Ruiru with a vision to provide comprehensive physical planning and environmental solutions to the growing Nairobi metropolitan area.',
    icon: Lightbulb,
    achievements: ['Company incorporated', 'First office established in Ruiru', 'Initial team of 3 professionals']
  },
  {
    year: '2021',
    title: 'NEMA Licensing & Growth',
    description: 'Achieved NEMA licensing for Environmental Impact Assessments and Environmental Audits, marking our commitment to environmental compliance and sustainability.',
    icon: Award,
    achievements: ['NEMA license obtained', 'First EIA project completed', 'Team expanded to 8 members']
  },
  {
    year: '2022',
    title: 'GIS & Technology Integration',
    description: 'Invested heavily in GIS technology and remote sensing capabilities, becoming one of the leading GIS specialists in the Nairobi region.',
    icon: Globe,
    achievements: ['Advanced GIS lab established', '50+ mapping projects completed', 'Satellite imagery processing capabilities']
  },
  {
    year: '2023',
    title: 'Digital Transformation',
    description: 'Embraced digital solutions, introducing large format printing services and digital consultation capabilities while expanding our reach across Central Kenya.',
    icon: TrendingUp,
    achievements: ['Large format printing facility', 'Digital consultation services', '200+ projects completed']
  },
  {
    year: '2024',
    title: 'Market Leadership',
    description: 'Established ourselves as the leading physical planning and environmental consultancy in the Nairobi metropolitan area with over 500 completed projects.',
    icon: Users,
    achievements: ['500+ projects milestone', 'Market leadership position', '15+ professional staff']
  }
]

const teamMembers = [
  {
    name: 'Lucy Wangari',
    role: 'Director & Lead Planner',
    description: 'Leading the company with over 15 years of experience in physical planning and environmental assessments.',
    expertise: ['Physical Planning', 'Project Management', 'Client Relations']
  },
  {
    name: 'Daniel Murage',
    role: 'Senior GIS Specialist',
    description: 'Expert in GIS mapping, remote sensing, and spatial data analysis with advanced technical certifications.',
    expertise: ['GIS Mapping', 'Remote Sensing', 'Spatial Analysis']
  }
]

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'We strive for the highest standards in every project, ensuring quality and precision in all our deliverables.'
  },
  {
    icon: Heart,
    title: 'Integrity',
    description: 'Honest, transparent communication and ethical practices form the foundation of our client relationships.'
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We work closely with clients, communities, and stakeholders to achieve sustainable development goals.'
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'Embracing new technologies and methodologies to provide cutting-edge solutions for complex challenges.'
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Minimalist Black & White */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-gray-800 dark:from-black dark:via-gray-900 dark:to-gray-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10 dark:bg-black/20"></div>
        
        {/* Minimalist Geometric Elements */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-20 right-20 w-80 h-80 border border-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-32 left-32 w-48 h-48 border border-gray-400 rounded-full animate-pulse delay-700"></div>
          <div className="absolute top-1/2 right-1/3 w-32 h-32 border border-white rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Story of Growth
              <span className="block text-white border-b-2 border-white/30 dark:border-white/50 pb-2 mt-2 mx-auto w-fit">& Excellence</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              From humble beginnings in Ruiru to becoming Nairobi's trusted planning and environmental consultancy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 dark:border-white/30">
                <span className="font-semibold">Founded: 2020</span>
              </div>
              <div className="bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 dark:border-white/30">
                <span className="font-semibold">500+ Projects</span>
              </div>
              <div className="bg-white/10 dark:bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/30 dark:border-white/30">
                <span className="font-semibold">15+ Team Members</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section - Clean White Layout */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-6 relative">
                Our Mission & Vision
                <div className="absolute -bottom-2 left-0 w-16 h-1 bg-black dark:bg-white"></div>
              </h2>
              <div className="space-y-8">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border-l-4 border-black dark:border-white">
                  <h3 className="text-xl font-bold text-black dark:text-white mb-3">Mission</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    To provide comprehensive, sustainable, and innovative physical planning, environmental, 
                    and geospatial solutions that enable responsible development across Kenya while protecting 
                    our natural environment for future generations.
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 border-l-4 border-gray-600 dark:border-gray-400">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3">Vision</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    To be East Africa's leading consultancy in sustainable development, recognized for our 
                    expertise in physical planning, environmental stewardship, and innovative geospatial solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg dark:hover:shadow-white/10 transition-all duration-300 border-2 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white">
                  <div className="w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-white dark:text-black" />
                  </div>
                  <h4 className="font-semibold text-black dark:text-white mb-2">{value.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section - Minimalist Design */}
      <section className="section-padding bg-gray-100 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4 relative">
              Our Journey Through Time
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-black dark:bg-white"></div>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover how we've grown from a small Ruiru consultancy to Nairobi's leading planning and environmental experts
            </p>
          </div>

          <div className="relative">
            {/* Clean Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-black dark:bg-white hidden md:block"></div>
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={event.year}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Simple Timeline Dot */}
                  <div className="hidden md:flex absolute left-6 w-6 h-6 rounded-full bg-black dark:bg-white border-4 border-white dark:border-gray-900 items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white dark:bg-gray-900"></div>
                  </div>

                  {/* Clean Content Card */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:ml-20' : 'md:mr-20'}`}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl dark:hover:shadow-white/10 transition-all duration-300 p-8 border-2 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-black dark:bg-white rounded-xl flex items-center justify-center">
                          <event.icon className="w-6 h-6 text-white dark:text-black" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-black dark:text-white">{event.year}</div>
                          <div className="text-lg font-semibold text-gray-600 dark:text-gray-300 border-b border-gray-300 dark:border-gray-600 pb-1">{event.title}</div>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                        {event.description}
                      </p>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-black dark:text-white mb-3">Key Achievements:</h4>
                        {event.achievements.map((achievement, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-black dark:text-white flex-shrink-0" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section - Clean Grid Layout */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4 relative">
              Meet Our Expert Team
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-black dark:bg-white"></div>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our diverse team of professionals brings together decades of experience in planning, 
              environmental science, and geospatial technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl dark:hover:shadow-white/10 transition-all duration-300 p-6 border-2 border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white hover:-translate-y-2"
              >
                <div className="w-20 h-20 bg-black dark:bg-white rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-gray-200 dark:border-gray-600">
                  <Users className="w-10 h-10 text-white dark:text-black" />
                </div>
                
                <div className="text-center mb-4">
                  <h3 className="text-lg font-bold text-black dark:text-white mb-1 border-b border-gray-200 dark:border-gray-600 pb-1">{member.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300 font-semibold text-sm">{member.role}</p>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                  {member.description}
                </p>

                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-black dark:text-white mb-2">Expertise:</h4>
                  {member.expertise.map((skill, idx) => (
                    <div key={idx} className="text-xs bg-black dark:bg-white text-white dark:text-black rounded-full px-3 py-1 inline-block mr-1 mb-1 border border-gray-300 dark:border-gray-600">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section - Black Background */}
      <section className="section-padding bg-black dark:bg-black text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center relative">
            {/* Top border decoration */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Work with Our Expert Team?
            </h2>
            <p className="text-xl text-gray-300 dark:text-gray-300 mb-8">
              Let's discuss how our experience and expertise can help bring your development project to life
            </p>
            
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center mb-8">
              <div className="flex items-center gap-3 p-3 rounded-lg border border-white/30">
                <MapPin className="w-5 h-5 text-white" />
                <span>{SITE_CONFIG.links.address}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-white/30">
                <Phone className="w-5 h-5 text-white" />
                <span>{SITE_CONFIG.links.phone}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-white/30">
                <Mail className="w-5 h-5 text-white" />
                <span>{SITE_CONFIG.links.email}</span>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-colors shadow-lg border-2 border-transparent hover:border-gray-300"
            >
              Get in Touch Today
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            {/* Bottom border decoration */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white"></div>
          </div>
        </div>
      </section>
    </div>
  )
}