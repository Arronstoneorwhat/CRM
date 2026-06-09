'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileUp, Check, AlertCircle, Loader } from 'lucide-react';
import Link from 'next/link';

const documentTypes = [
  { value: 'aadhaar', label: 'Aadhaar Card', description: 'Government ID' },
  { value: 'pan', label: 'PAN Card', description: 'Tax ID' },
  { value: 'passport_photo', label: 'Passport Photo', description: '4x6 cm' },
  { value: 'salary_slip', label: 'Salary Slip', description: 'Last 3 months' },
  { value: 'bank_statement', label: 'Bank Statement', description: 'Last 3 months' },
  { value: 'address_proof', label: 'Address Proof', description: 'Utility bill or lease'},
  { value: 'itr', label: 'Income Tax Return', description: 'Last 2 years' },
  { value: 'gst', label: 'GST Certificate', description: 'If applicable' },
  { value: 'business_documents', label: 'Business Documents', description: 'Registration etc' },
  { value: 'other', label: 'Other Documents', description: 'Any other docs' },
];

export default function CustomerUploadPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    applicantName: '',
    email: '',
    phone: '',
    loanType: 'personal',
    loanAmount: '',
  });
  const [selectedDocs, setSelectedDocs] = useState<{
    [key: string]: File | null;
  }>({});
  const [uploading, setUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleFileSelect = (docType: string, file: File | null) => {
    setSelectedDocs(prev => ({
      ...prev,
      [docType]: file,
    }));
  };

  const validateStep1 = () => {
    const newErrors: {[key: string]: string} = {};
    if (!formData.applicantName.trim()) newErrors.applicantName = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.loanAmount) newErrors.loanAmount = 'Loan amount is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const selectedCount = Object.values(selectedDocs).filter(f => f !== null).length;
    if (selectedCount === 0) {
      setErrors({ docs: 'Please upload at least one document' });
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;

    setUploading(true);
    try {
      // Simulate upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      setUploadComplete(true);
      setStep(3);
    } catch (error) {
      setErrors({ submit: 'Failed to upload documents' });
    } finally {
      setUploading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <Link href="/customer" className="text-brand-400 hover:text-brand-300 mb-6 inline-flex items-center gap-2">
          ← Back
        </Link>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1>Upload Your Documents</h1>
          <p>Securely submit your loan documents for verification</p>
        </motion.div>
      </div>

      {/* Progress Steps */}
      <motion.div
        className="max-w-4xl mx-auto mb-8"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="flex items-center justify-between">
          {[1, 2, 3].map((s) => (
            <motion.div key={s} className="flex-1" variants={itemVariants}>
              <div className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    s <= step
                      ? 'bg-brand-500 text-white scale-110'
                      : 'bg-slate-700 text-slate-400'
                  }`}
                >
                  {s < step ? <Check className="w-5 h-5" /> : s}
                </div>
                <div className={`flex-1 h-1 mx-2 rounded-full ${s < step ? 'bg-brand-500' : 'bg-slate-700'}`} />
              </div>
              <p className="text-xs mt-2 text-slate-400">
                {s === 1 ? 'Your Info' : s === 2 ? 'Documents' : 'Confirmation'}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        className="max-w-4xl mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Step 1: Personal Info */}
        {step === 1 && (
          <motion.div variants={itemVariants} className="card space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  name="applicantName"
                  value={formData.applicantName}
                  onChange={handleInputChange}
                  className={`input ${errors.applicantName ? 'input-error' : ''}`}
                  placeholder="Your full name"
                />
                {errors.applicantName && (
                  <p className="text-danger text-sm mt-1">{errors.applicantName}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`input ${errors.email ? 'input-error' : ''}`}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-danger text-sm mt-1">{errors.email}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`input ${errors.phone ? 'input-error' : ''}`}
                  placeholder="+91 XXXXX XXXXX"
                />
                {errors.phone && (
                  <p className="text-danger text-sm mt-1">{errors.phone}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Loan Type *</label>
                <select
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleInputChange}
                  className="input"
                >
                  <option value="personal">Personal Loan</option>
                  <option value="home">Home Loan</option>
                  <option value="auto">Auto Loan</option>
                  <option value="business">Business Loan</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Loan Amount (₹) *</label>
                <input
                  type="number"
                  name="loanAmount"
                  value={formData.loanAmount}
                  onChange={handleInputChange}
                  className={`input ${errors.loanAmount ? 'input-error' : ''}`}
                  placeholder="500000"
                />
                {errors.loanAmount && (
                  <p className="text-danger text-sm mt-1">{errors.loanAmount}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <button onClick={handleNext} className="btn btn-primary">
                Continue →
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Document Upload */}
        {step === 2 && (
          <motion.div variants={itemVariants} className="space-y-6">
            {errors.docs && (
              <div className="card bg-danger/10 border border-danger/20 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
                <p className="text-danger text-sm">{errors.docs}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {documentTypes.map((docType) => (
                <motion.label
                  key={docType.value}
                  variants={itemVariants}
                  className="card-interactive group cursor-pointer relative"
                >
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => handleFileSelect(docType.value, e.target.files?.[0] || null)}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold group-hover:text-brand-300 transition">{docType.label}</h3>
                      <p className="text-sm text-slate-500">{docType.description}</p>
                    </div>
                    {selectedDocs[docType.value] ? (
                      <div className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-success" />
                        <span className="text-xs text-slate-400">
                          {selectedDocs[docType.value]?.name}
                        </span>
                      </div>
                    ) : (
                      <FileUp className="w-5 h-5 text-slate-500 group-hover:text-brand-400 transition" />
                    )}
                  </div>
                </motion.label>
              ))}
            </div>

            <div className="flex justify-between">
              <button onClick={() => setStep(1)} className="btn btn-secondary">
                ← Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={uploading}
                className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {uploading && <Loader className="w-4 h-4 animate-spin" />}
                Submit Documents
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <motion.div variants={itemVariants} className="card text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-success/20 border-2 border-success mx-auto flex items-center justify-center">
              <Check className="w-8 h-8 text-success" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Documents Submitted!</h2>
              <p className="text-slate-400">
                Your documents have been securely uploaded. Our team will review them shortly.
              </p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-4 text-left space-y-2">
              <p className="text-sm"><strong>Reference Number:</strong> #LH{Date.now().toString().slice(-8)}</p>
              <p className="text-sm"><strong>Status:</strong> <span className="badge badge-primary">Under Review</span></p>
              <p className="text-sm"><strong>Next Steps:</strong> We'll contact you within 24 hours</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/customer" className="btn btn-secondary">
                Back to Home
              </Link>
              <button className="btn btn-primary">
                Track Status
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
