import React from 'react';
import type { PersonalInfo } from '../../types/resume';
import { User, Mail, Phone, MapPin, Globe, Image as ImageIcon } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';

interface PersonalEditorProps {
  personalInfo: PersonalInfo;
  onChange: (info: PersonalInfo) => void;
  showPhoto: boolean;
  onTogglePhoto: (show: boolean) => void;
}

export const PersonalEditor: React.FC<PersonalEditorProps> = ({
  personalInfo,
  onChange,
  showPhoto,
  onTogglePhoto,
}) => {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...personalInfo, [field]: value });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <User size={16} className="text-blue-400" />
          Personal & Contact Details
        </h3>
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={showPhoto}
            onChange={(e) => onTogglePhoto(e.target.checked)}
            className="rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-0 cursor-pointer"
          />
          <span>Include Photo</span>
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
          <div className="relative">
            <input
              type="text"
              value={personalInfo.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              placeholder="e.g. Alex Morgan"
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Job Title */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Target / Current Title</label>
          <div className="relative">
            <input
              type="text"
              value={personalInfo.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="e.g. Senior Software Engineer"
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
            <Mail size={12} className="text-slate-400" /> Email Address
          </label>
          <input
            type="email"
            value={personalInfo.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="alex@example.com"
            className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
            <Phone size={12} className="text-slate-400" /> Phone Number
          </label>
          <input
            type="tel"
            value={personalInfo.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
            <MapPin size={12} className="text-slate-400" /> Location
          </label>
          <input
            type="text"
            value={personalInfo.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="City, State / Country"
            className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Portfolio / Website */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
            <Globe size={12} className="text-slate-400" /> Portfolio / Website
          </label>
          <input
            type="url"
            value={personalInfo.website}
            onChange={(e) => handleChange('website', e.target.value)}
            placeholder="https://yourdomain.com"
            className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* LinkedIn */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
            <LinkedinIcon size={12} className="text-slate-400" /> LinkedIn Profile
          </label>
          <input
            type="text"
            value={personalInfo.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            placeholder="linkedin.com/in/username"
            className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* GitHub */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
            <GithubIcon size={12} className="text-slate-400" /> GitHub / Behance / Git
          </label>
          <input
            type="text"
            value={personalInfo.github}
            onChange={(e) => handleChange('github', e.target.value)}
            placeholder="github.com/username"
            className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
          />
        </div>

        {/* Photo URL if enabled */}
        {showPhoto && (
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center gap-1.5">
              <ImageIcon size={12} className="text-slate-400" /> Headshot Photo URL
            </label>
            <input
              type="url"
              value={personalInfo.photoUrl}
              onChange={(e) => handleChange('photoUrl', e.target.value)}
              placeholder="https://example.com/avatar.jpg"
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        )}
      </div>
    </div>
  );
};
