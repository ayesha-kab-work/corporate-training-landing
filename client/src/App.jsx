import React, { useState, useRef } from 'react';
import axios from 'axios';

// --- Hero Section: Grabs user attention ---
const Hero = ({ onWaitlistClick }) => (
  <section className="text-center py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
      <span className="block">Unlock Your Team's</span>
      <span className="block text-indigo-600">Full Potential.</span>
    </h1>
    <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-600">
      We provide world-class corporate training and software consulting designed to elevate your engineering team's skills and accelerate project timelines.
    </p>
    <div className="mt-8">
      <button
        onClick={onWaitlistClick}
        className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10"
      >
        Join the Waitlist Now
      </button>
    </div>
  </section>
);

// --- TrustedBy Section: Builds credibility ---
const TrustedBy = () => (
  <section className="py-16 bg-gradient-to-r from-gray-50 to-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Trusted by Leading Tech Companies
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Join hundreds of engineering teams who have transformed their capabilities with our training programs
        </p>
        
        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          {/* Company Logo 1 */}
          <div className="group flex items-center justify-center w-40 h-20 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-indigo-200">
            <div className="w-24 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TechCorp</span>
            </div>
          </div>
          
          {/* Company Logo 2 */}
          <div className="group flex items-center justify-center w-40 h-20 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-indigo-200">
            <div className="w-24 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">InnovateLab</span>
            </div>
          </div>
          
          {/* Company Logo 3 */}
          <div className="group flex items-center justify-center w-40 h-20 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-indigo-200">
            <div className="w-24 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">DataFlow</span>
            </div>
          </div>
          
          {/* Company Logo 4 */}
          <div className="group flex items-center justify-center w-40 h-20 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-indigo-200">
            <div className="w-24 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CloudScale</span>
            </div>
          </div>
          
          {/* Company Logo 5 */}
          <div className="group flex items-center justify-center w-40 h-20 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-indigo-200">
            <div className="w-24 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">NextGen</span>
            </div>
          </div>
          
          {/* Company Logo 6 */}
          <div className="group flex items-center justify-center w-40 h-20 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-indigo-200">
            <div className="w-24 h-12 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">FutureSoft</span>
            </div>
          </div>
        </div>
        
        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">500+</div>
            <div className="text-gray-600">Engineering Teams Trained</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">95%</div>
            <div className="text-gray-600">Client Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">40%</div>
            <div className="text-gray-600">Average Productivity Increase</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Services Section: Expanded from Features ---
const Services = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:text-center">
        <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Our Services</h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          A better way to upskill your workforce
        </p>
        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
          From custom workshops on modern frameworks to one-on-one mentorship, we provide the tools for true engineering excellence.
        </p>
      </div>
      
      <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* Custom Team Workshops */}
        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-6">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Custom Team Workshops</h3>
          <p className="text-gray-600">
            Tackle your specific tech stack challenges and accelerate project-specific skills with training designed exclusively for your team's goals.
          </p>
        </div>

        {/* Skill-Gap Analysis */}
        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-6">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Skill-Gap Analysis</h3>
          <p className="text-gray-600">
            Identify exactly where your team needs to grow with comprehensive assessments that map current capabilities to future project requirements.
          </p>
        </div>

        {/* Leadership Mentorship */}
        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-6">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Leadership Mentorship</h3>
          <p className="text-gray-600">
            Develop your senior engineers into effective technical leaders who can guide teams, make architectural decisions, and drive innovation.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// --- HowItWorks Section: Process explanation ---
const HowItWorks = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:text-center">
        <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">How It Works</h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          Simple, proven process for maximum impact
        </p>
        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
          Our streamlined approach ensures your team gets the most value from every training session.
        </p>
      </div>
      
      <div className="mt-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Step 1 */}
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-full text-xl font-bold mx-auto mb-6">
              1
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Discovery Call</h3>
            <p className="text-gray-600">
              We start with a comprehensive assessment of your team's current skills, project challenges, and learning objectives to create a tailored training plan.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-full text-xl font-bold mx-auto mb-6">
              2
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Curriculum Design</h3>
            <p className="text-gray-600">
              Our experts craft a custom curriculum that addresses your specific needs, combining hands-on exercises with real-world project scenarios.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-full text-xl font-bold mx-auto mb-6">
              3
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Deliver & Measure Impact</h3>
            <p className="text-gray-600">
              We deliver engaging training sessions and provide detailed metrics on skill improvement and project impact to ensure your investment pays off.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Testimonials Section: Social proof ---
