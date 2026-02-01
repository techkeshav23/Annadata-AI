import React, { useState, useEffect } from 'react';
import { FaUser, FaMapMarkerAlt, FaPhone, FaLeaf, FaEdit, FaSave, FaCog, FaBell, FaGlobe, FaSignOutAlt, FaChevronRight, FaCheck } from 'react-icons/fa';
import { useUser } from '../context/UserContext';
import { ProfileSkeleton, Spinner } from '../components/common/LoadingStates';

const ProfilePage = () => {
  const { profile, isLoading, updateUserProfile, logout, user } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [localProfile, setLocalProfile] = useState({
    name: '',
    phone: '',
    location: { state: '', district: '', village: '' },
    crops: [],
    language: 'hindi'
  });

  // Sync local state with context profile
  useEffect(() => {
    if (profile) {
      setLocalProfile({
        name: profile.name || 'किसान भाई',
        phone: profile.phone || '',
        location: profile.location || { state: '', district: '', village: '' },
        crops: profile.crops || [],
        language: profile.language || 'hindi'
      });
    }
  }, [profile]);

  const handleSave = async () => {
    setIsSaving(true);
    const result = await updateUserProfile({
      name: localProfile.name,
      location: localProfile.location,
      language: localProfile.language
    });
    
    setIsSaving(false);
    if (result.success) {
      setSaveSuccess(true);
      setIsEditing(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleLogout = () => {
    if (window.confirm('क्या आप लॉग आउट करना चाहते हैं?')) {
      logout();
    }
  };

  const menuItems = [
    { icon: FaBell, label: 'सूचनाएं', sublabel: 'Notifications', badge: '3' },
    { icon: FaGlobe, label: 'भाषा', sublabel: 'Language', value: localProfile.language === 'hindi' ? 'हिंदी' : 'English' },
    { icon: FaCog, label: 'सेटिंग्स', sublabel: 'Settings' },
  ];

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  const displayLocation = localProfile.location?.district 
    ? `${localProfile.location.district}, ${localProfile.location.state}`
    : localProfile.location?.state || 'स्थान सेट करें';

  return (
    <div className="min-h-screen pb-8">
      {/* Success Toast */}
      {saveSuccess && (
        <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2">
          <FaCheck className="w-4 h-4" />
          <span>प्रोफाइल सेव हो गई!</span>
        </div>
      )}

      {/* Profile Header */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white px-4 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                <span className="text-4xl">👨‍🌾</span>
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-white text-primary-600 rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
                <FaEdit className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {/* Info */}
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-bold mb-1">{localProfile.name}</h1>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-primary-200">
                <FaMapMarkerAlt className="w-3.5 h-3.5" />
                <span className="text-sm">{displayLocation}</span>
              </div>
              {user?.sessionId && (
                <p className="text-xs text-primary-300 mt-1">
                  Session: {user.sessionId.slice(0, 8)}...
                </p>
              )}
            </div>
            
            {/* Edit Button */}
            <button
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
              disabled={isSaving}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur rounded-xl text-sm font-medium transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              {isSaving ? (
                <Spinner size="sm" className="border-white border-t-transparent" />
              ) : isEditing ? (
                <FaSave className="w-4 h-4" />
              ) : (
                <FaEdit className="w-4 h-4" />
              )}
              {isSaving ? 'सेव हो रहा...' : isEditing ? 'सेव करें' : 'एडिट करें'}
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 lg:px-8 -mt-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Details */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">व्यक्तिगत जानकारी</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FaUser className="w-4 h-4 text-primary-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">नाम</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={localProfile.name}
                      onChange={(e) => setLocalProfile({ ...localProfile, name: e.target.value })}
                      className="w-full bg-transparent text-gray-900 font-medium focus:outline-none border-b border-primary-300"
                    />
                  ) : (
                    <p className="text-gray-900 font-medium">{localProfile.name}</p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FaPhone className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">फोन नंबर</p>
                  <p className="text-gray-900 font-medium">{localProfile.phone || 'Not set'}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <FaMapMarkerAlt className="w-4 h-4 text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">राज्य</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={localProfile.location?.state || ''}
                      onChange={(e) => setLocalProfile({ 
                        ...localProfile, 
                        location: { ...localProfile.location, state: e.target.value } 
                      })}
                      className="w-full bg-transparent text-gray-900 font-medium focus:outline-none border-b border-primary-300"
                      placeholder="राज्य दर्ज करें"
                    />
                  ) : (
                    <p className="text-gray-900 font-medium">{localProfile.location?.state || 'Not set'}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <FaMapMarkerAlt className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">जिला</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={localProfile.location?.district || ''}
                      onChange={(e) => setLocalProfile({ 
                        ...localProfile, 
                        location: { ...localProfile.location, district: e.target.value } 
                      })}
                      className="w-full bg-transparent text-gray-900 font-medium focus:outline-none border-b border-primary-300"
                      placeholder="जिला दर्ज करें"
                    />
                  ) : (
                    <p className="text-gray-900 font-medium">{localProfile.location?.district || 'Not set'}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Crops */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">मेरी फसलें</h2>
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                + फसल जोड़ें
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {(localProfile.crops?.length > 0 ? localProfile.crops : ['गेहूं', 'धान', 'सरसों']).map((crop, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-xl text-sm font-medium"
                >
                  <FaLeaf className="w-3.5 h-3.5" />
                  {crop}
                </span>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
              >
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-gray-600" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-gray-900 font-medium">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.sublabel}</p>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-medium rounded-full">
                    {item.badge}
                  </span>
                )}
                {item.value && (
                  <span className="text-sm text-gray-500">{item.value}</span>
                )}
                <FaChevronRight className="w-4 h-4 text-gray-300" />
              </button>
            ))}
          </div>

          {/* Logout */}
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 text-red-600 rounded-2xl font-medium hover:bg-red-100 transition-colors"
          >
            <FaSignOutAlt className="w-4 h-4" />
            लॉग आउट करें
          </button>

          {/* App Info */}
          <div className="text-center py-4">
            <p className="text-sm text-gray-400">Annadata AI v1.0.0</p>
            <p className="text-xs text-gray-300 mt-1">Made with ❤️ for Indian Farmers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
