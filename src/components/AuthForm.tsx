import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { copy } from '../copy';
import type { useAuth } from '../hooks/useAuth';

type AuthMode = 'login' | 'signup';

interface AuthFormProps {
  onSignIn: ReturnType<typeof useAuth>['signIn'];
  onSignUp: ReturnType<typeof useAuth>['signUp'];
}

export function AuthForm({ onSignIn, onSignUp }: AuthFormProps) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'login') {
        await onSignIn(email, password);
        toast.success(copy.auth.success.signedIn);
      } else {
        await onSignUp(email, password);
        toast.success(copy.auth.success.accountCreated);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('Invalid login credentials')) {
        toast.error(copy.auth.errors.invalidCredentials);
      } else if (msg.includes('User already registered')) {
        toast.error(copy.auth.errors.emailInUse);
      } else if (msg.includes('Password should be')) {
        toast.error(copy.auth.errors.weakPassword);
      } else {
        toast.error(copy.auth.errors.generic);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* App identity */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight">{copy.app.name}</span>
          </div>
          <p className="text-white/40 text-sm">{copy.app.tagline}</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-strong rounded-2xl p-8 shadow-2xl"
        >
          {/* Tabs */}
          <div className="flex p-1 bg-white/05 rounded-xl mb-8">
            {(['login', 'signup'] as AuthMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                  mode === m
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {m === 'login' ? copy.auth.loginTab : copy.auth.signupTab}
              </button>
            ))}
          </div>

          {/* Heading */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: mode === 'login' ? -10 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === 'login' ? 10 : -10 }}
              transition={{ duration: 0.2 }}
              className="mb-6"
            >
              <h1 className="text-xl font-semibold text-white">
                {mode === 'login' ? copy.auth.loginHeading : copy.auth.signupHeading}
              </h1>
              <p className="text-white/40 text-sm mt-1">
                {mode === 'login' ? copy.auth.loginSubheading : copy.auth.signupSubheading}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">
                {copy.auth.emailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.auth.emailPlaceholder}
                required
                className="input"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-white/50 mb-1.5">
                {copy.auth.passwordLabel}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={copy.auth.passwordPlaceholder}
                required
                minLength={6}
                className="input"
              />
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="btn-primary w-full mt-2"
            >
              {loading
                ? mode === 'login'
                  ? copy.auth.loginButtonLoading
                  : copy.auth.signupButtonLoading
                : mode === 'login'
                ? copy.auth.loginButton
                : copy.auth.signupButton}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
