import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { 
  Users, 
  Search, 
  UserCheck, 
  Handshake, 
  Heart, 
  Coffee, 
  Home, 
  Briefcase,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  Star,
  ArrowRight,
  Menu,
  X
} from 'lucide-react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const services = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "Sourcing on Multiple Social Media Platforms",
      description: "We leverage advanced sourcing techniques across LinkedIn, Indeed, and other professional networks to find the best candidates for your positions."
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Comprehensive Resume Screening",
      description: "Our expert team thoroughly reviews and screens all applicants to ensure they meet your specific requirements and qualifications."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Professional Interviews",
      description: "We conduct in-depth interviews to assess candidates' skills, cultural fit, and career goals before presenting them to you."
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: "Strategic Placement",
      description: "We facilitate the entire placement process, from offer negotiation to onboarding, ensuring a smooth transition for both parties."
    }
  ]

  const expertise = [
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Healthcare",
      description: "Whether you're looking for top executives, clinical specialists, or administrative staff, we're committed to helping you build an outstanding healthcare team with the right expertise and compassion.",
      image: "/api/placeholder/400/300"
    },
    {
      icon: <Coffee className="w-12 h-12" />,
      title: "Hospitality",
      description: "Recruiting for a culture of respect, service excellence, and continuous improvement requires a thorough and strategic approach. We excel at effective interviewing and selection processes for any hospitality position.",
      image: "/api/placeholder/400/300"
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: "Senior Living",
      description: "We understand the unique challenges of the senior living industry, including regulatory compliance, specialized caregiving needs, and the requirement for both healthcare and hospitality skills.",
      image: "/api/placeholder/400/300"
    },
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: "Executive Search",
      description: "By leveraging our expertise, resources, and extensive networks, we help you overcome the challenges associated with recruiting for critical leadership positions.",
      image: "/api/placeholder/400/300"
    }
  ]

  const process = [
    {
      step: "01",
      title: "Schedule a Consultation",
      description: "We start with a detailed consultation to understand your specific hiring needs, company culture, and position requirements."
    },
    {
      step: "02", 
      title: "Multi-Platform Posting",
      description: "We post your positions across multiple social media platforms and professional networks to maximize candidate reach."
    },
    {
      step: "03",
      title: "Resume Review & Screening",
      description: "Our team thoroughly reviews resumes and conducts initial screenings to identify the most qualified candidates."
    },
    {
      step: "04",
      title: "On-Site Interviews",
      description: "We coordinate and facilitate on-site interviews between you and pre-screened candidates who meet your criteria."
    },
    {
      step: "05",
      title: "Offer Negotiation & Placement",
      description: "We assist with offer negotiations and finalize the placement of your new hire, ensuring a smooth transition."
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      title: "HR Director, Regional Medical Center",
      content: "Catalyst People Solutions helped us fill critical nursing positions in record time. Their understanding of healthcare requirements is exceptional.",
      rating: 5
    },
    {
      name: "Michael Chen",
      title: "General Manager, Luxury Resort",
      content: "The quality of candidates they provided was outstanding. They truly understand what makes a great hospitality professional.",
      rating: 5
    },
    {
      name: "Lisa Rodriguez",
      title: "CEO, Senior Living Community",
      content: "Their expertise in senior living recruitment is unmatched. They found us the perfect administrator who transformed our operations.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Custom CSS for brand colors */}
      <style jsx>{`
        .brand-purple { background: linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%); }
        .brand-cyan { background: linear-gradient(135deg, #06B6D4 0%, #67E8F9 100%); }
        .brand-dark { background: linear-gradient(135deg, #1E1B4B 0%, #312E81 100%); }
        .text-brand-purple { color: #8B5CF6; }
        .text-brand-cyan { color: #06B6D4; }
        .border-brand-purple { border-color: #8B5CF6; }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full brand-purple flex items-center justify-center">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
              </div>
              <div className="ml-3">
                <span className="text-xl font-bold text-gray-900">Catalyst People Solutions</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#home" className="text-gray-900 hover:text-brand-purple transition-colors">Home</a>
                <a href="#services" className="text-gray-900 hover:text-brand-purple transition-colors">Services</a>
                <a href="#expertise" className="text-gray-900 hover:text-brand-purple transition-colors">Expertise</a>
                <a href="#about" className="text-gray-900 hover:text-brand-purple transition-colors">About</a>
                <a href="#contact" className="text-gray-900 hover:text-brand-purple transition-colors">Contact</a>
                <Button className="brand-purple text-white hover:opacity-90 transition-opacity">
                  Get Started
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a href="#home" className="block px-3 py-2 text-gray-900 hover:text-brand-purple">Home</a>
              <a href="#services" className="block px-3 py-2 text-gray-900 hover:text-brand-purple">Services</a>
              <a href="#expertise" className="block px-3 py-2 text-gray-900 hover:text-brand-purple">Expertise</a>
              <a href="#about" className="block px-3 py-2 text-gray-900 hover:text-brand-purple">About</a>
              <a href="#contact" className="block px-3 py-2 text-gray-900 hover:text-brand-purple">Contact</a>
              <div className="px-3 py-2">
                <Button className="w-full brand-purple text-white">Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 brand-purple text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                  <span className="text-3xl font-bold text-brand-purple">C</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                CATALYST<br />
                <span className="text-cyan-300">PEOPLE SOLUTIONS</span>
              </h1>
            </div>
            <h2 className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Welcome to Catalyst People Solutions, where we connect employers and job seekers 
              through personalized, precision-driven recruiting services!
            </h2>
            <p className="text-lg mb-10 max-w-3xl mx-auto opacity-90 leading-relaxed">
              Our commitment is to provide highly personalized recruiting services that are finely tuned 
              to the needs of both employers and job seekers. We believe in creating meaningful connections 
              by understanding your specific requirements and industry language.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-brand-purple hover:bg-gray-100 transition-colors">
                Book a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive recruiting solutions tailored to your specific industry needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full brand-purple flex items-center justify-center text-white mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section id="expertise" className="py-20 brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Areas of Expertise</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Specialized recruiting solutions across key industries
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {expertise.map((area, index) => (
              <Card key={index} className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors duration-300">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="text-cyan-300 mr-4">
                      {area.icon}
                    </div>
                    <CardTitle className="text-2xl">{area.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-200 text-base leading-relaxed">
                    {area.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proven 5-step process ensures successful placements every time
            </p>
          </div>
          
          <div className="space-y-8">
            {process.map((step, index) => (
              <div key={index} className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full brand-purple flex items-center justify-center text-white text-2xl font-bold">
                    {step.step}
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{step.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden md:block">
                    <ArrowRight className="w-8 h-8 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from satisfied clients across industries
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <CardDescription className="text-gray-600 text-base italic leading-relaxed">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border-t pt-4">
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-600">{testimonial.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 brand-cyan text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Started with Catalyst People Solutions, Today</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Ready to find your next great hire or dream job? Let's start the conversation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-white/10 border-white/20">
              <CardHeader>
                <CardTitle className="text-white text-2xl">Book a Consultation</CardTitle>
                <CardDescription className="text-gray-200">
                  Tell us about your hiring needs and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-white">First Name</Label>
                    <Input id="firstName" className="bg-white/20 border-white/30 text-white placeholder:text-gray-300" placeholder="John" />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-white">Last Name</Label>
                    <Input id="lastName" className="bg-white/20 border-white/30 text-white placeholder:text-gray-300" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email" className="text-white">Email</Label>
                  <Input id="email" type="email" className="bg-white/20 border-white/30 text-white placeholder:text-gray-300" placeholder="john@company.com" />
                </div>
                <div>
                  <Label htmlFor="company" className="text-white">Company</Label>
                  <Input id="company" className="bg-white/20 border-white/30 text-white placeholder:text-gray-300" placeholder="Your Company Name" />
                </div>
                <div>
                  <Label htmlFor="message" className="text-white">Tell us about your hiring needs</Label>
                  <Textarea id="message" className="bg-white/20 border-white/30 text-white placeholder:text-gray-300" placeholder="Describe the positions you need to fill..." rows={4} />
                </div>
                <Button className="w-full bg-white text-brand-cyan hover:bg-gray-100 transition-colors">
                  Send Message
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="w-6 h-6 mr-4" />
                    <span className="text-lg">(555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-6 h-6 mr-4" />
                    <span className="text-lg">info@catalystpeoplesolutions.com</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-6 h-6 mr-4" />
                    <span className="text-lg">123 Business Ave, Suite 100<br />Your City, State 12345</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-300" />
                    <span>95% placement success rate</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-300" />
                    <span>Average 14-day time to fill</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-300" />
                    <span>500+ successful placements</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-300" />
                    <span>Industry-specific expertise</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full brand-purple flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">C</span>
                </div>
                <span className="text-xl font-bold">Catalyst People Solutions</span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                Connecting employers and job seekers through personalized, precision-driven recruiting services.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Healthcare Recruiting</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Hospitality Staffing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Senior Living</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Executive Search</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Catalyst People Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

