'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FileUp, Settings, BarChart3, Shield } from 'lucide-react';

const features = [
  {
    icon: FileUp,
    title: 'Upload Documents',
    description: 'Securely upload your loan documents for verification',
  },
  {
    icon: BarChart3,
    title: 'Track Progress',
    description: 'Monitor your loan application status in real-time',
  },
  {
    icon: Shield,
    title: 'Secure Upload',
    description: 'Your documents are encrypted and secured',
  },
  {
    icon: Settings,
    title: 'Easy Management',
    description: 'Manage all your documents in one place',
  },
];

export default function CustomerHome() {
  const router = useRouter();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600" />
            <span className="font-bold text-lg gradient-text">LoanHub</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/customer/login" className="btn btn-secondary text-sm">
              Login
            </Link>
            <Link href="/customer/signup" className="btn btn-primary text-sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="flex-1 pt-24 pb-12 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Your Loan,{' '}
                <span className="gradient-text">Simplified</span>
              </h1>
              <p className="text-lg text-slate-400 leading-relaxed">
                Upload your documents securely, track your loan application in real-time, and get instant updates. The fastest way to get your loan approved.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => router.push('/customer/upload')}
                  className="btn btn-primary"
                >
                  Start Upload
                </button>
                <button className="btn btn-secondary">
                  Learn More
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-slate-400">Secure & Encrypted</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400">✓ ISO Certified</span>
                </div>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              variants={itemVariants}
              className="relative h-96 bg-gradient-to-br from-brand-500/20 via-transparent to-purple-500/20 rounded-3xl border border-slate-700 flex items-center justify-center"
            >
              <motion.div
                animate={{ float: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-center"
              >
                <FileUp className="w-20 h-20 mx-auto text-brand-400 mb-4" />
                <p className="text-slate-400">Drag & drop your documents</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-800/50 border-t border-slate-700"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose Us?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We make the loan process transparent, secure, and fast
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="card-interactive group"
              >
                <feature.icon className="w-10 h-10 text-brand-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-12 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        <div className="max-w-3xl mx-auto text-center">
          <motion.div variants={itemVariants} className="card mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to Apply?
            </h2>
            <p className="text-slate-400 mb-6">
              Join thousands of happy customers who got their loans approved faster
            </p>
            <button onClick={() => router.push('/customer/upload')} className="btn btn-primary">
              Upload Documents Now
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-slate-900/50 border-t border-slate-700 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="#" className="hover:text-slate-200 transition">Features</Link></li>
              <li><Link href="#" className="hover:text-slate-200 transition">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="#" className="hover:text-slate-200 transition">About</Link></li>
              <li><Link href="#" className="hover:text-slate-200 transition">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="#" className="hover:text-slate-200 transition">Help Center</Link></li>
              <li><Link href="#" className="hover:text-slate-200 transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="#" className="hover:text-slate-200 transition">Privacy</Link></li>
              <li><Link href="#" className="hover:text-slate-200 transition">Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-8 text-center text-sm text-slate-500">
          <p>© 2024 LoanHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
