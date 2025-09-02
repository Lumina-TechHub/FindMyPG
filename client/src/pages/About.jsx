import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigator = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-blue-600 to-purple-700 overflow-hidden animate-fade-in">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div>
            <h1 className="text-4xl font-bold mb-4 animate-slide-down">
              About FindMyPG
            </h1>
            <p className="text-xl animate-slide-down" style={{animationDelay: '0.2s'}}>
              Your trusted partner in finding perfect accommodations
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Mission Section */}
        <section className="mb-16 animate-slide-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              To simplify the process of finding safe, comfortable, and affordable accommodations 
              for students, making their transition to college life as smooth as possible.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Student-Focused",
                description: "We understand the unique needs of students and prioritize their safety, comfort, and budget."
              },
              {
                icon: "🤝",
                title: "Trust & Safety",
                description: "All accommodations are personally verified to ensure they meet our high standards."
              },
              {
                icon: "💡",
                title: "Innovation",
                description: "We use technology to make the search process efficient and transparent."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg text-center hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{animationDelay: `${0.2 + index * 0.1}s`}}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Story Section */}
        <section className="mb-16 animate-slide-up" style={{animationDelay: '0.2s'}}>
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Story</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-600 mb-4">
                  FindMyPG was born from the personal experience of our founders who struggled 
                  to find suitable accommodations when they first moved to the city for their education. 
                  The process was overwhelming, time-consuming, and often led to disappointing results.
                </p>
                <p className="text-gray-600 mb-4">
                  We realized that thousands of students face the same challenges every year. 
                  That's why we created a platform that not only lists accommodations but also 
                  verifies them, provides detailed information, and offers a seamless booking experience.
                </p>
                {/* <p className="text-gray-600">
                  Today, we're proud to have helped thousands of students find their perfect 
                  accommodation and make their college journey more comfortable and enjoyable.
                </p> */}
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
                <h3 className="font-semibold text-gray-800 mb-4">Why We Do This</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">✓</span>
                    <span>We believe every student deserves a safe and comfortable place to stay</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">✓</span>
                    <span>We want to eliminate the stress of accommodation hunting</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">✓</span>
                    <span>We're committed to transparency and honest pricing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">✓</span>
                    <span>We support local PG owners and create a community</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16 animate-slide-up" style={{animationDelay: '0.4s'}}>
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🔒",
                title: "Safety First",
                description: "All accommodations undergo thorough safety checks"
              },
              {
                icon: "💰",
                title: "Affordable",
                description: "We ensure transparent pricing with no hidden costs"
              },
              {
                icon: "⚡",
                title: "Fast & Easy",
                description: "Quick search and booking process for your convenience"
              },
              {
                icon: "🎓",
                title: "Student-Friendly",
                description: "Designed specifically for student needs and preferences"
              }
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg text-center hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{animationDelay: `${0.6 + index * 0.1}s`}}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center animate-slide-up" style={{animationDelay: '0.6s'}}>
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect PG?</h2>
            <p className="text-xl mb-6 opacity-90">
              Join thousands of students who have found their ideal accommodation with us
            </p>
            <button
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors hover:scale-105 transform"
              onClick={()=> navigator("/find-pg")}
            >
              Start Searching Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

