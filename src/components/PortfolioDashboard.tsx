import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiDollarSign, 
  FiPieChart, 
  FiTrendingUp,
  FiSave,
  FiRefreshCw
} from 'react-icons/fi';

// Types
interface Stock {
  symbol: string;
  name: string;
  allocationPercent: number;
  allocationDollar: number;
  currentValue: number;
  goalValue: number;
  type: 'growth' | 'speculative' | 'diversifier';
  sector: string;
  description: string;
}

interface PortfolioData {
  [key: string]: {
    goal: number;
    current: number;
  };
}

const PortfolioDashboard = () => {
  // Portfolio data - 5 core sectors with specified allocations
  const [stocks, setStocks] = useState<Stock[]>([
    // NVDA
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      allocationPercent: 16,
      allocationDollar: 720,
      currentValue: 0,
      goalValue: 720,
      type: 'growth',
      sector: 'SEMICONDUCTORS / AI',
      description: 'Core AI/graphics leader, dominates GPUs.'
    },
    // PLTR
    {
      symbol: 'PLTR',
      name: 'Palantir Technologies',
      allocationPercent: 16,
      allocationDollar: 720,
      currentValue: 50,
      goalValue: 720,
      type: 'growth',
      sector: 'SOFTWARE / AI / ADTECH',
      description: 'High-risk/high-reward AI + data analytics.'
    },
    // ASML
    {
      symbol: 'ASML',
      name: 'ASML Holding',
      allocationPercent: 10,
      allocationDollar: 450,
      currentValue: 0,
      goalValue: 450,
      type: 'growth',
      sector: 'SEMICONDUCTORS / AI',
      description: 'Monopoly on EUV lithography machines.'
    },
    // TSM
    {
      symbol: 'TSM',
      name: 'Taiwan Semiconductor',
      allocationPercent: 8,
      allocationDollar: 360,
      currentValue: 0,
      goalValue: 360,
      type: 'growth',
      sector: 'SEMICONDUCTORS / AI',
      description: 'World\'s largest semiconductor foundry.'
    },
    // COIN
    {
      symbol: 'COIN',
      name: 'Coinbase Global',
      allocationPercent: 8,
      allocationDollar: 360,
      currentValue: 50,
      goalValue: 360,
      type: 'speculative',
      sector: 'CRYPTO / FINTECH',
      description: 'Leading crypto exchange, proxy for crypto adoption.'
    },
    // LMT
    {
      symbol: 'LMT',
      name: 'Lockheed Martin',
      allocationPercent: 8,
      allocationDollar: 360,
      currentValue: 100,
      goalValue: 360,
      type: 'diversifier',
      sector: 'DEFENSE / INDUSTRIALS',
      description: 'Defense contractor with stable government contracts.'
    },
    // AMD
    {
      symbol: 'AMD',
      name: 'Advanced Micro Devices',
      allocationPercent: 6,
      allocationDollar: 270,
      currentValue: 0,
      goalValue: 270,
      type: 'growth',
      sector: 'SEMICONDUCTORS / AI',
      description: 'Strong #2 in CPUs, growing in GPUs.'
    },
    // TTD
    {
      symbol: 'TTD',
      name: 'The Trade Desk',
      allocationPercent: 6,
      allocationDollar: 270,
      currentValue: 0,
      goalValue: 270,
      type: 'growth',
      sector: 'SOFTWARE / AI / ADTECH',
      description: 'Leading programmatic advertising platform.'
    },
    // INTC
    {
      symbol: 'INTC',
      name: 'Intel Corporation',
      allocationPercent: 6,
      allocationDollar: 270,
      currentValue: 0,
      goalValue: 270,
      type: 'growth',
      sector: 'SEMICONDUCTORS / AI',
      description: 'Turnaround play in chips, new fabs coming online.'
    },
    // LEU
    {
      symbol: 'LEU',
      name: 'Centrus Energy',
      allocationPercent: 5,
      allocationDollar: 225,
      currentValue: 100,
      goalValue: 225,
      type: 'diversifier',
      sector: 'ENERGY / MATERIALS / DIVERSIFIERS',
      description: 'U.S. uranium enrichment, critical for nuclear power.'
    },
    // ARKK
    {
      symbol: 'ARKK',
      name: 'ARK Innovation ETF',
      allocationPercent: 5,
      allocationDollar: 225,
      currentValue: 0,
      goalValue: 225,
      type: 'speculative',
      sector: 'ENERGY / MATERIALS / DIVERSIFIERS',
      description: 'Diversified exposure to innovative and disruptive technologies.'
    },
      // MP
    {
      symbol: 'MP',
      name: 'MP Materials',
      allocationPercent: 3,
      allocationDollar: 135,
      currentValue: 0,
      goalValue: 135,
      type: 'diversifier',
      sector: 'ENERGY / MATERIALS / DIVERSIFIERS',
      description: 'U.S. rare earths producer, critical for EVs/tech.'
    },
    // FIG
    {
      symbol: 'FIG',
      name: 'Figure AI',
      allocationPercent: 3,
      allocationDollar: 135,
      currentValue: 85,
      goalValue: 135,
      type: 'speculative',
      sector: 'SOFTWARE / AI / ADTECH',
      description: 'Small speculative AI design software IPO.'
    }
  ]);

  const [totalPortfolioValue] = useState(4500);
  const [isSaving, setIsSaving] = useState(false);
  const [showSaveNotification, setShowSaveNotification] = useState(false);

  // Calculate totals
  const totalInvested = stocks.reduce((sum, stock) => sum + stock.currentValue, 0);
  const investedPercentage = (totalInvested / totalPortfolioValue * 100).toFixed(1);
  const holdingsCount = stocks.length;

  // Calculate allocations by type
  const allocationsByType = stocks.reduce((acc, stock) => {
    acc[stock.type] = (acc[stock.type] || 0) + stock.allocationPercent;
    return acc;
  }, {} as Record<string, number>);

  // Load saved data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('portfolioProgress');
    if (savedData) {
      try {
        const parsedData: PortfolioData = JSON.parse(savedData);
        setStocks(prevStocks => 
          prevStocks.map(stock => ({
            ...stock,
            currentValue: parsedData[stock.symbol]?.current || stock.currentValue
          }))
        );
      } catch (error) {
        console.error('Failed to load saved data:', error);
      }
    }
  }, []);

  // Save data to localStorage
  const savePortfolioData = () => {
    setIsSaving(true);
    
    const dataToSave: PortfolioData = {};
    stocks.forEach(stock => {
      dataToSave[stock.symbol] = {
        goal: stock.goalValue,
        current: stock.currentValue
      };
    });

    localStorage.setItem('portfolioProgress', JSON.stringify(dataToSave));
    
    // Show save notification
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 2000);
    setIsSaving(false);
  };

  // Update stock value
  const updateStockValue = (symbol: string, newValue: string) => {
    const value = Math.max(0, parseFloat(newValue) || 0);
    
    setStocks(prevStocks => 
      prevStocks.map(stock => 
        stock.symbol === symbol 
          ? { ...stock, currentValue: Math.min(value, stock.goalValue) } 
          : stock
      )
    );
  };

  // Get type color classes
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'growth':
        return 'bg-green-900/30 border-green-500/50 text-green-300';
      case 'speculative':
        return 'bg-yellow-900/30 border-yellow-500/50 text-yellow-300';
      case 'diversifier':
        return 'bg-blue-900/30 border-blue-500/50 text-blue-300';
      default:
        return 'bg-gray-800/50 border-gray-500/50';
    }
  };

  // Get progress bar color
  const getProgressColor = (type: string) => {
    switch (type) {
      case 'growth':
        return 'from-green-500 to-green-600';
      case 'speculative':
        return 'from-yellow-500 to-yellow-600';
      case 'diversifier':
        return 'from-blue-500 to-blue-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-4 md:p-6 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
              USA Portfolio
            </h1>
            <p className="text-gray-400">Track your investment progress and allocations</p>
          </div>
          <button
            onClick={savePortfolioData}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <FiRefreshCw className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <FiSave />
                <span>Save Progress</span>
              </>
            )}
          </button>
        </header>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Total Portfolio Value */}
          <div className="bg-gray-900/50 border border-gray-800/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <FiDollarSign className="text-blue-400 text-xl" />
              </div>
              <h3 className="text-gray-300 font-medium">Portfolio Value</h3>
            </div>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-3xl font-bold">${totalPortfolioValue.toLocaleString()}</span>
              <span className="text-green-400 text-sm mb-1">+12.5%</span>
            </div>
            <p className="text-gray-400 text-sm">Total portfolio value</p>
          </div>

          {/* Invested Amount */}
          <div className="bg-gray-900/50 border border-gray-800/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <FiTrendingUp className="text-green-400 text-xl" />
              </div>
              <h3 className="text-gray-300 font-medium">Invested</h3>
            </div>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-3xl font-bold">${totalInvested.toLocaleString()}</span>
              <span className="text-gray-400 text-sm mb-1">({investedPercentage}%)</span>
            </div>
            <p className="text-gray-400 text-sm">Total amount invested</p>
          </div>

          {/* Holdings Count */}
          <div className="bg-gray-900/50 border border-gray-800/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <FiPieChart className="text-purple-400 text-xl" />
              </div>
              <h3 className="text-gray-300 font-medium">Holdings</h3>
            </div>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-3xl font-bold">{holdingsCount}</span>
              <span className="text-gray-400 text-sm mb-1">stocks</span>
            </div>
            <p className="text-gray-400 text-sm">In your portfolio</p>
          </div>
        </div>

        {/* Risk Allocation */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-900/50 border border-gray-800/50 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="text-gray-300 font-medium mb-4">Risk Allocation</h3>
            <div className="flex flex-col gap-4">
              {Object.entries(allocationsByType).map(([type, percent]) => (
                <div key={type} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="capitalize flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        type === 'growth' ? 'bg-green-500' : 
                        type === 'speculative' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}></span>
                      {type === 'growth' ? 'Growth / Core' : type}
                    </span>
                    <span className="font-medium">{percent}%</span>
                  </div>
                  <div className="w-full bg-gray-800/50 rounded-full h-2">
                    <motion.div 
                      className={`h-full rounded-full ${
                        type === 'growth' ? 'bg-green-500' : 
                        type === 'speculative' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.8, type: 'spring' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sector Breakdown */}
          <div className="lg:col-span-2 bg-gray-900/50 border border-gray-800/50 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="text-gray-300 font-medium mb-4">Sector Breakdown</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Array.from(new Set(stocks.map(s => s.sector))).map(sector => {
                const sectorStocks = stocks.filter(s => s.sector === sector);
                const sectorAllocation = sectorStocks.reduce((sum, stock) => sum + stock.allocationPercent, 0);
                
                return (
                  <div key={sector} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300">{sector}</span>
                      <span className="font-medium">{sectorAllocation}%</span>
                    </div>
                    <div className="w-full bg-gray-800/50 rounded-full h-2">
                      <motion.div 
                        className="h-full rounded-full bg-gradient-to-r from-blue-400 to-green-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${sectorAllocation}%` }}
                        transition={{ duration: 0.8, type: 'spring' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Holdings Grid */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Your Holdings</h2>
            <div className="text-sm text-gray-400">
              Showing {stocks.length} {stocks.length === 1 ? 'holding' : 'holdings'}
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <AnimatePresence>
              {stocks.map((stock) => {
                const progress = (stock.currentValue / stock.goalValue) * 100;
                const isComplete = progress >= 100;
                
                return (
                  <motion.div
                    key={stock.symbol}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`bg-gray-900/50 border rounded-xl p-5 transition-all duration-200 ${
                      isComplete 
                        ? 'border-green-500/30 hover:border-green-500/50' 
                        : 'border-gray-800/50 hover:border-gray-700/50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold">{stock.symbol}</h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full border ${getTypeColor(stock.type)}`}>
                            {stock.type === 'growth' ? 'Growth' : stock.type === 'speculative' ? 'Speculative' : 'Diversifier'}
                          </span>
                        </div>
                        <p className="text-gray-300 text-sm">{stock.name}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold">{stock.allocationPercent}%</div>
                        <div className="text-gray-400 text-sm">${stock.allocationDollar}</div>
                      </div>
                    </div>

                    <p className="text-gray-300 text-sm mb-4">{stock.description}</p>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-400">Progress to Goal</span>
                        <span className="font-medium">
                          ${stock.currentValue.toLocaleString()} / ${stock.goalValue.toLocaleString()}
                        </span>
                      </div>
                      
                      <div className="w-full bg-gray-800/50 rounded-full h-2.5">
                        <motion.div 
                          className={`h-full rounded-full bg-gradient-to-r ${getProgressColor(stock.type)}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.8, type: 'spring' }}
                        />
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={stock.currentValue}
                          onChange={(e) => updateStockValue(stock.symbol, e.target.value)}
                          className="w-24 px-2 py-1 text-sm bg-gray-800/50 border border-gray-700/50 rounded text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                          min={0}
                          max={stock.goalValue}
                        />
                        <span className="text-xs text-gray-400">
                          of ${stock.goalValue.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-800/50 flex justify-between items-center">
                      <span className="text-xs text-gray-400">{stock.sector}</span>
                      {isComplete && (
                        <span className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded-full">
                          Goal Reached! 🎉
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Save Notification */}
      <AnimatePresence>
        {showSaveNotification && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className="bg-green-600/90 text-white px-6 py-3 rounded-lg shadow-lg backdrop-blur-sm flex items-center gap-2">
              <FiSave className="text-lg" />
              <span>Portfolio progress saved successfully!</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PortfolioDashboard;
