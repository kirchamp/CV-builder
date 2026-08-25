import React from 'react';
import type { Certification } from '../../types/resume';
import { Award, Plus, Trash2 } from 'lucide-react';

interface CertificationsEditorProps {
  certifications: Certification[];
  onChange: (certifications: Certification[]) => void;
}

export const CertificationsEditor: React.FC<CertificationsEditorProps> = ({
  certifications,
  onChange,
}) => {
  const addCert = () => {
    const newCert: Certification = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      issueDate: '',
      expiryDate: '',
      credentialUrl: '',
    };
    onChange([...certifications, newCert]);
  };

  const updateCert = (index: number, updated: Certification) => {
    const next = [...certifications];
    next[index] = updated;
    onChange(next);
  };

  const removeCert = (id: string) => {
    onChange(certifications.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Award size={16} className="text-blue-400" />
          Certifications & Accreditations ({certifications.length})
        </h3>
        <button
          type="button"
          onClick={addCert}
          className="flex items-center gap-1 text-xs bg-blue-600 hover:bg-blue-500 text-white font-medium px-2.5 py-1 rounded-md transition"
        >
          <Plus size={14} /> Add Certificate
        </button>
      </div>

      {certifications.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-700 rounded-lg text-slate-400 text-xs">
          No certifications listed. Click "Add Certificate" to include AWS, GCP, CKA, or other credentials.
        </div>
      ) : (
        <div className="space-y-3">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className="bg-slate-800/60 border border-slate-700/80 rounded-lg p-3.5 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">
                  #{index + 1} {cert.name || 'Certification Name'}
                </span>
                <button
                  type="button"
                  onClick={() => removeCert(cert.id)}
                  className="text-slate-400 hover:text-red-400 p-1 rounded transition"
                  title="Delete certificate"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Certification Name
                  </label>
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => updateCert(index, { ...cert, name: e.target.value })}
                    placeholder="e.g. AWS Certified Solutions Architect"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Issuing Organization
                  </label>
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => updateCert(index, { ...cert, issuer: e.target.value })}
                    placeholder="e.g. Amazon Web Services, Linux Foundation"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Issue Date
                  </label>
                  <input
                    type="text"
                    value={cert.issueDate}
                    onChange={(e) => updateCert(index, { ...cert, issueDate: e.target.value })}
                    placeholder="e.g. 2023-05"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Verification URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={cert.credentialUrl || ''}
                    onChange={(e) => updateCert(index, { ...cert, credentialUrl: e.target.value })}
                    placeholder="https://credly.com/..."
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
