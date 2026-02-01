import React from 'react';
import { Link } from 'react-router-dom';
import { FaCloudSun, FaChartLine, FaMicrophone, FaArrowRight, FaLeaf, FaTractor, FaSeedling, FaPlay } from 'react-icons/fa';
import { useUser } from '../context/UserContext';

const features = [
  {
    icon: FaCloudSun,
    title: 'मौसम की जानकारी',
    titleEn: 'Weather Updates',
    description: 'अपने क्षेत्र का सटीक मौसम पूर्वानुमान प्राप्त करें',
    color: 'text-sky-500',
    bgGradient: 'from-sky-50 to-sky-100',
    border: 'border-sky-100'
  },
  {
    icon: FaChartLine,
    title: 'मंडी भाव',
    titleEn: 'Market Prices',
    description: 'ताजा मंडी भाव और फसल की कीमतें देखें',
    color: 'text-emerald-500',
    bgGradient: 'from-emerald-50 to-emerald-100',
    border: 'border-emerald-100'
  },
  {
    icon: FaMicrophone,
    title: 'वॉइस असिस्टेंट',
    titleEn: 'Voice Assistant',
    description: 'हिंदी में बोलकर जानकारी प्राप्त करें',
    color: 'text-violet-500',
    bgGradient: 'from-violet-50 to-violet-100',
    border: 'border-violet-100'
  },
];

const quickActions = [
  { icon: FaLeaf, label: 'फसल सलाह', color: 'text-primary-600 bg-primary-50 border-primary-100', link: '/chat' },
  { icon: FaTractor, label: 'खेती टिप्स', color: 'text-secondary-600 bg-secondary-50 border-secondary-100', link: '/help' },
  { icon: FaSeedling, label: 'बीज जानकारी', color: 'text-emerald-600 bg-emerald-50 border-emerald-100', link: '/chat' },
];

const HomePage = () => {
  const { profile, isOnboardingComplete } = useUser();
  const userName = profile?.name || 'किसान भाई';

  return (
    <div className="min-h-screen pb-24 lg:pb-12">
      {/* Hero Section - Sleek & Modern */}
      <section className="relative overflow-hidden rounded-b-[2rem] lg:rounded-b-[3rem] bg-neutral-900 text-white shadow-2xl mx-2 lg:mx-0 mt-2 lg:mt-0">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-5819acf424d6?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950/90 via-primary-900/80 to-neutral-900/90"></div>
        
        {/* Modern Mesh Gradient Overlay */}
        <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-primary-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] bg-secondary-500/10 rounded-full blur-3xl"></div>

        <div className="relative px-6 lg:px-12 py-12 lg:py-24 max-w-7xl mx-auto">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 lg:px-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs lg:text-sm font-medium mb-6 lg:mb-8 animate-fade-in">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="tracking-wide text-green-100">AI-Powered Farming Assistant</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-4 lg:mb-6 leading-tight tracking-tight">
              नमस्ते <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-emerald-400">{userName}</span>! 🙏
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-neutral-300 mb-8 lg:mb-10 leading-relaxed max-w-2xl font-light">
              अन्नदाता AI आपका डिजिटल कृषि साथी है। <br className="hidden sm:block"/> 
              <span className="text-white font-medium">मौसम</span>, <span className="text-white font-medium">मंडी भाव</span> और <span className="text-white font-medium">उन्नत खेती</span> की जानकारी एक क्लिक पर।
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link
                to="/chat"
                className="group inline-flex items-center justify-center gap-3 px-6 lg:px-8 py-3.5 lg:py-4 bg-white text-primary-900 font-bold rounded-2xl hover:bg-neutral-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transform hover:-translate-y-1 w-full sm:w-auto"
              >
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaMicrophone className="w-4 h-4 text-primary-700" />
                </div>
                <span>चैट शुरू करें</span>
                <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/help"
                className="inline-flex items-center justify-center gap-2 px-6 lg:px-8 py-3.5 lg:py-4 bg-white/5 backdrop-blur-sm text-white font-semibold rounded-2xl hover:bg-white/10 transition-all border border-white/10 hover:border-white/20 w-full sm:w-auto"
              >
                <FaPlay className="w-3 h-3" />
                कैसे काम करता है?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats - Floating Card */}
      <div className="px-4 lg:px-8 -mt-8 lg:-mt-16 relative z-10 max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl lg:rounded-3xl shadow-xl shadow-neutral-900/5 border border-neutral-100 p-6 lg:p-10 grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 lg:gap-8 divide-x-0 md:divide-x divide-neutral-100">
           {[
             { label: 'Farmers', value: '10K+', sub: 'Trusted Users' },
             { label: 'Mandis', value: '500+', sub: 'Real-time Data' },
             { label: 'Support', value: '24/7', sub: 'AI Assistant' },
             { label: 'Language', value: 'हिंदी', sub: 'Voice Enabled' },
           ].map((stat, idx) => (
             <div key={idx} className="text-center px-2 lg:px-4">
               <p className="text-2xl lg:text-4xl font-bold text-neutral-900 mb-1">{stat.value}</p>
               <p className="text-xs uppercase tracking-wider text-neutral-500 font-semibold">{stat.label}</p>
               <p className="text-[10px] text-neutral-400 mt-1">{stat.sub}</p>
             </div>
           ))}
        </div>
      </div>

      {/* Features Grid */}
      <section className="px-4 lg:px-8 py-16 lg:py-24 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
                <h2 className="text-2xl lg:text-4xl font-bold text-neutral-900 mb-3 tracking-tight">
                हमारी सेवाएं <span className="text-neutral-400 font-normal ml-2 text-xl">(Our Services)</span>
                </h2>
                <p className="text-neutral-500 max-w-xl text-lg">
                आधुनिक तकनीक के साथ आपकी खेती को और भी बेहतर बनाने के लिए।
                </p>
            </div>
            <Link to="/services" className="text-primary-600 font-semibold hover:text-primary-700 flex items-center gap-2">
                सभी देखें <FaArrowRight className="w-3 h-3" />
            </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-b ${feature.bgGradient} rounded-[2rem] p-8 border ${feature.border} hover:shadow-xl hover:shadow-${feature.color.split('-')[1]}-100 transition-all duration-300 hover:-translate-y-2 cursor-pointer`}
            >
              <div className={`w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-1">{feature.title}</h3>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-4">{feature.titleEn}</p>
              <p className="text-neutral-600 leading-relaxed mb-6">{feature.description}</p>
              
              <div className="flex items-center text-sm font-semibold text-neutral-900 gap-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  Try Now <FaArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions - Capsules */}
      <section className="px-4 lg:px-8 pb-12">
        <div className="max-w-7xl mx-auto bg-neutral-50 rounded-[2rem] p-8 lg:p-12 border border-neutral-100">
           <div className="text-center mb-8">
               <h3 className="text-xl font-bold text-neutral-900">त्वरित कार्य (Quick Actions)</h3>
           </div>
          <div className="flex flex-wrap justify-center gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className={`flex items-center gap-3 px-6 py-4 bg-white rounded-2xl border ${action.color.replace('text-', 'border-').split(' ')[2]} shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group`}
              >
                <div className={`p-2 rounded-lg ${action.color.split(' ')[1]} bg-opacity-30`}>
                  <action.icon className={`w-5 h-5 ${action.color.split(' ')[0]}`} />
                </div>
                <span className="font-semibold text-neutral-700 group-hover:text-neutral-900">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
