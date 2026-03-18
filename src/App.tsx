import { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { 
  Home, 
  Briefcase, 
  Sparkles, 
  MessageSquare, 
  ExternalLink,
  Layers,
  Bot,
  Users,
  Mail,
  User,
  Send,
  ChevronRight,
  Gamepad2,
  Cloud,
  Server,
  CodeXml,
  Database
} from 'lucide-react';
import './App.css';

type TabType = 'home' | 'experience' | 'vibe' | 'contact';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  useEffect(() => {
    // Animate content on tab change
    gsap.fromTo('.tab-content', 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
  }, [activeTab]);

  const navItems = [
    { id: 'home' as TabType, label: 'Home', icon: Home },
    { id: 'experience' as TabType, label: 'Experience', icon: Briefcase },
    { id: 'vibe' as TabType, label: 'Vibe', icon: Sparkles },
    { id: 'contact' as TabType, label: 'Contact', icon: MessageSquare },
  ];

  // Home Tab Content
  const HomeTab = () => (
    <div className="tab-content space-y-16">
      {/* Hero Section */}
      <section className="min-h-[calc(100vh-200px)] flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-discord-blurple/10 border border-discord-blurple/30">
              <CodeXml className="w-4 h-4 text-discord-blurple" />
              <span className="text-sm font-medium text-discord-blurple uppercase tracking-wider">
                Website Developer
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              <span className="block">Crafting</span>
              <span className="block gradient-text">Modern</span>
              <span className="block">Web Experiences.</span>
            </h1>

            <p className="text-lg text-gray-400 max-w-xl mx-auto lg:mx-0">
              Hello, I'm ThunderMcGamer. I am a dedicated Web Developer with over 2 years of experience. I specialize in building responsive, high-performance websites, creating clean and user-friendly interfaces, and developing professional web solutions tailored to client needs. I focus on modern design practices, efficient code, and delivering seamless user experiences.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => setActiveTab('experience')}
                className="magnetic-btn btn-shine flex items-center gap-2 px-6 py-3 bg-discord-blurple rounded-xl font-semibold hover:shadow-glow transition-all duration-300"
              >
                View My Work
                <ChevronRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setActiveTab('contact')}
                className="magnetic-btn flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl font-semibold hover:bg-white/10 hover:border-discord-blurple/50 transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5" />
                Let's Chat
              </button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              {/* Glow rings */}
              <div className="absolute inset-0 rounded-full border-2 border-discord-blurple/30 animate-pulse-glow" />
              <div className="absolute -inset-4 rounded-full border border-discord-blurple/20 animate-spin-slow" />
              <div className="absolute -inset-8 rounded-full border border-discord-blurple/10" />
              
              {/* Profile image */}
              <div className="relative w-full h-full rounded-full overflow-hidden profile-glow">
                <img 
                  src="/logo.png"
                  alt="Chopper Logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Server Design */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="stat-icon w-14 h-14 rounded-xl bg-discord-blurple/20 flex items-center justify-center mb-6">
              <Layers className="w-7 h-7 text-discord-blurple" />
            </div>
            <h3 className="text-xl font-bold mb-3">Front-End Development</h3>
            <p className="text-gray-400 leading-relaxed">
              Crafting intuitive interfaces and professional aesthetics for websites and web applications.
            </p>
          </div>

          {/* Bot Automation */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="stat-icon w-14 h-14 rounded-xl bg-discord-blurple/20 flex items-center justify-center mb-6">
              <Database className="w-7 h-7 text-discord-blurple" />
            </div>
            <h3 className="text-xl font-bold mb-3">Back-End Architecture</h3>
            <p className="text-gray-400 leading-relaxed">
              Configuring advanced server systems to streamline functionality and data flow.
            </p>
          </div>

          {/* Community Growth */}
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="stat-icon w-14 h-14 rounded-xl bg-discord-blurple/20 flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-discord-blurple" />
            </div>
            <h3 className="text-xl font-bold mb-3">Growth Engineering</h3>
            <p className="text-gray-400 leading-relaxed">
              Implementing strategies to boost user retention and active engagement.
            </p>
          </div>
        </div>
      </section>
    </div>
  );

  // Experience Tab Content
  const ExperienceTab = () => (
    <div className="tab-content space-y-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          My <span className="gradient-text">Experience</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Developed and optimized websites for over 20 clients,
           with a focus on performance efficiency and user-centered design.
        </p>
      </div>

      {/* Active Project - Full Stack */}
<div className="glass-card rounded-2xl p-8 max-w-2xl mx-auto">
  <h3 className="text-sm font-medium text-discord-blurple uppercase tracking-wider mb-6 text-center">
    Active Project
  </h3>
  <div className="text-center py-4">
    <div className="flex flex-wrap justify-center gap-3 mb-6">
      <span className="px-4 py-2 rounded-xl bg-orange-500/10 text-orange-400 font-mono text-sm border border-orange-500/20">
        HTML5
      </span>
      <span className="px-4 py-2 rounded-xl bg-blue-500/10 text-blue-400 font-mono text-sm border border-blue-500/20">
        CSS3
      </span>
      <span className="px-4 py-2 rounded-xl bg-yellow-500/10 text-yellow-400 font-mono text-sm border border-yellow-500/20">
        JavaScript
      </span>
      <span className="px-4 py-2 rounded-xl bg-cyan-500/10 text-cyan-400 font-mono text-sm border border-cyan-500/20">
        React
      </span>
      <span className="px-4 py-2 rounded-xl bg-green-500/10 text-green-400 font-mono text-sm border border-green-500/20">
        Database
      </span>
    </div>
    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-orange-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-4">
      <span className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-cyan-400 bg-clip-text text-transparent">
        &lt;/&gt;
      </span>
    </div>
    <p className="text-white font-medium">Full-Stack Application</p>
    <p className="text-gray-400 text-sm mt-2">Building with modern web technologies</p>
  </div>
</div>

      {/* Worked At */}
      <div>
        <h3 className="text-sm font-medium text-discord-blurple uppercase tracking-wider mb-6 text-center">
          Worked at
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          {/* Moon SMP */}
          <div className="glass-card rounded-xl px-8 py-6 flex items-center gap-4">
            <img 
                src="/logo3.png" 
                alt="Full-Stack Development" 
                className="w-14 h-14 object-contain"
              />
            <span className="font-semibold text-lg">Full-Stack Development</span>
          </div>

          {/* Multiverse Cloud Hosting */}
          <div className="glass-card rounded-xl px-8 py-6 flex items-center gap-4">
            <img 
                src="/logo2.png" 
                alt="FrontEnd Logo" 
                className="w-14 h-14 object-contain"
              />
            <span className="font-semibold text-lg">Optimized Web Systems</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Vibe Tab Content
  const VibeTab = () => (
    <div className="tab-content">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left - Philosophy */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">
            I am fundamentally a{' '}
            <span className="gradient-text">Web Architect</span>.
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            My vibe centers on high-fidelity development—where professional
            aesthetics meet functional, optimized systems.
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-discord-blurple/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-discord-blurple" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Front-End Artisan</h4>
                <p className="text-gray-400 text-sm">Mastering the art of responsive, engaging interfaces.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-discord-blurple/20 flex items-center justify-center flex-shrink-0">
                <Server className="w-5 h-5 text-discord-blurple" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">System Architect</h4>
                <p className="text-gray-400 text-sm">Advanced database structures and scalable logic.</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 mt-6">
            <p className="text-gray-300 italic">
              "A website is the front door to any business. I ensure that door is clean,
               welcoming, and perfectly optimized."
            </p>
          </div>
        </div>

        {/* Right - Stats */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold mb-6">Full-Stack Proficiency</h3>
          
          {/* Stat 1 */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex justify-between items-center mb-3">
              <span className="font-medium">Front-End Polish</span>
              <span className="text-discord-blurple font-bold">98%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-discord-blurple to-purple-500 rounded-full transition-all duration-1000"
                style={{ width: '98%' }}
              />
            </div>
          </div>

          {/* Stat 2 */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex justify-between items-center mb-3">
              <span className="font-medium">Back-End Logic</span>
              <span className="text-discord-blurple font-bold">92%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-discord-blurple to-cyan-500 rounded-full transition-all duration-1000"
                style={{ width: '92%' }}
              />
            </div>
          </div>

          {/* Stat 3 */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex justify-between items-center mb-3">
              <span className="font-medium">Client Retention</span>
              <span className="text-discord-blurple font-bold">89%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-discord-blurple to-green-500 rounded-full transition-all duration-1000"
                style={{ width: '89%' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Contact Tab Content
  const ContactTab = () => (
    <div className="tab-content">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left - Info */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Looking for a professional web developer? Let's build your vision together.
          </p>

          <div className="space-y-4 pt-4">
            <a 
              href="mailto:muddasir@manager.pro"
              className="glass-card rounded-xl p-4 flex items-center gap-4 hover:border-discord-blurple/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-discord-blurple/20 flex items-center justify-center group-hover:bg-discord-blurple/30 transition-all">
                <Mail className="w-6 h-6 text-discord-blurple" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-medium">thundermcgamer@manager.pro</p>
              </div>
            </a>

            <div className="glass-card rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-discord-blurple/20 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-discord-blurple" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Discord</p>
                <p className="font-medium">ThunderMcGamer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Form */}
        <div>
          <form className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Name
              </label>
              <input 
                type="text"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-discord-blurple/50 input-glow transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                <Briefcase className="w-4 h-4 inline mr-2" />
                Project
              </label>
              <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-discord-blurple/50 input-glow transition-all">
                <option className="bg-slate-900">Website Developer</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                <Mail className="w-4 h-4 inline mr-2" />
                Email
              </label>
              <input 
                type="email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-discord-blurple/50 input-glow transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                <MessageSquare className="w-4 h-4 inline mr-2" />
                Requirements
              </label>
              <textarea 
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-discord-blurple/50 input-glow transition-all resize-none"
                placeholder="Describe your project..."
              />
            </div>

            <button 
              type="submit"
              className="w-full magnetic-btn btn-shine flex items-center justify-center gap-2 px-6 py-4 bg-discord-blurple rounded-xl font-semibold hover:shadow-glow transition-all"
            >
              <Send className="w-5 h-5" />
              Establish Communication
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-discord-void text-white grain-overlay">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="orb w-96 h-96 bg-discord-blurple/20 -top-48 -left-48" />
        <div className="orb w-80 h-80 bg-discord-blurple/15 top-1/3 -right-40" />
        <div className="orb w-64 h-64 bg-discord-blurple/10 bottom-20 left-1/4" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="Chopper Logo" 
                className="w-10 h-10 object-contain"
              />
              <span className="font-bold text-lg hidden sm:block">ThunderMcGamer | Web Developer</span>
            </div>

            {/* Nav Links */}
            <div className="flex items-center gap-1 sm:gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      activeTab === item.id
                        ? 'bg-discord-blurple text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Log Button */}
            <a 
              href="#" 
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <span className="hidden sm:inline">Log</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'home' && <HomeTab />}
          {activeTab === 'experience' && <ExperienceTab />}
          {activeTab === 'vibe' && <VibeTab />}
          {activeTab === 'contact' && <ContactTab />}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>© 2026</span>
              <span className="text-discord-blurple">ThunderMcGamer</span>
              <span>// Secure Operations Protocol</span>
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-gray-400 hover:text-discord-blurple transition-colors">
                Codebase_id
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-discord-blurple transition-colors">
                Dev_console
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-discord-blurple transition-colors">
                Contact_Log
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
