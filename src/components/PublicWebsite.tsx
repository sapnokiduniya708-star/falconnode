import React, { useState } from 'react';
import { HOSTING_PLANS } from '../mockData';
import { FalconLogo } from './FalconLogo';
import { 
  Cpu, Zap, Server, Shield, Gamepad2, Sliders, Headphones, Box, Check, 
  ArrowRight, Compass, MessageSquare, Mail, Globe, Users, ChevronDown, X, Menu, Lock
} from 'lucide-react';

interface PublicWebsiteProps {
  onOpenAuth: (mode: 'login' | 'register') => void;
  onOpenOrder: (planName: string, price: string) => void;
}

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({ onOpenAuth, onOpenOrder }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [legalModalTitle, setLegalModalTitle] = useState<string | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="bg-darkBg text-textMain min-h-screen">
      {/* NAVBAR */}
      <header className="sticky top-[41px] z-40 bg-sectionBg/90 backdrop-blur-md border-b border-borderColor">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <FalconLogo size={32} />
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-white group-hover:text-primaryBlue transition-colors">FalconNode</span>
              <span className="text-[9px] uppercase tracking-wider text-textSec font-medium">Game Hosting</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-[13px]">
            <a href="#home" className="font-medium text-textSec hover:text-white transition-colors">Home</a>
            <a href="#games" className="font-medium text-textSec hover:text-white transition-colors">Games</a>
            <a href="#features" className="font-medium text-textSec hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="font-medium text-textSec hover:text-white transition-colors">Pricing</a>
            <a href="#capacity" className="font-medium text-textSec hover:text-white transition-colors">Capacity</a>
            <a href="#about" className="font-medium text-textSec hover:text-white transition-colors">About</a>
            <a href="#faq" className="font-medium text-textSec hover:text-white transition-colors">FAQ</a>
            <a href="#contact" className="font-medium text-textSec hover:text-white transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button onClick={() => onOpenAuth('login')} className="btn-secondary px-3.5 py-1.5 rounded-lg text-[13px]">
              Login
            </button>
            <button onClick={() => onOpenAuth('register')} className="btn-primary px-4 py-1.5 rounded-lg text-[13px] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              Register
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-lg bg-cardBg border border-borderColor text-textMain">
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-sectionBg border-b border-borderColor px-6 py-5 space-y-3">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-textSec hover:text-white py-1">Home</a>
            <a href="#games" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-textSec hover:text-white py-1">Games</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-textSec hover:text-white py-1">Features</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-textSec hover:text-white py-1">Pricing</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-textSec hover:text-white py-1">About</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-textSec hover:text-white py-1">FAQ</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-textSec hover:text-white py-1">Contact</a>
            <div className="pt-3 flex flex-col gap-2.5 border-t border-borderColor">
              <button onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }} className="btn-secondary py-2 rounded-lg text-xs font-medium text-center">
                Login
              </button>
              <button onClick={() => { setMobileMenuOpen(false); onOpenAuth('register'); }} className="btn-primary py-2 rounded-lg text-xs font-semibold text-center">
                Register
              </button>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="home" className="py-16 md:py-24 border-b border-borderColor bg-darkBg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cardBg border border-borderColor text-textSec text-xs font-medium tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-primaryBlue"></span>
                Professional International Game Server Hosting
              </div>
              <h1 className="text-[34px] sm:text-[48px] lg:text-[52px] font-extrabold tracking-tight leading-[1.15]">
                Powerful Servers. <br />
                <span className="text-primaryBlue">Affordable Prices.</span>
              </h1>
              <p className="text-[14px] sm:text-[15px] text-textSec max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Welcome to FalconNode — your destination for affordable and reliable game server hosting. High performance hardware designed for smooth, lag-free gameplay.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <a href="#pricing" className="btn-primary px-6 py-3 rounded-xl text-[14px] flex items-center gap-2 w-full sm:w-auto justify-center">
                  <Compass className="w-4 h-4" />
                  Explore Plans
                </a>
                <a href="https://discord.gg/WDc5a6cTPM" target="_blank" rel="noopener noreferrer" className="btn-secondary px-6 py-3 rounded-xl text-[14px] flex items-center gap-2 w-full sm:w-auto justify-center">
                  <MessageSquare className="w-4 h-4 text-indigo-400" />
                  Join Discord
                </a>
              </div>
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-[13px] text-textSec">
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-primaryBlue" />
                  <span>Instant Setup</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-purpleAccent" />
                  <span>Secure & Reliable</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-primaryBlue" />
                  <span>Support via Discord & Email</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="clean-card rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-borderColor">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span className="text-[13px] font-semibold text-textMain">FalconNode Core Infrastructure</span>
                  </div>
                  <span className="text-[11px] text-textSec font-mono">NODE-01</span>
                </div>
                <div className="py-8 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-xl bg-cardBg border border-borderColor flex items-center justify-center text-primaryBlue mb-4">
                    <Server className="w-8 h-8" />
                  </div>
                  <h3 className="text-[18px] font-bold text-white">Enterprise Server Nodes</h3>
                  <p className="text-[13px] text-textSec mt-1">High frequency processors & NVMe storage optimized for gaming workloads.</p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-borderColor">
                  <div className="bg-sectionBg p-3 rounded-xl border border-borderColor">
                    <span className="text-[11px] text-textSec block">Total Capacity</span>
                    <span className="text-[14px] font-bold text-white">1 TB RAM</span>
                  </div>
                  <div className="bg-sectionBg p-3 rounded-xl border border-borderColor">
                    <span className="text-[11px] text-textSec block">Max per Server</span>
                    <span className="text-[14px] font-bold text-white">128 GB RAM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-20 bg-sectionBg border-b border-borderColor">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs uppercase tracking-widest text-primaryBlue font-semibold">Why Choose Us</span>
            <h2 className="text-[26px] sm:text-[32px] font-bold tracking-tight">Engineered for Reliability</h2>
            <p className="text-textSec text-[14px]">Professional game server hosting built with quality hardware and straightforward management.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="clean-card rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-primaryBlue/10 border border-primaryBlue/20 flex items-center justify-center text-primaryBlue mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-white mb-2">High Performance Hosting</h3>
              <p className="text-textSec text-[13px] leading-relaxed">Powered by high-frequency processors and NVMe storage for fast load times and reliable tick rates.</p>
            </div>
            <div className="clean-card rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-purpleAccent/10 border border-purpleAccent/20 flex items-center justify-center text-purpleAccent mb-4">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-white mb-2">Reliable Infrastructure</h3>
              <p className="text-textSec text-[13px] leading-relaxed">Built on robust enterprise hardware designed to deliver steady performance for your gaming communities.</p>
            </div>
            <div className="clean-card rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-primaryBlue/10 border border-primaryBlue/20 flex items-center justify-center text-primaryBlue mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-white mb-2">Affordable Plans</h3>
              <p className="text-textSec text-[13px] leading-relaxed">Quality server hosting starting at just $2.99/month so you can host your multiplayer world without overpaying.</p>
            </div>
            <div className="clean-card rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-primaryBlue/10 border border-primaryBlue/20 flex items-center justify-center text-primaryBlue mb-4">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-white mb-2">Multiple Game Support</h3>
              <p className="text-textSec text-[13px] leading-relaxed">Host Minecraft, Rust, Ark, Terraria, Valheim, and other popular titles with straightforward setup options.</p>
            </div>
            <div className="clean-card rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-purpleAccent/10 border border-purpleAccent/20 flex items-center justify-center text-purpleAccent mb-4">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-white mb-2">Easy Server Management</h3>
              <p className="text-textSec text-[13px] leading-relaxed">Intuitive control panel gives you access to console logs, file management, and server controls.</p>
            </div>
            <div className="clean-card rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-primaryBlue/10 border border-primaryBlue/20 flex items-center justify-center text-primaryBlue mb-4">
                <Headphones className="w-5 h-5" />
              </div>
              <h3 className="text-[18px] font-bold text-white mb-2">Friendly Customer Support</h3>
              <p className="text-textSec text-[13px] leading-relaxed">Our support team and Discord community are available to assist with setup, questions, and guidance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GAMES SECTION */}
      <section id="games" className="py-20 bg-darkBg border-b border-borderColor">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs uppercase tracking-widest text-primaryBlue font-semibold">Supported Games</span>
            <h2 className="text-[26px] sm:text-[32px] font-bold tracking-tight">Host Your Favorite Games</h2>
            <p className="text-textSec text-[14px]">Deploy multiplayer servers quickly with dedicated game support and installers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="clean-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Box className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-[11px] font-medium">Popular</span>
                </div>
                <h3 className="text-[20px] font-bold text-white mb-2">Minecraft Hosting</h3>
                <p className="text-textSec text-[13px] leading-relaxed mb-6">
                  Full support for Vanilla, Paper, Spigot, Forge, Fabric, and Bedrock. Install modpacks and plugins easily through the panel.
                </p>
                <ul className="space-y-2.5 mb-6 text-[13px] text-textSec">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /><span>Modpack & Plugin Support</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /><span>Java Version Selection (Java 8 - 21)</span></li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /><span>File Manager & SFTP Access</span></li>
                </ul>
              </div>
              <a href="#pricing" className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[13px] text-center transition-colors">
                Deploy Minecraft Server
              </a>
            </div>

            <div className="clean-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-primaryBlue/10 border border-primaryBlue/20 flex items-center justify-center text-primaryBlue">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-primaryBlue/10 text-primaryBlue text-[11px] font-medium">Multi-Game</span>
                </div>
                <h3 className="text-[20px] font-bold text-white mb-2">Other Supported Games</h3>
                <p className="text-textSec text-[13px] leading-relaxed mb-6">
                  Host Rust, Ark: Survival Evolved, Counter-Strike 2, Valheim, Terraria, Project Zomboid, and more under one unified platform.
                </p>
                <div className="grid grid-cols-2 gap-2.5 mb-6">
                  <div className="bg-sectionBg p-2.5 rounded-lg border border-borderColor text-[13px] text-textSec flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-primaryBlue" /> Rust
                  </div>
                  <div className="bg-sectionBg p-2.5 rounded-lg border border-borderColor text-[13px] text-textSec flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-purpleAccent" /> Ark Survival
                  </div>
                  <div className="bg-sectionBg p-2.5 rounded-lg border border-borderColor text-[13px] text-textSec flex items-center gap-2">
                    <Compass className="w-3.5 h-3.5 text-primaryBlue" /> Valheim
                  </div>
                  <div className="bg-sectionBg p-2.5 rounded-lg border border-borderColor text-[13px] text-textSec flex items-center gap-2">
                    <Cpu className="w-3.5 h-3.5 text-emerald-400" /> Counter-Strike 2
                  </div>
                </div>
              </div>
              <a href="#pricing" className="w-full py-2.5 rounded-xl btn-primary text-center text-[13px] font-semibold">
                Explore All Games
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 bg-sectionBg border-b border-borderColor">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs uppercase tracking-widest text-primaryBlue font-semibold">Transparent Pricing</span>
            <h2 className="text-[26px] sm:text-[32px] font-bold tracking-tight">Starter & Premium Plans</h2>
            <p className="text-textSec text-[14px]">Select the exact RAM allocation for your community. No hidden fees.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HOSTING_PLANS.map((plan) => (
              <div key={plan.id} className={`clean-card rounded-xl p-5 flex flex-col justify-between ${plan.popular ? 'border-primaryBlue/50 relative' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-2.5 right-4 bg-primaryBlue text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded">
                    Popular
                  </div>
                )}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[16px] font-bold text-white">{plan.name}</span>
                    <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${plan.category === 'Premium' ? 'bg-purpleAccent/10 text-purpleAccent border-purpleAccent/30' : 'bg-cardBg text-textSec border-borderColor'}`}>
                      {plan.category}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-[28px] font-bold text-white">${plan.priceMonthly.toFixed(2)}</span>
                    <span className="text-textSec text-[12px]">/ month</span>
                  </div>
                  <ul className="space-y-2 mb-5 text-[13px] text-textSec">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-primaryBlue" /><span>NVMe Storage & SSD</span></li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-primaryBlue" /><span>Full Panel Access</span></li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-primaryBlue" /><span>Instant Deployment</span></li>
                  </ul>
                </div>
                <button onClick={() => onOpenOrder(plan.name, `$${plan.priceMonthly.toFixed(2)}/mo`)} className={`w-full py-2 rounded-lg text-[13px] ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}>
                  Order Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAPACITY SECTION */}
      <section id="capacity" className="py-20 bg-darkBg border-b border-borderColor">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="clean-card rounded-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs uppercase tracking-widest text-primaryBlue font-semibold">Infrastructure</span>
                <h3 className="text-[24px] sm:text-[28px] font-bold tracking-tight">Reliable Server Capacity</h3>
                <p className="text-textSec text-[14px] leading-relaxed">
                  FalconNode operates scalable server infrastructure connected via robust network routes. Whether you are hosting a modest community server or an expansive multiplayer network, our platform is built to deliver steady performance.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-sectionBg border border-borderColor p-5 rounded-xl text-center">
                  <span className="text-[12px] uppercase text-textSec block mb-1">Total RAM Capacity</span>
                  <span className="text-[28px] font-extrabold text-white">1 TB</span>
                  <span className="text-[11px] text-textSec block mt-1">Pool Allocation</span>
                </div>
                <div className="bg-sectionBg border border-borderColor p-5 rounded-xl text-center">
                  <span className="text-[12px] uppercase text-textSec block mb-1">Max RAM / Server</span>
                  <span className="text-[28px] font-extrabold text-primaryBlue">128 GB</span>
                  <span className="text-[11px] text-textSec block mt-1">Single Instance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-20 bg-sectionBg border-b border-borderColor">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <span className="text-xs uppercase tracking-widest text-purpleAccent font-semibold">About FalconNode</span>
            <h3 className="text-[26px] sm:text-[32px] font-bold tracking-tight">Empowering Gaming Communities</h3>
            <p className="text-textSec text-[14px] leading-relaxed">
              FalconNode was established with a clear goal: to provide affordable and reliable game server hosting to players around the world. We believe that hosting a multiplayer world should be straightforward and accessible without premium markups. Our focus is on delivering dependable hardware, transparent pricing, and responsive support.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-6 text-[13px] text-textMain font-medium">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primaryBlue" />
                <span>International Access</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-purpleAccent" />
                <span>Transparent Hosting</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primaryBlue" />
                <span>Community Focused</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 bg-darkBg border-b border-borderColor">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 space-y-3">
            <span className="text-xs uppercase tracking-widest text-primaryBlue font-semibold">FAQ</span>
            <h2 className="text-[26px] sm:text-[32px] font-bold tracking-tight">Frequently Asked Questions</h2>
            <p className="text-textSec text-[14px]">Find answers to common questions about FalconNode server hosting.</p>
          </div>

          <div className="space-y-3">
            {[
              { q: 'What is FalconNode?', a: 'FalconNode is an international game server hosting provider offering high-performance, reliable game servers at accessible prices.' },
              { q: 'Which games are supported?', a: 'We support popular multiplayer games including Minecraft (Vanilla, Paper, Forge, Fabric), Rust, Ark, Valheim, Terraria, and Counter-Strike 2.' },
              { q: 'How can I order a server?', a: 'Browse our pricing plans, select your desired RAM tier, and reach out to our team on Discord or via email with your plan details to get started.' },
              { q: 'How can I contact support?', a: 'You can reach support by joining our Discord server at discord.gg/WDc5a6cTPM or emailing us at falconnodee@gmail.com.' },
              { q: 'Can I upgrade my server RAM?', a: 'Yes, you can upgrade your server RAM at any time as your community or modpack requirements grow by contacting support.' },
              { q: 'Which payment methods are accepted?', a: 'We accept secure payments via major credit cards and PayPal coordinated through our billing and support team.' }
            ].map((item, idx) => (
              <div key={idx} className="clean-card rounded-xl overflow-hidden">
                <button onClick={() => toggleFaq(idx)} className="w-full px-5 py-4 text-left flex items-center justify-between font-semibold text-[15px] text-white hover:text-primaryBlue transition-colors">
                  <span>{item.q}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === idx && (
                  <div className="px-5 pb-4 text-textSec text-[13px] leading-relaxed border-t border-borderColor pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-sectionBg border-b border-borderColor">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="clean-card rounded-2xl p-8 sm:p-12 text-center">
            <div className="w-12 h-12 rounded-xl bg-primaryBlue/10 border border-primaryBlue/20 mx-auto flex items-center justify-center text-primaryBlue mb-4">
              <Headphones className="w-6 h-6" />
            </div>
            <h3 className="text-[24px] sm:text-[30px] font-bold tracking-tight mb-3">Need Help or Ready to Order?</h3>
            <p className="text-textSec text-[14px] max-w-xl mx-auto mb-6">
              Our team is ready to answer questions, help you select a plan, or assist with your server setup.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="https://discord.gg/WDc5a6cTPM" target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3 rounded-xl text-[14px] flex items-center gap-2 w-full sm:w-auto justify-center">
                <MessageSquare className="w-4 h-4" />
                Join Our Discord
              </a>
              <a href="mailto:falconnodee@gmail.com" className="btn-secondary px-6 py-3 rounded-xl text-[14px] flex items-center gap-2 w-full sm:w-auto justify-center">
                <Mail className="w-4 h-4 text-cyan-400" />
                Contact via Email
              </a>
            </div>
            <div className="mt-6 text-[12px] text-textSec font-mono">
              Discord: discord.gg/WDc5a6cTPM | Email: falconnodee@gmail.com
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-darkBg py-12 border-t border-borderColor">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
            <div className="lg:col-span-2 space-y-3">
              <a href="#home" className="flex items-center gap-2.5">
                <FalconLogo size={28} />
                <span className="text-base font-bold text-white">FalconNode</span>
              </a>
              <p className="text-textSec text-[13px] max-w-sm leading-relaxed">
                Powerful Servers. Affordable Prices. Reliable international game server hosting for gaming communities.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a href="https://discord.gg/WDc5a6cTPM" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-lg bg-cardBg border border-borderColor flex items-center justify-center text-textSec hover:text-white transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </a>
                <a href="mailto:falconnodee@gmail.com" className="w-8 h-8 rounded-lg bg-cardBg border border-borderColor flex items-center justify-center text-textSec hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-bold text-[13px] uppercase tracking-wider">Navigation</h4>
              <ul className="space-y-2 text-[13px]">
                <li><a href="#home" className="text-textSec hover:text-white transition-colors">Home</a></li>
                <li><a href="#games" className="text-textSec hover:text-white transition-colors">Games</a></li>
                <li><a href="#features" className="text-textSec hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="text-textSec hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#about" className="text-textSec hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-bold text-[13px] uppercase tracking-wider">Hosting</h4>
              <ul className="space-y-2 text-[13px]">
                <li><a href="#pricing" className="text-textSec hover:text-white transition-colors">Minecraft Hosting</a></li>
                <li><a href="#pricing" className="text-textSec hover:text-white transition-colors">Rust Hosting</a></li>
                <li><a href="#pricing" className="text-textSec hover:text-white transition-colors">Ark Hosting</a></li>
                <li><a href="#pricing" className="text-textSec hover:text-white transition-colors">Valheim Hosting</a></li>
                <li><a href="#pricing" className="text-textSec hover:text-white transition-colors">Starter RAM Plans</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-white font-bold text-[13px] uppercase tracking-wider">Support</h4>
              <ul className="space-y-2 text-[13px]">
                <li><a href="#faq" className="text-textSec hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#contact" className="text-textSec hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" onClick={() => setLegalModalTitle('Privacy Policy')} className="text-textSec hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" onClick={() => setLegalModalTitle('Terms of Service')} className="text-textSec hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-borderColor flex flex-col sm:flex-row items-center justify-between text-[12px] text-textSec">
            <p>&copy; 2026 FalconNode. All rights reserved.</p>
            <div className="flex items-center gap-4 mt-3 sm:mt-0">
              <a href="https://discord.gg/WDc5a6cTPM" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Discord</a>
              <a href="mailto:falconnodee@gmail.com" className="hover:text-white transition-colors">falconnodee@gmail.com</a>
            </div>
          </div>
        </div>
      </footer>

      {/* LEGAL MODAL */}
      {legalModalTitle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="clean-card rounded-2xl p-6 max-w-lg w-full relative">
            <button onClick={() => setLegalModalTitle(null)} className="absolute top-4 right-4 text-textSec hover:text-white p-1.5 rounded-lg bg-sectionBg">
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-[18px] font-bold text-white mb-3">{legalModalTitle}</h3>
            <div className="text-textSec text-[13px] space-y-2.5 max-h-[60vh] overflow-y-auto pr-2">
              <p>FalconNode respects your privacy and collects only necessary details required to maintain your game server hosting services.</p>
              <p>We do not share your personal information with third parties. All support and communications are handled securely via Discord and official email.</p>
            </div>
            <div className="mt-5 pt-3 border-t border-borderColor flex justify-end">
              <button onClick={() => setLegalModalTitle(null)} className="px-4 py-2 rounded-lg btn-primary text-[13px]">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
