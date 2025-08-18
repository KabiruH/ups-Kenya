import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Phone, Mail, Users, Award, Target, Heart, ArrowRight, CheckCircle, Building, Lightbulb, TrendingUp, Globe } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About Us - Our Story & Team',
  description: 'Learn about UPS Consulting Ltd - Physical Planning, GIS Specialists, and Land Surveyors serving Nairobi since 2017. Meet our expert team and discover our mission.',
  keywords: ['About UPS Consulting', 'Physical Planning Team Nairobi', 'GIS Specialists Kenya', 'Land Surveyors Ruiru', 'Company History', 'Planning Consultants'],
}

const timelineEvents = [
  {
    year: '2017',
    title: 'Foundation & Vision',
    description: 'UPS Consulting Ltd was established in Ruiru with a vision to provide comprehensive physical planning and environmental solutions to the growing Nairobi metropolitan area.',
    icon: Lightbulb,
    color: 'bg-ups-blue-500',
    achievements: ['Company incorporated', 'First office established in Ruiru', 'Initial team of 3 professionals']
  },
  {
    year: '2018',
    title: 'NEMA Licensing & Growth',
    description: 'Achieved NEMA licensing for Environmental Impact Assessments and Environmental Audits, marking our commitment to environmental compliance and sustainability.',
    icon: Award,
    color: 'bg-ups-green-500',
    achievements: ['NEMA license obtained', 'First EIA project completed', 'Team expanded to 8 members']
  },
  {
    year: '2019',
    title: 'GIS & Technology Integration',
    description: 'Invested heavily in GIS technology and remote sensing capabilities, becoming one of the leading GIS specialists in the Nairobi region.',
    icon: Globe,
    color: 'bg-primary',
    achievements: ['Advanced GIS lab established', '50+ mapping projects completed', 'Satellite imagery processing capabilities']
  },
  {
    year: '2020',
    title: 'Digital Transformation',
    description: 'Despite global challenges, we embraced digital solutions, introducing large format printing services and digital consultation capabilities.',
    icon: TrendingUp,
    color: 'bg-ups-green-600',
    achievements: ['Large format printing facility', 'Digital consultation services', '100+ virtual project meetings']
  },
  {
    year: '2021',
    title: 'Regional Expansion',
    description: 'Expanded our services across Central Kenya, completing major master planning projects for residential and commercial developments.',
    icon: Building,
    color: 'bg-ups-blue-600',
    achievements: ['200+ projects completed', 'Regional client base established', 'Master planning expertise recognized']
  },
  {
    year: '2022',
    title: 'Innovation & Excellence',
    description: 'Introduced cutting-edge remote sensing and spatial data analysis services, setting new standards for accuracy and efficiency in the industry.',
    icon: Target,
    color: 'bg-primary',
    achievements: ['Advanced spatial analysis tools', 'Industry recognition awards', '300+ satisfied clients']
  },
  {
    year: '2023',
    title: 'Sustainability Focus',
    description: 'Launched our sustainability initiative, helping clients achieve environmentally responsible development while maintaining economic viability.',
    icon: Heart,
    color: 'bg-ups-green-500',
    achievements: ['Sustainable development focus', 'Green building consultations', 'Environmental advocacy programs']
  },
  {
    year: '2024',
    title: 'Market Leadership',
    description: 'Established ourselves as the leading physical planning and environmental consultancy in the Nairobi metropolitan area with over 500 completed projects.',
    icon: Users,
    color: 'bg-ups-blue-500',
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
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-ups-blue-500 to-ups-green-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20 dark:bg-black/40"></div>
        
        {/* Dark Mode Glowing Circles */}
        <div className="hidden dark:block absolute inset-0 opacity-40">
          <div className="absolute top-20 right-20 w-80 h-80 border-2 border-ups-green-400 rounded-full animate-pulse" style={{boxShadow: '0 0 100px rgba(34, 197, 94, 0.3)'}}></div>
          <div className="absolute bottom-32 left-32 w-48 h-48 border border-primary rounded-full animate-pulse delay-700" style={{boxShadow: '0 0 60px rgba(56, 189, 248, 0.2)'}}></div>
          <div className="absolute top-1/2 right-1/3 w-32 h-32 border border-ups-green-300 rounded-full animate-pulse delay-1000" style={{boxShadow: '0 0 40px rgba(34, 197, 94, 0.15)'}}></div>
        </div>
        
        <div className="relative container-custom section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our Story of Growth
              <span className="block text-yellow-300 dark:text-ups-green-400">& Excellence</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              From humble beginnings in Ruiru to becoming Nairobi's trusted planning and environmental consultancy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm rounded-full px-6 py-3 border border-white/10 dark:border-ups-green-400/20">
                <span className="font-semibold">Founded: 2017</span>
              </div>
              <div className="bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm rounded-full px-6 py-3 border border-white/10 dark:border-ups-green-400/20">
                <span className="font-semibold">500+ Projects</span>
              </div>
              <div className="bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm rounded-full px-6 py-3 border border-white/10 dark:border-ups-green-400/20">
                <span className="font-semibold">15+ Team Members</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Mission & Vision
              </h2>
              <div className="space-y-8">
                <div className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-6 border border-primary/10 dark:border-primary/20">
                  <h3 className="text-xl font-bold text-primary mb-3">Mission</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    To provide comprehensive, sustainable, and innovative physical planning, environmental, 
                    and geospatial solutions that enable responsible development across Kenya while protecting 
                    our natural environment for future generations.
                  </p>
                </div>
                <div className="bg-ups-green-500/5 dark:bg-ups-green-500/10 rounded-2xl p-6 border border-ups-green-500/10 dark:border-ups-green-500/20">
                  <h3 className="text-xl font-bold text-ups-green-600 dark:text-ups-green-400 mb-3">Vision</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    To be East Africa's leading consultancy in sustainable development, recognized for our 
                    expertise in physical planning, environmental stewardship, and innovative geospatial solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-lg dark:hover:shadow-ups-green-500/10 transition-shadow border border-gray-100 dark:border-gray-700">
                  <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{value.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our Journey Through Time
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover how we've grown from a small Ruiru consultancy to Nairobi's leading planning and environmental experts
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-ups-green-500 hidden md:block"></div>
            
            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div
                  key={event.year}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-6 w-6 h-6 rounded-full bg-white dark:bg-gray-800 border-4 border-primary items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>

                  {/* Content Card */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:ml-20' : 'md:mr-20'}`}>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl dark:hover:shadow-ups-green-500/10 transition-shadow p-8 border border-gray-100 dark:border-gray-700">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-12 h-12 ${event.color} rounded-xl flex items-center justify-center`}>
                          <event.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gray-900 dark:text-white">{event.year}</div>
                          <div className="text-lg font-semibold text-primary">{event.title}</div>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                        {event.description}
                      </p>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Achievements:</h4>
                        {event.achievements.map((achievement, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-ups-green-500 flex-shrink-0" />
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

      {/* Team Section */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Expert Team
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
                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl dark:hover:shadow-ups-green-500/10 transition-all duration-300 p-6 border border-gray-100 dark:border-gray-700 hover:-translate-y-2"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-ups-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-10 h-10 text-white" />
                </div>
                
                <div className="text-center mb-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold text-sm">{member.role}</p>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                  {member.description}
                </p>

                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-gray-900 dark:text-white mb-2">Expertise:</h4>
                  {member.expertise.map((skill, idx) => (
                    <div key={idx} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full px-3 py-1 inline-block mr-1 mb-1">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-ups-green-500 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Work with Our Expert Team?
            </h2>
            <p className="text-xl text-blue-100 dark:text-gray-300 mb-8">
              Let's discuss how our experience and expertise can help bring your development project to life
            </p>
            
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center mb-8">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-yellow-300 dark:text-ups-green-400" />
                <span>{SITE_CONFIG.links.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-300 dark:text-ups-green-400" />
                <span>{SITE_CONFIG.links.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-yellow-300 dark:text-ups-green-400" />
                <span>{SITE_CONFIG.links.email}</span>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Get in Touch Today
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}