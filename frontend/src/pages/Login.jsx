import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-black">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-20">
        <Link to="/" className="text-2xl font-serif font-bold">Chess Academy</Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/courses" className="hover:underline">Courses</Link>
          <Link to="/schedule" className="hover:underline">Schedule</Link>
          <Link to="/tournaments" className="hover:underline">Tournaments</Link>
          <Link to="/coaches" className="hover:underline">Coaches</Link>
          <Link to="/news" className="hover:underline">News</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
          <Link to="/book-trial" className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">Book Trial</Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          <Icon name={open ? "X" : "Menu"} className="w-6 h-6" />
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t-2 border-black">
          <nav className="flex flex-col gap-4 p-4">
            <Link to="/" onClick={() => setOpen(false)} className="hover:underline">Home</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="hover:underline">About</Link>
            <Link to="/courses" onClick={() => setOpen(false)} className="hover:underline">Courses</Link>
            <Link to="/schedule" onClick={() => setOpen(false)} className="hover:underline">Schedule</Link>
            <Link to="/tournaments" onClick={() => setOpen(false)} className="hover:underline">Tournaments</Link>
            <Link to="/coaches" onClick={() => setOpen(false)} className="hover:underline">Coaches</Link>
            <Link to="/news" onClick={() => setOpen(false)} className="hover:underline">News</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="hover:underline">Contact</Link>
            <Link to="/book-trial" onClick={() => setOpen(false)} className="border-2 border-black px-4 py-2 text-center hover:bg-black hover:text-white transition-colors duration-300">Book Trial</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

const Footer = () => (
  <footer className="bg-white border-t-2 border-black">
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-serif font-bold mb-4">Chess Academy</h3>
          <p className="max-w-prose">Master the game of kings with expert instruction and competitive play.</p>
        </div>
        <div>
          <h4 className="font-serif font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/courses" className="hover:underline">Courses</Link></li>
            <li><Link to="/schedule" className="hover:underline">Schedule</Link></li>
            <li><Link to="/tournaments" className="hover:underline">Tournaments</Link></li>
            <li><Link to="/book-trial" className="hover:underline">Book Trial</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif font-bold mb-4">Contact</h4>
          <p>123 Chess Street<br />Mind City, MC 12345<br />info@chessacademy.com</p>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t-2 border-black text-center">
        <p>&copy; {new Date().getFullYear()} Chess Academy. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const Hero = () => (
  <section className="relative min-h-[50vh] flex items-center justify-center">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">Welcome Back</h1>
      <p className="text-xl md:text-2xl max-w-3xl mx-auto">Sign in to continue your chess journey</p>
    </div>
  </section>
);

const TabSelector = ({ activeTab, setActiveTab }) => (
  <div className="flex border-2 border-black mb-8">
    <button
      onClick={() => setActiveTab('login')}
      className={`flex-1 py-4 font-bold transition-colors duration-300 ${
        activeTab === 'login' ? 'bg-black text-white' : 'hover:bg-black hover:text-white'
      }`}
    >
      Login
    </button>
    <button
      onClick={() => setActiveTab('register')}
      className={`flex-1 py-4 font-bold transition-colors duration-300 ${
        activeTab === 'register' ? 'bg-black text-white' : 'hover:bg-black hover:text-white'
      }`}
    >
      Register
    </button>
  </div>
);

const LoginForm = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect API endpoint /api/auth/login
    localStorage.setItem('authToken', 'mock-token');
    onLogin();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block font-bold mb-2">Email *</label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full border-2 border-black p-3 bg-white"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label className="block font-bold mb-2">Password *</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            required
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full border-2 border-black p-3 bg-white pr-12"
            placeholder="Enter your password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
          >
            <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="border border-black"
          />
          <span className="text-sm">Remember me</span>
        </label>
        <button type="button" className="text-sm hover:underline">
          Forgot password?
        </button>
      </div>
      <button
        type="submit"
        className="w-full border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300"
      >
        Sign In
      </button>
    </form>
  );
};

