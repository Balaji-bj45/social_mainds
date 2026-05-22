import React from 'react';

const ContactPage = () => {
  return (
    <div className="bg-white min-h-screen text-black">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Information */}
          <div>
            <h1 className="text-5xl font-extrabold mb-6 leading-tight">
              Let’s Build Your <br />
              <span className="text-orange-400">Digital Empire.</span>
            </h1>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Based in Chennai, serving brands globally. Reach out to Social Minds Chennai for tailored marketing strategies that actually drive results.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-orange-100 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Our Location</h4>
                  <p className="text-gray-500">Adyar, Chennai, Tamil Nadu, India</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-orange-100 p-3 rounded-lg mr-4">
                  <svg className="w-6 h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Us</h4>
                  <p className="text-gray-500">hello@socialmindschennai.com</p>
                </div>
              </div>
            </div>

            {/* Social Links placeholder */}
            <div className="mt-12 flex space-x-6">
              <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-orange-400 hover:text-white transition cursor-pointer">IG</div>
              <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-orange-400 hover:text-white transition cursor-pointer">LN</div>
              <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-orange-400 hover:text-white transition cursor-pointer">TW</div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="bg-gray-50 p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Service You're Interested In</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white">
                  <option>Social Media Marketing</option>
                  <option>Content Creation</option>
                  <option>SEO Services</option>
                  <option>Personal Branding</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white" placeholder="Tell us about your brand..."></textarea>
              </div>
              <button className="w-full bg-orange-400 text-white font-bold py-4 rounded-xl hover:bg-black transition-all shadow-lg hover:shadow-orange-200">
                Send Message
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ContactPage;