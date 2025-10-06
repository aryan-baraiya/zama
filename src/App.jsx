import React, { useState } from 'react';
import { Lock, Unlock, Calculator, Sparkles, Info, ChevronRight, Award, Zap, Shield, Eye, EyeOff } from 'lucide-react'; // Only remove unused if you confirm

const App = () => {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [operation, setOperation] = useState('add');
  const [stage, setStage] = useState('input');
  const [encryptedData, setEncryptedData] = useState({ val1: '', val2: '' });
  const [result, setResult] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [achievements, setAchievements] = useState([]);
  const [showTooltip, setShowTooltip] = useState('');

  // Mock encryption function
  const mockEncrypt = (value) => {
    const chars = '█▓▒░╬═╩╦╠╣╚╔╝╗║┌┐└┘├┤┬┴┼';
    let encrypted = '';
    for (let i = 0; i < 12; i++) {
      encrypted += chars[Math.floor(Math.random() * chars.length)];
    }
    return encrypted;
  };

  // Mock computation on encrypted data
  const performSecureComputation = () => {
    const num1 = parseFloat(input1) || 0;
    const num2 = parseFloat(input2) || 0;
    
    switch (operation) {
      case 'add':
        return num1 + num2;
      case 'multiply':
        return num1 * num2;
      case 'compare':
        return num1 > num2 ? `${num1} > ${num2}` : `${num1} ≤ ${num2}`;
      default:
        return 0;
    }
  };

  const handleEncrypt = async () => {
    if (!input1 || !input2 || isNaN(input1) || isNaN(input2)) {
      alert('Please enter valid numbers for both values');
      return;
    }
    setIsAnimating(true);
    setStage('encrypting');
    setTimeout(() => {
      setEncryptedData({
        val1: mockEncrypt(input1),
        val2: mockEncrypt(input2)
      });
      setStage('encrypted');
      setIsAnimating(false);
      // Add achievement
      if (!achievements.includes('first-encrypt')) {
        setAchievements([...achievements, 'first-encrypt']);
      }
    }, 1500);
  };

  const handleCompute = async () => {
    setIsAnimating(true);
    setStage('computing');
    
    setTimeout(() => {
      const computedResult = performSecureComputation();
      setResult(computedResult);
      setStage('computed');
      setIsAnimating(false);
      
      // Add achievement
      if (!achievements.includes('first-compute')) {
        setAchievements([...achievements, 'first-compute']);
      }
    }, 2000);
  };

  const handleDecrypt = async () => {
    setIsAnimating(true);
    setStage('decrypting');
    
    setTimeout(() => {
      setStage('decrypted');
      setIsAnimating(false);
      
      // Add achievement
      if (!achievements.includes('complete-cycle')) {
        setAchievements([...achievements, 'complete-cycle']);
      }
    }, 1500);
  };

  const reset = () => {
    setStage('input');
    setInput1('');
    setInput2('');
    setEncryptedData({ val1: '', val2: '' });
    setResult(null);
  };

  const InfoTooltip = ({ text, children }) => (
    <div className="relative inline-block">
      <div 
        onMouseEnter={() => setShowTooltip(text)}
        onFocus={() => setShowTooltip(text)}
        onMouseLeave={() => setShowTooltip('')}
        onBlur={() => setShowTooltip('')}
        className="cursor-help"
        tabIndex={0}
        aria-label={text}
      >
        {children}
      </div>
      {showTooltip === text && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap z-10" role="tooltip">
          {text}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
            <div className="border-4 border-transparent border-t-gray-900"></div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white p-4">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8 pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Zama Playground
              </h1>
              <p className="text-gray-400 text-sm">Interactive FHE Learning Experience</p>
            </div>
          </div>
          
          {/* Achievements */}
          <div className="flex items-center space-x-2">
            {achievements.length > 0 && (
              <div className="flex items-center space-x-1 bg-purple-900/30 px-3 py-1.5 rounded-full border border-purple-700/50">
                <Award className="w-4 h-4 text-yellow-400" />
                <span className="text-sm">{achievements.length} Badges</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Interactive Area */}
          <div className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-800/30">
            <h2 className="text-xl font-semibold mb-6 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-cyan-400" />
              FHE Simulator
            </h2>

            {/* Input Stage */}
            {stage === 'input' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">First Value</label>
                  <input
                    type="number"
                    value={input1}
                    onChange={(e) => setInput1(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-purple-700/50 rounded-lg focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="Enter a number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Second Value</label>
                  <input
                    type="number"
                    value={input2}
                    onChange={(e) => setInput2(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-purple-700/50 rounded-lg focus:outline-none focus:border-cyan-500 transition-all"
                    placeholder="Enter a number"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Operation</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['add', 'multiply', 'compare'].map((op) => (
                      <button
                        key={op}
                        onClick={() => setOperation(op)}
                        className={`px-4 py-2 rounded-lg border transition-all ${
                          operation === op
                            ? 'bg-purple-600 border-purple-500'
                            : 'bg-slate-800/50 border-purple-700/50 hover:border-purple-600'
                        }`}
                      >
                        {op === 'add' ? '➕ Add' : op === 'multiply' ? '✖️ Multiply' : '🔍 Compare'}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleEncrypt}
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold hover:from-cyan-400 hover:to-purple-500 transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-2"
                >
                  <Lock className="w-5 h-5" aria-label="Encrypt" />
                  <span>Encrypt Data</span>
                </button>
              </div>
            )}

            {/* Encrypting Animation */}
            {stage === 'encrypting' && (
              <div className="py-12 text-center">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-cyan-500 border-t-transparent mb-4"></div>
                <p className="text-lg animate-pulse">Encrypting your data...</p>
                <p className="text-sm text-gray-400 mt-2">Converting to ciphertext</p>
              </div>
            )}

            {/* Encrypted Stage */}
            {stage === 'encrypted' && (
              <div className="space-y-4">
                <div className="bg-slate-800/50 p-4 rounded-lg border border-green-700/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Encrypted Value 1</span>
                    <InfoTooltip text="This is ciphertext - encrypted data that looks random">
                      <Info className="w-4 h-4 text-gray-500" />
                    </InfoTooltip>
                  </div>
                  <div className="font-mono text-green-400 text-lg">{encryptedData.val1}</div>
                </div>
                
                <div className="bg-slate-800/50 p-4 rounded-lg border border-green-700/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Encrypted Value 2</span>
                    <InfoTooltip text="The server can't see your actual numbers">
                      <Info className="w-4 h-4 text-gray-500" />
                    </InfoTooltip>
                  </div>
                  <div className="font-mono text-green-400 text-lg">{encryptedData.val2}</div>
                </div>

                <button
                  onClick={handleCompute}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-semibold hover:from-purple-400 hover:to-pink-500 transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-2"
                >
                  <Calculator className="w-5 h-5" aria-label="Compute" />
                  <span>Compute on Encrypted Data</span>
                </button>
              </div>
            )}

            {/* Computing Animation */}
            {stage === 'computing' && (
              <div className="py-12 text-center">
                <div className="flex justify-center mb-4">
                  <div className="flex space-x-2">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-4 h-4 bg-purple-500 rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      ></div>
                    ))}
                  </div>
                </div>
                <p className="text-lg animate-pulse">Computing securely...</p>
                <p className="text-sm text-gray-400 mt-2">
                  Performing {operation} on encrypted data
                </p>
              </div>
            )}

            {/* Computed Stage */}
            {stage === 'computed' && (
              <div className="space-y-4">
                <div className="bg-slate-800/50 p-4 rounded-lg border border-purple-700/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Encrypted Result</span>
                    <InfoTooltip text="The result is still encrypted!">
                      <Info className="w-4 h-4 text-gray-500" />
                    </InfoTooltip>
                  </div>
                  <div className="font-mono text-purple-400 text-lg">{mockEncrypt(String(result))}</div>
                </div>

                <button
                  onClick={handleDecrypt}
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-cyan-600 rounded-lg font-semibold hover:from-green-400 hover:to-cyan-500 transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-2"
                >
                  <Unlock className="w-5 h-5" aria-label="Decrypt" />
                  <span>Decrypt Result</span>
                </button>
              </div>
            )}

            {/* Decrypting Animation */}
            {stage === 'decrypting' && (
              <div className="py-12 text-center">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-green-500 border-t-transparent mb-4"></div>
                <p className="text-lg animate-pulse">Decrypting result...</p>
              </div>
            )}

            {/* Final Result */}
            {stage === 'decrypted' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-green-900/30 to-cyan-900/30 p-6 rounded-lg border border-green-700/50">
                  <div className="text-center">
                    <Sparkles className="w-8 h-8 text-yellow-400 mx-auto mb-2" aria-label="Result" />
                    <p className="text-sm text-gray-400 mb-2">Decrypted Result</p>
                    <p className="text-3xl font-bold text-green-400">{result}</p>
                  </div>
                </div>

                <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-700/50">
                  <p className="text-sm text-blue-300">
                    🎉 Success! The computation happened without revealing your data!
                  </p>
                </div>

                <button
                  onClick={reset}
                  className="w-full py-3 bg-slate-700 rounded-lg font-semibold hover:bg-slate-600 transition-all"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>

          {/* Right Panel - Visualization */}
          <div className="space-y-6">
            {/* Data Flow Visualization */}
            <div className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-800/30">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Eye className="w-5 h-5 mr-2 text-cyan-400" />
                Data Flow Visualization
              </h2>

              <div className="grid grid-cols-2 gap-4">
                {/* Plain Data Flow */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-red-400 flex items-center">
                    <EyeOff className="w-4 h-4 mr-1" />
                    Without FHE (Insecure)
                  </h3>
                  <div className="space-y-2">
                    <div className={`p-3 rounded-lg border ${stage !== 'input' ? 'bg-red-900/20 border-red-700/50' : 'bg-slate-800/50 border-gray-700/50'}`}>
                      <p className="text-xs text-gray-400">Your Data</p>
                      <p className="font-mono">{input1 || '?'} & {input2 || '?'}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 mx-auto text-gray-600" />
                    <div className={`p-3 rounded-lg border ${stage === 'computing' ? 'bg-red-900/20 border-red-700/50 animate-pulse' : 'bg-slate-800/50 border-gray-700/50'}`}>
                      <p className="text-xs text-gray-400">Server Sees</p>
                      <p className="font-mono text-red-400">{input1 || '?'} & {input2 || '?'}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 mx-auto text-gray-600" />
                    <div className={`p-3 rounded-lg border ${stage === 'decrypted' ? 'bg-red-900/20 border-red-700/50' : 'bg-slate-800/50 border-gray-700/50'}`}>
                      <p className="text-xs text-gray-400">Result</p>
                      <p className="font-mono">{stage === 'decrypted' ? result : '?'}</p>
                    </div>
                  </div>
                </div>

                {/* Encrypted Data Flow */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-green-400 flex items-center">
                    <Lock className="w-4 h-4 mr-1" />
                    With FHE (Secure)
                  </h3>
                  <div className="space-y-2">
                    <div className={`p-3 rounded-lg border ${stage !== 'input' ? 'bg-green-900/20 border-green-700/50' : 'bg-slate-800/50 border-gray-700/50'}`}>
                      <p className="text-xs text-gray-400">Your Data</p>
                      <p className="font-mono">{input1 || '?'} & {input2 || '?'}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 mx-auto text-gray-600" />
                    <div className={`p-3 rounded-lg border ${['encrypted', 'computing', 'computed'].includes(stage) ? 'bg-green-900/20 border-green-700/50 animate-pulse' : 'bg-slate-800/50 border-gray-700/50'}`}>
                      <p className="text-xs text-gray-400">Server Sees</p>
                      <p className="font-mono text-green-400 text-xs">
                        {stage !== 'input' ? '█▓▒░╬═╩' : '???????'}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 mx-auto text-gray-600" />
                    <div className={`p-3 rounded-lg border ${stage === 'decrypted' ? 'bg-green-900/20 border-green-700/50' : 'bg-slate-800/50 border-gray-700/50'}`}>
                      <p className="text-xs text-gray-400">Result</p>
                      <p className="font-mono">{stage === 'decrypted' ? result : '?'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Info Panel */}
            <div className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-800/30">
              <h2 className="text-xl font-semibold mb-4">What is FHE?</h2>
              <div className="space-y-3 text-gray-300">
                <p className="text-sm leading-relaxed">
                  <strong className="text-cyan-400">Fully Homomorphic Encryption (FHE)</strong> is a breakthrough 
                  cryptographic technique that allows computations on encrypted data without decrypting it first.
                </p>
                <div className="grid gap-2">
                  <div className="flex items-start space-x-2">
                    <Shield className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                    <p className="text-sm">Your sensitive data remains private throughout processing</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Calculator className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                    <p className="text-sm">Servers can compute on data they cannot see</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Unlock className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                    <p className="text-sm">Only you can decrypt and see the final results</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement Badges */}
            {achievements.length > 0 && (
              <div className="bg-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-800/30">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <Award className="w-5 h-5 mr-2 text-yellow-400" />
                  Achievements Unlocked
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {achievements.includes('first-encrypt') && (
                    <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-3 rounded-lg border border-cyan-700/50 text-center">
                      <Lock className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
                      <p className="text-xs">First Encrypt</p>
                    </div>
                  )}
                  {achievements.includes('first-compute') && (
                    <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-3 rounded-lg border border-purple-700/50 text-center">
                      <Calculator className="w-6 h-6 text-purple-400 mx-auto mb-1" />
                      <p className="text-xs">First Compute</p>
                    </div>
                  )}
                  {achievements.includes('complete-cycle') && (
                    <div className="bg-gradient-to-r from-green-900/30 to-cyan-900/30 p-3 rounded-lg border border-green-700/50 text-center">
                      <Sparkles className="w-6 h-6 text-green-400 mx-auto mb-1" />
                      <p className="text-xs">Full Cycle</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-12 pb-6 text-center">
        <p className="text-gray-500 text-sm">
          Learn more about FHE and privacy-preserving computation at{' '}
          <span className="text-cyan-400">Zama.ai</span>
        </p>
      </footer>
    </div>
  );
};

export default App;