import React from "react";
import Header from "../../../global/Header";
import Footer from "../../../global/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0E27] via-[#1A1A2E] to-[#060B27]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-bold text-white mb-6 leading-tight">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-[#9945FF] to-[#14F195] bg-clip-text text-transparent">
                CyberAgency
              </span>
            </h1>
            
            {/* Subheading */}
            <p className="text-xl md:text-2xl text-white/80 font-poppins mb-8 max-w-3xl mx-auto">
              Your trusted partner in cybersecurity solutions. We protect what matters most to your business.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="relative overflow-hidden rounded-full px-8 py-4 min-w-[200px] group">
                {/* Gradient Border */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#9945FF] to-[#14F195] p-[1px]">
                  {/* Inner Background */}
                  <div
                    className="w-full h-full px-6 py-3 rounded-full flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(90deg, rgb(87, 63, 116) 0%, rgb(43, 119, 87) 100%)",
                    }}
                  >
                    {/* Text Section */}
                    <span
                      className="text-base font-bold tracking-wide text-white text-center"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      GET STARTED
                    </span>
                  </div>
                </div>
              </button>
              
              <button className="px-8 py-4 min-w-[200px] rounded-full border-2 border-white/30 text-white font-poppins font-medium hover:border-white/50 hover:bg-white/10 transition-all">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default LandingPage;

