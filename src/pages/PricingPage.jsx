import React, { useState } from 'react';

const PricingPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const plans = [
    {
      name: "Starter Spark",
      price: "15,000",
      description: "Perfect for small businesses looking to establish an Instagram presence.",
      features: ["Social Media Management (12 Posts)", "Basic Reel Editing", "Hashtag Strategy", "Monthly Performance Report"],
    },
    {
      name: "Growth Engine",
      price: "35,000",
      description: "Designed for brands ready to scale and dominate their niche.",
      features: ["SMM (20 Posts + 8 Reels)", "Content Strategy & Planning", "SEO Optimization", "Community Engagement", "Ad Campaign Management"],
      highlight: true,
    },
    {
      name: "Elite Authority",
      price: "75,000",
      description: "Complete personal branding and full-scale digital marketing.",
      features: ["Personal Branding Strategy", "Premium Video Production", "Advanced SEO & Blogging", "High-End Content Design", "Priority Support"],
    }
  ];

  const faqs = [
    {
      question: "How quickly can I see results?",
      answer: "Most clients start seeing engagement improvements within 2-4 weeks. Significant growth typically happens within the first 2-3 months of consistent content strategy execution."
    },
    {
      question: "Can I switch plans mid-month?",
      answer: "Absolutely! You can upgrade or downgrade your plan at any time. We'll prorate the difference and adjust your billing accordingly."
    },
    {
      question: "What if I'm not satisfied with the results?",
      answer: "We offer a 30-day money-back guarantee on all plans. If you're not happy with our services, we'll refund your payment—no questions asked."
    },
    {
      question: "Do you handle content creation or just strategy?",
      answer: "We handle everything! From ideation and content creation to posting and community management. You just approve the content, and we take care of the rest."
    },
    {
      question: "Are there any hidden fees or long-term contracts?",
      answer: "No hidden fees, ever. Our pricing is transparent and all-inclusive. We operate on a month-to-month basis—no long-term contracts required."
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Founder, StyleCraft",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
      content: "Our Instagram following grew from 2K to 50K in just 6 months. The ROI has been incredible—best investment we've made for our brand.",
      rating: 5
    },
    {
      name: "Arjun Mehta",
      role: "CEO, TechNova Solutions",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      content: "The team's strategic approach to content completely transformed our online presence. We're now seen as thought leaders in our industry.",
      rating: 5
    },
    {
      name: "Sneha Patel",
      role: "Creative Director, Bloom Studio",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      content: "Professional, creative, and results-driven. They understood our brand voice perfectly and delivered content that truly resonates with our audience.",
      rating: 5
    }
  ];

  return (
    <div className="bg-white min-h-screen text-black font-sans">
      {/* Hero Section */}
      <section className="py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Ready to <span className="text-orange-400">Scale?</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Choose a plan that fits your brand goals. From Instagram growth to full-scale digital dominance.
        </p>
      </section>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-6 pb-20 grid md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`border-2 p-8 rounded-2xl flex flex-col transition-transform hover:scale-105 ${plan.highlight ? 'border-orange-400 shadow-xl' : 'border-gray-100 shadow-sm'}`}
          >
            {plan.highlight && (
              <span className="bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">MOST POPULAR</span>
            )}
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-black">₹{plan.price}</span>
              <span className="text-gray-500 text-sm">/month</span>
            </div>
            <p className="text-gray-600 mb-8 leading-relaxed">{plan.description}</p>
            
            <ul className="mb-10 space-y-4 flex-grow">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center text-sm">
                  <svg className="w-5 h-5 text-orange-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-xl font-bold transition-colors ${plan.highlight ? 'bg-orange-400 text-white hover:bg-black' : 'bg-black text-white hover:bg-orange-400'}`}>
              Get Started
            </button>
          </div>
        ))}
      </div>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
              Loved by <span className="text-orange-400">Brands</span> Everywhere
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say about working with us.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow"
              >
                {/* Star Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-600 mb-8 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-orange-400"
                  />
                  <div>
                    <h4 className="font-bold text-black">{testimonial.name}</h4>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="text-center">
              <span className="text-4xl font-bold text-black">150+</span>
              <p className="text-gray-500 text-sm mt-1">Happy Clients</p>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden md:block"></div>
            <div className="text-center">
              <span className="text-4xl font-bold text-black">2M+</span>
              <p className="text-gray-500 text-sm mt-1">Followers Generated</p>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden md:block"></div>
            <div className="text-center">
              <span className="text-4xl font-bold text-black">98%</span>
              <p className="text-gray-500 text-sm mt-1">Client Retention</p>
            </div>
            <div className="w-px h-12 bg-gray-200 hidden md:block"></div>
            <div className="text-center">
              <span className="text-4xl font-bold text-black">4.9</span>
              <p className="text-gray-500 text-sm mt-1">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-bold mt-3 mb-4">
              Got <span className="text-orange-400">Questions?</span>
            </h2>
            <p className="text-gray-600">
              Find answers to commonly asked questions about our services and pricing.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className={`border-2 rounded-2xl overflow-hidden transition-all ${openFaq === index ? 'border-orange-400 shadow-lg' : 'border-gray-100'}`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-lg pr-4">{faq.question}</span>
                  <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${openFaq === index ? 'bg-orange-400 text-white rotate-180' : 'bg-gray-100 text-black'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                
                <div className={`px-6 overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-48 pb-6' : 'max-h-0'}`}>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Help */}
          <div className="mt-12 text-center p-8 bg-gray-50 rounded-2xl">
            <h3 className="font-bold text-xl mb-2">Still have questions?</h3>
            <p className="text-gray-600 mb-6">Can't find the answer you're looking for? Our team is here to help.</p>
            <button className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-400 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Chat With Us
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-400/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold mb-8">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
            Limited Time Offer
          </div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Get <span className="text-orange-400">20% Off</span> Your First Month
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Start your brand transformation today. Join 150+ businesses that have already scaled their digital presence with us.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-orange-400 text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-black transition-colors inline-flex items-center justify-center gap-2">
              Claim Your Discount
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button className="border-2 border-gray-700 text-white px-8 py-4 rounded-xl font-bold hover:border-orange-400 hover:text-orange-400 transition-colors">
              Schedule a Call
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-gray-500 text-sm">
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              30-Day Money Back
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure Payment
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              24/7 Support
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              No Contracts
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;