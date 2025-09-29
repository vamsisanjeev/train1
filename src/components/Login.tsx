import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Brain as Train, MapPin, Clock, Users, Zap, Crown, Shield } from 'lucide-react';

const Login: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (isAuthenticated) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate loading delay for smooth animation
    setTimeout(() => {
      const success = login(email, password);
      if (!success) {
        setError('Invalid credentials. Please try again.');
      }
      setIsLoading(false);
    }, 1000);
  };

  const fillCredentials = (role: 'admin' | 'operations') => {
    if (role === 'admin') {
      setEmail('admin@kmrl.com');
      setPassword('admin123');
    } else {
      setEmail('ops@kmrl.com');
      setPassword('ops123');
    }
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-emerald-900 overflow-hidden">
      {/* Animated Metro Lines Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-0 w-full h-2 bg-gradient-to-r from-transparent via-yellow-400 to-transparent animate-pulse shadow-lg"></div>
        <div className="absolute top-1/2 left-0 w-full h-2 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-pulse delay-500 shadow-lg"></div>
        <div className="absolute top-3/4 left-0 w-full h-2 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse delay-1000 shadow-lg"></div>
        
        {/* Additional animated elements */}
        <div className="absolute top-10 left-10 w-32 h-1 bg-gradient-to-r from-purple-400 to-pink-400 animate-pulse delay-300 transform rotate-45"></div>
        <div className="absolute bottom-20 right-20 w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 animate-pulse delay-700 transform -rotate-45"></div>
        
        {/* Moving Train Animation */}
        <div className="absolute top-1/4 left-0 w-8 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full train-move opacity-60"></div>
        <div className="absolute top-1/2 left-0 w-6 h-3 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full train-move opacity-50" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating Metro Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <Train className="absolute top-20 left-20 w-10 h-10 text-yellow-400 animate-bounce drop-shadow-lg" />
        <MapPin className="absolute top-32 right-32 w-8 h-8 text-emerald-400 animate-pulse drop-shadow-lg" />
        <Clock className="absolute bottom-32 left-32 w-9 h-9 text-blue-400 animate-spin drop-shadow-lg" style={{ animationDuration: '4s' }} />
        <Users className="absolute bottom-20 right-20 w-10 h-10 text-purple-400 animate-bounce delay-300 drop-shadow-lg" />
        <Zap className="absolute top-1/2 left-10 w-7 h-7 text-cyan-400 animate-pulse delay-500 drop-shadow-lg" />
        <Crown className="absolute top-40 right-10 w-8 h-8 text-yellow-300 animate-bounce delay-700 drop-shadow-lg" />
      </div>

      {/* Login Card */}
      <div className="bg-white/95 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-full max-w-md mx-4 transform transition-all duration-1000 animate-slide-up border border-white/20 interactive-card">
        <div className="text-center mb-8">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-full flex items-center justify-center mb-4 shadow-lg animate-pulse glow-pulse">
            <Train className="w-10 h-10 text-white drop-shadow-lg" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-2">MetroMind AI</h1>
          <p className="text-gray-700 font-medium">AI-Driven Train Scheduling System</p>
          <p className="text-sm text-gray-500 mt-2 font-medium">Kochi Metro Rail Limited</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm hover:shadow-md animated-border"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm hover:shadow-md animated-border"
              placeholder="Enter your password"
              required
            />
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm animate-shake shadow-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 text-white py-4 px-4 rounded-xl font-bold hover:from-blue-700 hover:via-purple-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl btn-glow"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                Signing In...
              </div>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Quick Login Buttons */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 text-center mb-3">Quick Login for Demo:</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => fillCredentials('admin')}
              className="bg-gradient-to-r from-purple-500 to-purple-600 text-white py-3 px-4 rounded-xl text-sm font-bold hover:from-purple-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 btn-glow"
            >
              <Shield className="w-4 h-4" />
              Admin Access
            </button>
            <button
              onClick={() => fillCredentials('operations')}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 px-4 rounded-xl text-sm font-bold hover:from-emerald-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 btn-glow"
            >
              <Users className="w-4 h-4" />
              Operations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;