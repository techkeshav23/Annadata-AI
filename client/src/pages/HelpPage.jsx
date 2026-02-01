import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaQuestionCircle, FaChevronDown, FaChevronUp, FaExternalLinkAlt, FaWhatsapp, FaYoutube } from 'react-icons/fa';

const faqs = [
  {
    question: 'Annadata AI क्या है?',
    answer: 'Annadata AI एक AI-powered कृषि सहायक है जो किसानों को मौसम की जानकारी, मंडी भाव, और खेती से जुड़ी सलाह प्रदान करता है। आप हिंदी में बोलकर या टाइप करके जानकारी प्राप्त कर सकते हैं।'
  },
  {
    question: 'मंडी भाव कैसे देखें?',
    answer: 'चैट में जाकर "गेहूं का भाव" या "टमाटर का भाव" जैसे सवाल पूछें। AI आपको नजदीकी मंडियों के ताजा भाव बता देगा।'
  },
  {
    question: 'मौसम की जानकारी कैसे लें?',
    answer: 'बस पूछें "आज का मौसम कैसा है?" या "कल बारिश होगी क्या?" - AI आपके क्षेत्र का मौसम पूर्वानुमान बता देगा।'
  },
  {
    question: 'Voice feature कैसे use करें?',
    answer: 'चैट स्क्रीन पर माइक बटन दबाएं और हिंदी में बोलें। AI आपकी आवाज़ सुनकर जवाब देगा।'
  },
  {
    question: 'क्या यह app फ्री है?',
    answer: 'हां, Annadata AI पूरी तरह से मुफ्त है। किसानों की सेवा के लिए बनाया गया है।'
  }
];

const resources = [
  {
    title: 'किसान हेल्पलाइन',
    description: '24x7 टोल-फ्री नंबर',
    value: '1800-180-1551',
    icon: FaPhone,
    color: 'bg-green-100 text-green-600'
  },
  {
    title: 'PM-KISAN योजना',
    description: 'सरकारी सहायता',
    value: 'pmkisan.gov.in',
    icon: FaExternalLinkAlt,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'मौसम विभाग',
    description: 'IMD India',
    value: 'mausam.imd.gov.in',
    icon: FaExternalLinkAlt,
    color: 'bg-amber-100 text-amber-600'
  }
];

const HelpPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white px-4 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FaQuestionCircle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold mb-2">मदद और सहायता</h1>
          <p className="text-blue-100">आपके सवालों का जवाब यहां पाएं</p>
        </div>
      </div>

      <div className="px-4 lg:px-8 -mt-6">
        <div className="max-w-4xl mx-auto">
          {/* Quick Contact */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">तुरंत संपर्क करें</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="tel:1800-180-1551"
                className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <FaPhone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">किसान हेल्पलाइन</p>
                  <p className="text-green-600 font-medium">1800-180-1551</p>
                </div>
              </a>
              
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <FaWhatsapp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">WhatsApp सहायता</p>
                  <p className="text-green-600 font-medium">मैसेज करें</p>
                </div>
              </a>
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-gray-100 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                    {openFaq === index ? (
                      <FaChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    ) : (
                      <FaChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-4 pb-4">
                      <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">उपयोगी संसाधन</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {resources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.value.includes('.') ? `https://${resource.value}` : `tel:${resource.value}`}
                  target={resource.value.includes('.') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex flex-col items-center text-center p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all"
                >
                  <div className={`w-12 h-12 ${resource.color} rounded-xl flex items-center justify-center mb-3`}>
                    <resource.icon className="w-5 h-5" />
                  </div>
                  <p className="font-semibold text-gray-900 text-sm">{resource.title}</p>
                  <p className="text-gray-500 text-xs mt-1">{resource.description}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Video Tutorials */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">वीडियो गाइड</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-gray-100 rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <FaYoutube className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">App कैसे use करें</p>
                  <p className="text-gray-500 text-xs">3 मिनट का वीडियो</p>
                </div>
              </div>
              <div className="bg-gray-100 rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <FaYoutube className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">Voice feature tutorial</p>
                  <p className="text-gray-500 text-xs">2 मिनट का वीडियो</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