const Testimonials = () => (
  <section className="py-20 bg-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:text-center">
        <h2 className="text-base text-indigo-400 font-semibold tracking-wide uppercase">Testimonials</h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
          What our clients say
        </p>
      </div>
      
      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Testimonial 1 */}
        <div className="bg-gray-800 p-8 rounded-lg">
          <div className="flex items-center mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
          <blockquote className="text-gray-300 mb-6">
            "The training transformed our team's workflow in just a few weeks. The impact on our product velocity was immediate and significant."
          </blockquote>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">SM</span>
              </div>
            </div>
            <div className="ml-4">
              <div className="text-white font-semibold">Sarah Martinez</div>
              <div className="text-gray-400 text-sm">VP of Engineering, TechCorp</div>
            </div>
          </div>
        </div>

        {/* Testimonial 2 */}
        <div className="bg-gray-800 p-8 rounded-lg">
          <div className="flex items-center mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
          <blockquote className="text-gray-300 mb-6">
            "Outstanding mentorship program. Our senior developers are now leading with confidence and our junior team members are growing faster than ever."
          </blockquote>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">DJ</span>
              </div>
            </div>
            <div className="ml-4">
              <div className="text-white font-semibold">David Johnson</div>
              <div className="text-gray-400 text-sm">CTO, InnovateLab</div>
            </div>
          </div>
        </div>

        {/* Testimonial 3 */}
        <div className="bg-gray-800 p-8 rounded-lg">
          <div className="flex items-center mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
          <blockquote className="text-gray-300 mb-6">
            "The custom workshops were perfectly tailored to our tech stack. We saw a 40% improvement in code quality and deployment speed within two months."
          </blockquote>
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">AL</span>
              </div>
            </div>
            <div className="ml-4">
              <div className="text-white font-semibold">Alex Liu</div>
              <div className="text-gray-400 text-sm">Engineering Manager, DataFlow</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- CTA Section: Enhanced Call to Action ---
const CTA = React.forwardRef((props, ref) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setIsLoading(true);

    try {
      // The API endpoint will be created in the next step
      const response = await axios.post('/api/waitlist', { email });
      setMessage(response.data.message);
      setEmail(''); // Clear input on success
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section ref={ref} className="bg-indigo-600 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
          Ready to Transform Your Team?
        </h2>
        <p className="mt-6 text-xl text-indigo-100 max-w-2xl mx-auto">
          Spots for our initial launch cohort are limited. Join the waitlist to secure your team's place and get an exclusive 20% early-bird discount.
        </p>
        <div className="mt-10 bg-white rounded-lg p-8 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Get Early Access</h3>
          <p className="text-gray-600 mb-6">
            Be the first to know when we launch. Join our exclusive waitlist for updates and priority access.
          </p>
          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              required
              className="w-full px-5 py-3 placeholder-gray-500 focus:ring-indigo-500 focus:border-indigo-500 border-gray-300 rounded-md"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400"
              disabled={isLoading}
            >
              {isLoading ? 'Submitting...' : 'Secure My Spot'}
            </button>
          </form>
          {message && <p className="mt-4 text-center text-green-600">{message}</p>}
          {error && <p className="mt-4 text-center text-red-600">{error}</p>}
        </div>
        <p className="mt-6 text-sm text-indigo-200">
          Join 500+ engineering leaders already on the waitlist
        </p>
      </div>
    </section>
  );
});

// --- Footer Section: Professional footer ---
const Footer = () => (
  <footer className="bg-gray-900">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-white text-lg font-semibold mb-4">Corporate Training Solutions</h3>
          <p className="text-gray-400 mb-4 max-w-md">
            Empowering engineering teams with world-class training and mentorship to accelerate growth and drive innovation.
          </p>
          <div className="flex space-x-4">
            {/* Social Media Icons */}
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Custom Workshops</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Skill Assessment</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Leadership Training</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Technical Consulting</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Our Team</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Case Studies</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>

      {/* Legal */}
      <div className="mt-8 pt-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Corporate Training Solutions. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  const waitlistRef = useRef(null);

  const handleWaitlistClick = () => {
    waitlistRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans antialiased text-gray-900">
      <main>
        <Hero onWaitlistClick={handleWaitlistClick} />
        <TrustedBy />
        <Services />
        <HowItWorks />
        <Testimonials />
        <CTA ref={waitlistRef} />
      </main>
      <Footer />
    </div>
  );
}

export default App;