'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Star, ArrowRight, MessageSquare, Calendar, FileText, Zap } from 'lucide-react'

// Mock SITE_CONFIG for the demo
const SITE_CONFIG = {
    links: {
        address: "CK Business Center"
    }
}

const contactMethods = [
    {
        icon: Phone,
        title: 'Call Us Directly',
        description: 'Speak with our experts immediately',
        value: '+254 714 259 968',
        action: 'tel:+254714259968',
        gradient: 'from-gray-700 to-gray-800',
        available: 'Mon-Fri: 8AM-6PM'
    },
    {
        icon: Mail,
        title: 'Email Us',
        description: 'Send us your project details',
        value: 'info@upsconsulting.co.ke',
        action: 'mailto:info@upsconsulting.co.ke',
        gradient: 'from-gray-600 to-gray-700',
        available: '24/7 Response'
    },
    {
        icon: MessageSquare,
        title: 'WhatsApp Chat',
        description: 'Quick chat for instant responses',
        value: '+254 714 259 968',
        action: 'https://wa.me/254714259968',
        gradient: 'from-black to-gray-700',
        available: 'Mon-Sat: 8AM-8PM'
    },
    {
        icon: MapPin,
        title: 'Visit Our Office',
        description: 'Meet our team in person',
        value: 'Ruiru Town, CK Business Center',
        action: 'https://www.google.com/maps/dir//64065,+Ruiru/@-1.1479347,36.8778927,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x182f47d2bfad3edf:0x4070d26092f07db3!2m2!1d36.9602622!2d-1.1479389?entry=ttu&g_ep=EgoyMDI1MDgxMy4wIKXMDSoASAFQAw%3D%3D',
        gradient: 'from-gray-800 to-black',
        available: 'Mon-Fri: 8AM-5PM'
    }
]

const serviceOptions = [
    { value: 'planning', label: 'Physical Planning & Master Plans' },
    { value: 'eia', label: 'Environmental Impact Assessment (EIA)' },
    { value: 'ea', label: 'Environmental Audit (EA)' },
    { value: 'gis', label: 'GIS Mapping & Surveying' },
    { value: 'subdivisions', label: 'Land Subdivisions' },
    { value: 'printing', label: 'Large Format Printing' },
    { value: 'consultation', label: 'General Consultation' },
    { value: 'other', label: 'Other Services' }
]

const projectTypes = [
    'Residential Development',
    'Commercial Development',
    'Industrial Project',
    'Infrastructure Development',
    'Land Subdivision',
    'Environmental Compliance',
    'Existing Project Audit',
    'Other'
]

