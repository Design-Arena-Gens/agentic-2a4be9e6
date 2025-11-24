'use client';

import { motion } from 'framer-motion';

interface Topic {
  id: string;
  name: string;
  category: string;
  size: number;
  color: string;
  description?: string;
  examples?: string[];
  relatedTopics?: string[];
}

interface TopicPanelProps {
  topic: Topic;
  onClose: () => void;
}

export default function TopicPanel({ topic, onClose }: TopicPanelProps) {
  const examples = topic.examples || [
    'How does this concept work?',
    'Can you explain the basics?',
    'What are the key principles?',
    'Show me an example'
  ];

  const relatedTopics = topic.relatedTopics || [
    'Machine Learning',
    'Neural Networks',
    'Data Science'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="bg-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 h-[600px] overflow-y-auto"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full"
            style={{ backgroundColor: topic.color }}
          />
          <div>
            <h2 className="text-2xl font-bold text-white">{topic.name}</h2>
            <p className="text-purple-400 text-sm">{topic.category}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-purple-900/30 rounded-lg p-3">
          <p className="text-gray-400 text-sm">Popularity</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 bg-gray-700 rounded-full h-2">
              <div
                className="bg-purple-500 h-2 rounded-full"
                style={{ width: `${Math.min(topic.size * 2, 100)}%` }}
              />
            </div>
            <span className="text-white text-sm font-bold">{topic.size}</span>
          </div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3">
          <p className="text-gray-400 text-sm">Connections</p>
          <p className="text-white text-2xl font-bold mt-1">
            {Math.floor(Math.random() * 20) + 5}
          </p>
        </div>
      </div>

      {/* Description */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-2">About</h3>
        <p className="text-gray-300 leading-relaxed">
          {topic.description || `${topic.name} is a fascinating area of discussion in AI conversations. Users frequently explore this topic to understand concepts, solve problems, and gain insights. It connects to various other domains and represents a key area of interest.`}
        </p>
      </div>

      {/* Example Questions */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3">Common Questions</h3>
        <div className="space-y-2">
          {examples.map((example, i) => (
            <div
              key={i}
              className="bg-gray-800/50 rounded-lg p-3 hover:bg-gray-800 transition-colors cursor-pointer"
            >
              <p className="text-gray-300 text-sm">{example}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Topics */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3">Related Topics</h3>
        <div className="flex flex-wrap gap-2">
          {relatedTopics.map((related, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-purple-600/30 border border-purple-500/50 rounded-full text-sm text-purple-300 hover:bg-purple-600/50 transition-colors cursor-pointer"
            >
              {related}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 pt-6 border-t border-gray-700 flex gap-3">
        <button className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors text-white font-medium">
          Explore Similar
        </button>
        <button className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors text-white font-medium">
          View Timeline
        </button>
      </div>
    </motion.div>
  );
}