const RegistrationForm = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '',
    level: '',
    experience: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (!acceptTerms) {
      alert('Please accept the terms and conditions');
      return;
    }
    // TODO: connect API endpoint /api/auth/register
    localStorage.setItem('authToken', 'mock-token');
    onRegister();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block font-bold mb-2">Full Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border-2 border-black p-3 bg-white"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block font-bold mb-2">Email *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full border-2 border-black p-3 bg-white"
            placeholder="your@email.com"
          />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block font-bold mb-2">Password *</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full border-2 border-black p-3 bg-white pr-12"
              placeholder="Min. 8 characters"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
            >
              <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div>
          <label className="block font-bold mb-2">Confirm Password *</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              required
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full border-2 border-black p-3 bg-white pr-12"
              placeholder="Confirm your password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
            >
              <Icon name={showConfirmPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block font-bold mb-2">Age</label>
          <select
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            className="w-full border-2 border-black p-3 bg-white"
          >
            <option value="">Select age</option>
            <option value="5-12">5-12 years</option>
            <option value="13-18">13-18 years</option>
            <option value="19-35">19-35 years</option>
            <option value="36-50">36-50 years</option>
            <option value="50+">50+ years</option>
          </select>
        </div>
        <div>
          <label className="block font-bold mb-2">Skill Level</label>
          <select
            value={formData.level}
            onChange={(e) => setFormData({ ...formData, level: e.target.value })}
            className="w-full border-2 border-black p-3 bg-white"
          >
            <option value="">Select level</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div>
          <label className="block font-bold mb-2">Experience</label>
          <select
            value={formData.experience}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            className="w-full border-2 border-black p-3 bg-white"
          >
            <option value="">Select experience</option>
            <option value="0-6months">0-6 months</option>
            <option value="6months-1year">6 months - 1 year</option>
            <option value="1-3years">1-3 years</option>
            <option value="3+years">3+ years</option>
          </select>
        </div>
      </div>
      <div className="border-2 border-black p-4">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            required
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-1"
          />
          <span className="text-sm">
            I accept the <Link to="/terms" className="underline">Terms of Service</Link> and{" "}
            <Link to="/privacy" className="underline">Privacy Policy</Link>
          </span>
        </label>
      </div>
      <button
        type="submit"
        disabled={!acceptTerms}
        className="w-full border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Create Account
      </button>
    </form>
  );
};

const SocialLogin = ({ onLogin }) => {
  const handleSocialLogin = (provider) => {
    // TODO: Implement social login
    localStorage.setItem('authToken', 'mock-social-token');
    onLogin();
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t-2 border-black" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white">Or continue with</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleSocialLogin('google')}
          className="border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
        >
          <Icon name="Chrome" className="w-5 h-5" />
          Google
        </button>
        <button
          onClick={() => handleSocialLogin('facebook')}
          className="border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
        >
          <Icon name="Facebook" className="w-5 h-5" />
          Facebook
        </button>
      </div>
    </div>
  );
};

const PasswordReset = ({ onClose }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement password reset
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border-2 border-black p-6">
        <h3 className="text-xl font-serif font-bold mb-4">Check Your Email</h3>
        <p className="mb-4">We've sent password reset instructions to {email}</p>
        <button
          onClick={onClose}
          className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300"
        >
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <div className="border-2 border-black p-6">
      <h3 className="text-xl font-serif font-bold mb-4">Reset Password</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-bold mb-2">Email Address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-2 border-black p-3 bg-white"
            placeholder="your@email.com"
          />
        </div>
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 border-2 border-black py-2 hover:bg-black hover:text-white transition-colors duration-300"
          >
            Send Reset Link
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 border-2 border-black py-2 hover:bg-black hover:text-white transition-colors duration-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

const Login = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [showPasswordReset, setShowPasswordReset] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <Hero />
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-md mx-auto">
              <TabSelector activeTab={activeTab} setActiveTab={setActiveTab} />
              
              {showPasswordReset ? (
                <PasswordReset onClose={() => setShowPasswordReset(false)} />
              ) : (
                <>
                  {activeTab === 'login' ? (
                    <LoginForm onLogin={handleLogin} />
                  ) : (
                    <RegistrationForm onRegister={handleLogin} />
                  )}
                  
                  <div className="mt-8 mb-8">
                    <SocialLogin onLogin={handleLogin} />
                  </div>
                  
                  {activeTab === 'login' && (
                    <div className="text-center">
                      <button
                        onClick={() => setShowPasswordReset(true)}
                        className="text-sm hover:underline"
                      >
                        Forgot your password?
                      </button>
                    </div>
                  )}
                </>
              )}
              
              <div className="mt-8 text-center">
                <p className="text-sm">
                  By {activeTab === 'login' ? 'logging in' : 'registering'}, you agree to our{" "}
                  <Link to="/terms" className="underline">Terms of Service</Link> and{" "}
                  <Link to="/privacy" className="underline">Privacy Policy</Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Login;