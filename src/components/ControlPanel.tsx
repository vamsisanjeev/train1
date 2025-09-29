import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Play, Sparkles, RefreshCw, RotateCcw, Zap, Crown, Brain, BarChart3 } from 'lucide-react';

interface ControlPanelProps {
  mode: 'normal' | 'simulation' | 'festival';
  updateMode: (mode: 'normal' | 'simulation' | 'festival') => void;
  refreshData: () => void;
  onShowWhatIf: () => void;
  onShowAIComparison: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ mode, updateMode, refreshData, onShowWhatIf, onShowAIComparison }) => {
  const { user } = useAuth();

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 border border-gray-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Control Panel</h2>
          <p className="text-sm text-gray-600">
            Current Mode: <span className={`font-medium capitalize ${mode === 'festival' ? 'text-yellow-600' : mode === 'simulation' ? 'text-blue-600' : 'text-emerald-600'}`}>{mode}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Simulation Mode - Available to both roles */}
          <button
            onClick={() => updateMode('simulation')}
            disabled={mode === 'simulation'}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              mode === 'simulation'
                ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-lg scale-105 shadow-blue-400/30'
                : 'bg-gradient-to-r from-blue-100 to-emerald-100 text-blue-700 hover:from-blue-200 hover:to-emerald-200 hover:scale-105 hover:shadow-lg'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Simulation Mode</span>
            {mode !== 'simulation' && (
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse shadow-lg"></div>
            )}
          </button>

          {/* Festival Mode - Admin Only */}
          {user?.role === 'admin' && (
            <button
              onClick={() => updateMode('festival')}
              disabled={mode === 'festival'}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 relative overflow-hidden ${
                mode === 'festival'
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg scale-105 shadow-yellow-400/40'
                  : 'bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 hover:from-yellow-200 hover:to-orange-200 hover:scale-105 hover:shadow-lg'
              }`}
            >
              <Crown className="w-4 h-4" />
              <span>Festival Mode</span>
              {mode === 'festival' && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                  <Sparkles className="w-3 h-3 animate-spin" />
                </>
              )}
            </button>
          )}

          {/* What-If Simulator - Admin Only */}
          {user?.role === 'admin' && (
            <button
              onClick={onShowWhatIf}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-700 px-4 py-2 rounded-lg font-medium hover:from-purple-200 hover:to-indigo-200 hover:scale-105 transition-all duration-300 hover:shadow-lg"
            >
              <Brain className="w-4 h-4" />
              <span>What-If Analysis</span>
            </button>
          )}

          {/* AI Comparison */}
          <button
            onClick={onShowAIComparison}
            className="flex items-center space-x-2 bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700 px-4 py-2 rounded-lg font-medium hover:from-cyan-200 hover:to-blue-200 hover:scale-105 transition-all duration-300 hover:shadow-lg"
          >
            <BarChart3 className="w-4 h-4" />
            <span>AI vs Manual</span>
          </button>

          {/* Reset to Normal */}
          {mode !== 'normal' && (
            <button
              onClick={() => updateMode('normal')}
              className="flex items-center space-x-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:from-gray-200 hover:to-gray-300 hover:scale-105 transition-all duration-300 hover:shadow-lg"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Normal</span>
            </button>
          )}

          {/* Refresh Data */}
          <button
            onClick={refreshData}
            className="flex items-center space-x-2 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 px-4 py-2 rounded-lg font-medium hover:from-emerald-200 hover:to-teal-200 hover:scale-105 transition-all duration-300 hover:shadow-lg"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Mode Status Banner */}
      {mode === 'festival' && (
        <div className="mt-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-400 rounded-lg shadow-lg animate-pulse relative overflow-hidden">
          {/* Confetti Effect */}
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'][Math.floor(Math.random() * 4)]
                }}
              ></div>
            ))}
          </div>
          <div className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-yellow-600 animate-bounce" />
            <span className="font-medium text-yellow-800">🎉 Festival Mode Active – Extra Trains Deployed</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-yellow-400 rounded-full pulse-dot"></div>
              <div className="w-2 h-2 bg-orange-400 rounded-full pulse-dot" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-red-400 rounded-full pulse-dot" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </div>
        </div>
      )}

      {mode === 'simulation' && (
        <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-emerald-50 border-l-4 border-blue-400 rounded-lg shadow-lg">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-blue-600 animate-pulse" />
            <span className="font-medium text-blue-800">⚡ AI Simulation Mode Active – Optimized Scheduling</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
              <span className="text-xs text-blue-600 font-medium">LIVE</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;