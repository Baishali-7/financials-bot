import React from "react";
import Header from "../components/Header";
import HeroSection from "../components/Hero";
import ChatBot from "../components/Chatbot";
import FeaturesSection from "../components/Features";
import FinancialDashboard from "../components/Dashboard";
import ScenarioSimulator from "../components/Simulator";
import ComparisonSection from "../components/Comparison";
import ContactPage from "../components/Contact";
import Footer from "../components/Footer";

const Preview = () => {
  return (
    <div>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <ChatBot />
      <FinancialDashboard />
      <ScenarioSimulator />
      <ComparisonSection />
      <ContactPage />
      <Footer />
    </div>
  );
};

export default Preview;
