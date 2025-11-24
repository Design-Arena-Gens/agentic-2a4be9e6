'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AtlasVisualization from './components/AtlasVisualization';
import TopicPanel from './components/TopicPanel';
import { generateAtlasData } from './utils/dataGenerator';

export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState<any>(null);
  const [atlasData, setAtlasData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    const data = generateAtlasData();
    setAtlasData(data);
    setIsLoading(false);

    // Generate particles only on client side
    if (typeof window !== 'undefined') {
      setParticles([...Array(50)].map((_, i) => ({
        id: i,
        startX: Math.random() * window.innerWidth,
        endX: Math.random() * window.innerWidth,
        startY: Math.random() * window.innerHeight,
        endY: Math.random() * window.innerHeight,
        duration: Math.random() * 20 + 10,
        left: Math.random() * 100,
        top: Math.random() * 100,
      })));
    }
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-30"
            animate={{
              x: [particle.startX, particle.endX],
              y: [particle.startY, particle.endY],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              left: particle.left + '%',
              top: particle.top + '%',
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 border-b border-purple-500/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                ChatGPT Atlas
              </h1>
              <p className="text-gray-400 mt-1">Explore the landscape of AI conversations</p>
            </div>
            <div className="flex gap-4">
              <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">
                Export Data
              </button>
              <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors">
                Settings
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main content */}
      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-[600px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Visualization */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 h-[600px]"
                >
                  <AtlasVisualization
                    data={atlasData}
                    onSelectTopic={setSelectedTopic}
                    selectedTopic={selectedTopic}
                  />
                </motion.div>
              </div>

              {/* Topic details panel */}
              <div className="lg:col-span-1">
                <AnimatePresence mode="wait">
                  {selectedTopic ? (
                    <TopicPanel
                      topic={selectedTopic}
                      onClose={() => setSelectedTopic(null)}
                    />
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 h-[600px] flex items-center justify-center"
                    >
                      <p className="text-gray-400 text-center">
                        Select a topic node to view details
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6"
          >
            {[
              { label: 'Total Topics', value: atlasData?.nodes.length || 0 },
              { label: 'Connections', value: atlasData?.links.length || 0 },
              { label: 'Categories', value: new Set(atlasData?.nodes.map((n: any) => n.category)).size || 0 },
              { label: 'Active Clusters', value: '12' }
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-4"
              >
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-purple-400 mt-1">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </main>
  );
}