const budgetRanges = [
    'Under KES 100,000',
    'KES 100,000 - 300,000',
    'KES 300,000 - 500,000',
    'KES 500,000 - 1,000,000',
    'Above KES 1,000,000',
    'Prefer to discuss'
]

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        projectType: '',
        budget: '',
        timeline: '',
        location: '',
        message: '',
        hearAbout: ''
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleInputChange = (e: { target: { name: any; value: any } }) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: { preventDefault: () => void }) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000))

        setIsSubmitting(false)
        setIsSubmitted(true)

        // Reset form after success
        setTimeout(() => {
            setIsSubmitted(false)
            setFormData({
                name: '', email: '', phone: '', company: '', service: '',
                projectType: '', budget: '', timeline: '', location: '', message: '', hearAbout: ''
            })
        }, 5000)
    }

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 dark:from-gray-900 dark:via-black dark:to-gray-800 text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-white rounded-full mix-blend-soft-light animate-pulse"></div>
                    <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gray-400 rounded-full mix-blend-soft-light animate-pulse delay-1000"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-white/10 dark:bg-gray-800/40 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/20 dark:border-gray-600/30">
                            <Star className="w-5 h-5 text-white" />
                            <span className="font-semibold">Free Consultation & Quote Available</span>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            <span className="block">Let's Bring Your</span>
                            <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                Project to Life
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                            Ready to start your development project? Get expert consultation and a detailed quote
                            from Nairobi's leading planning and environmental specialists.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                                <Zap className="w-6 h-6 text-white mx-auto mb-2" />
                                <div className="font-semibold">Quick Response</div>
                                <div className="text-sm text-gray-300">Within 2 hours</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                                <FileText className="w-6 h-6 text-white mx-auto mb-2" />
                                <div className="font-semibold">Free Quote</div>
                                <div className="text-sm text-gray-300">Detailed proposal</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/10">
                                <CheckCircle className="w-6 h-6 text-white mx-auto mb-2" />
                                <div className="font-semibold">Expert Advice</div>
                                <div className="text-sm text-gray-300">Professional guidance</div>
                            </div>
                        </div>

                        <a
                            href="#contact-form"
                            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-colors shadow-lg"
                        >
                            Get Your Free Quote
                            <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </section>

            {/* Contact Methods */}
            <section className="py-24 bg-gray-100 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Multiple Ways to Reach Us
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Choose the method that works best for you
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {contactMethods.map((method, index) => (
                            <a
                                key={index}
                                href={method.action}
                                className="group block bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl dark:hover:shadow-gray-700/20 transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
                            >
                                <div className={`w-12 h-12 bg-gradient-to-r ${method.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <method.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{method.title}</h3>
                                <p className="text-gray-600 dark:text-gray-300 text-sm mb-3">{method.description}</p>
                                <p className="font-semibold text-black dark:text-white mb-2">{method.value}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{method.available}</p>
                            </a>
                        ))}
                    </div>

                    {/* Office Information */}
                    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-200 dark:border-gray-700">
                        <div className="grid lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Visit Our Office</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-5 h-5 text-black dark:text-white mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-white">Address</p>
                                            <p className="text-gray-600 dark:text-gray-300">{SITE_CONFIG.links.address}</p>
                                            <p className="text-gray-600 dark:text-gray-300">Ruiru Town, Kiambu County</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <Clock className="w-5 h-5 text-gray-700 dark:text-gray-300 flex-shrink-0" />
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-white">Office Hours</p>
                                            <p className="text-gray-600 dark:text-gray-300">Monday - Friday: 8:00 AM - 6:00 PM</p>
                                            <p className="text-gray-600 dark:text-gray-300">Saturday: 9:00 AM - 2:00 PM</p>
                                            <p className="text-gray-600 dark:text-gray-300">Sunday: Closed</p>
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <a
                                            href="https://www.google.com/maps/place/UPS+CONSULTING+LTD-Physical+Planner,GIS+Specialists+and+Land+surveyors/@-1.1478451,36.960174,21z/data=!4m14!1m7!3m6!1s0x182f47d2bfad3edf:0x4070d26092f07db3!2sUPS+CONSULTING+LTD-Physical+Planner,GIS+Specialists+and+Land+surveyors!8m2!3d-1.1479359!4d36.9602947!16s%2Fg%2F11lgxvryfx!3m5!1s0x182f47d2bfad3edf:0x4070d26092f07db3!8m2!3d-1.1479359!4d36.9602947!16s%2Fg%2F11lgxvryfx?entry=ttu&g_ep=EgoyMDI1MDgxMy4wIKXMDSoASAFQAw%3D%3D"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
                                        >
                                            Get Directions
                                            <ArrowRight className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl p-6 text-center">
                                <div className="w-20 h-20 bg-black dark:bg-white rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <MapPin className="w-10 h-10 text-white dark:text-black" />
                                </div>
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Easy to Find</h4>
                                <p className="text-gray-600 dark:text-gray-300 mb-4">
                                    Located in the heart of Ruiru Town, easily accessible from Nairobi and surrounding areas.
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Free parking available • Wheelchair accessible • Public transport nearby
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact-form" className="py-24 bg-white dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                Get Your Free Project Quote
                            </h2>
                            <p className="text-xl text-gray-600 dark:text-gray-300">
                                Tell us about your project and we'll provide a detailed quote within 24 hours
                            </p>
                        </div>

                        {isSubmitted ? (
                            <div className="bg-gray-50 border border-gray-300 dark:bg-gray-800 dark:border-gray-600 rounded-2xl p-8 text-center">
                                <CheckCircle className="w-16 h-16 text-gray-700 dark:text-gray-300 mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Thank You!</h3>
                                <p className="text-gray-700 dark:text-gray-300 mb-4">
                                    Your message has been sent successfully. We'll get back to you within 2 hours.
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Check your email for a confirmation and next steps.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    {/* Personal Information */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                            placeholder="+254 XXX XXX XXX"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Company/Organization
                                        </label>
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                            placeholder="Your company name"
                                        />
                                    </div>

                                    {/* Service Information */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Service Needed *
                                        </label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleInputChange}
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                        >
                                            <option value="">Select a service</option>
                                            {serviceOptions.map(option => (
                                                <option key={option.value} value={option.value}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Project Type
                                        </label>
                                        <select
                                            name="projectType"
                                            value={formData.projectType}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                        >
                                            <option value="">Select project type</option>
                                            {projectTypes.map(type => (
                                                <option key={type} value={type}>{type}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Budget Range
                                        </label>
                                        <select
                                            name="budget"
                                            value={formData.budget}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                        >
                                            <option value="">Select budget range</option>
                                            {budgetRanges.map(range => (
                                                <option key={range} value={range}>{range}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Project Timeline
                                        </label>
                                        <input
                                            type="text"
                                            name="timeline"
                                            value={formData.timeline}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                            placeholder="When do you need this completed?"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                            Project Location
                                        </label>
                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                            placeholder="Where is your project located?"
                                        />
                                    </div>
                                </div>

                                {/* Message */}
                                <div className="mb-6">
                                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                        Project Details *
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        required
                                        rows={5}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors resize-none"
                                        placeholder="Please describe your project in detail. Include any specific requirements, challenges, or questions you have..."
                                    ></textarea>
                                </div>

                                {/* How did you hear about us */}
                                <div className="mb-8">
                                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                                        How did you hear about us?
                                    </label>
                                    <select
                                        name="hearAbout"
                                        value={formData.hearAbout}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-black dark:focus:border-white focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 outline-none transition-colors"
                                    >
                                        <option value="">Please select</option>
                                        <option value="google">Google Search</option>
                                        <option value="referral">Referral from friend/colleague</option>
                                        <option value="social">Social Media</option>
                                        <option value="website">Company Website</option>
                                        <option value="advertisement">Advertisement</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                {/* Submit Button */}
                                <div className="text-center">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="inline-flex items-center gap-3 bg-gradient-to-r from-black to-gray-700 dark:from-white dark:to-gray-300 text-white dark:text-black px-8 py-4 rounded-full font-semibold text-lg hover:from-gray-800 hover:to-gray-600 dark:hover:from-gray-200 dark:hover:to-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin"></div>
                                                Sending Message...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5" />
                                                Send Message & Get Quote
                                            </>
                                        )}
                                    </button>

                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                                        We'll respond within 2 hours during business hours
                                    </p>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-gray-100 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300">
                            Quick answers to common questions
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto grid gap-6">
                        {[
                            {
                                q: "How quickly can you provide a quote?",
                                a: "We provide detailed quotes within 24 hours for most projects. For urgent requests, we can provide preliminary estimates within 2 hours during business hours."
                            },
                            {
                                q: "Do you work outside of Nairobi?",
                                a: "Yes! While we're based in Ruiru, we serve clients across Central Kenya including Nairobi, Kiambu, Murang'a, Nyeri, and surrounding counties."
                            },
                            {
                                q: "What documents do I need for an EIA?",
                                a: "For EIA services, you'll typically need project drawings, site location maps, project description, and any existing environmental studies. We'll guide you through the complete requirements during consultation."
                            },
                            {
                                q: "How much does a master plan cost?",
                                a: "Master plan costs vary based on project size, complexity, and timeline. Our planning services start from KES 150,000. Contact us for a detailed quote based on your specific project."
                            },
                            {
                                q: "Are your services NEMA compliant?",
                                a: "Absolutely! We are fully NEMA licensed and all our environmental services meet or exceed NEMA requirements. We guarantee 100% regulatory compliance."
                            }
                        ].map((faq, index) => (
                            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{faq.q}</h3>
                                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}