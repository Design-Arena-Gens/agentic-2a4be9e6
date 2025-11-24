interface Node {
  id: string;
  name: string;
  category: string;
  size: number;
  color: string;
  description?: string;
  examples?: string[];
  relatedTopics?: string[];
}

interface Link {
  source: string;
  target: string;
  strength: number;
}

const categories = [
  { name: 'Technology', color: '#8b5cf6' },
  { name: 'Science', color: '#06b6d4' },
  { name: 'Arts & Creativity', color: '#ec4899' },
  { name: 'Business', color: '#f59e0b' },
  { name: 'Education', color: '#10b981' },
  { name: 'Philosophy', color: '#6366f1' },
  { name: 'Health', color: '#ef4444' },
];

const topics = [
  { name: 'Machine Learning', category: 'Technology', size: 35, description: 'The study of algorithms that improve through experience and data.' },
  { name: 'Neural Networks', category: 'Technology', size: 32, description: 'Computing systems inspired by biological neural networks.' },
  { name: 'Quantum Computing', category: 'Technology', size: 28, description: 'Computing using quantum-mechanical phenomena.' },
  { name: 'Blockchain', category: 'Technology', size: 25, description: 'Distributed ledger technology for secure transactions.' },
  { name: 'Web Development', category: 'Technology', size: 38, description: 'Building and maintaining websites and web applications.' },
  { name: 'Data Science', category: 'Technology', size: 36, description: 'Extracting insights from structured and unstructured data.' },
  { name: 'Cybersecurity', category: 'Technology', size: 30, description: 'Protecting systems and networks from digital attacks.' },

  { name: 'Astrophysics', category: 'Science', size: 26, description: 'The study of the physics of the universe.' },
  { name: 'Genetics', category: 'Science', size: 29, description: 'The study of genes and heredity.' },
  { name: 'Climate Science', category: 'Science', size: 31, description: 'Understanding Earth\'s climate system and changes.' },
  { name: 'Biology', category: 'Science', size: 27, description: 'The study of living organisms.' },
  { name: 'Chemistry', category: 'Science', size: 24, description: 'The study of matter and its properties.' },

  { name: 'Creative Writing', category: 'Arts & Creativity', size: 33, description: 'The art of crafting original written works.' },
  { name: 'Music Theory', category: 'Arts & Creativity', size: 22, description: 'Understanding the language and notation of music.' },
  { name: 'Digital Art', category: 'Arts & Creativity', size: 28, description: 'Creating art using digital technology.' },
  { name: 'Photography', category: 'Arts & Creativity', size: 25, description: 'The art of capturing images with cameras.' },

  { name: 'Entrepreneurship', category: 'Business', size: 34, description: 'Starting and running business ventures.' },
  { name: 'Marketing', category: 'Business', size: 30, description: 'Promoting and selling products or services.' },
  { name: 'Finance', category: 'Business', size: 28, description: 'Managing money and investments.' },
  { name: 'Leadership', category: 'Business', size: 26, description: 'Guiding and inspiring teams and organizations.' },

  { name: 'Language Learning', category: 'Education', size: 35, description: 'Acquiring proficiency in new languages.' },
  { name: 'Mathematics', category: 'Education', size: 32, description: 'The study of numbers, quantities, and shapes.' },
  { name: 'History', category: 'Education', size: 27, description: 'Studying past events and civilizations.' },
  { name: 'Psychology', category: 'Education', size: 31, description: 'Understanding the human mind and behavior.' },

  { name: 'Ethics', category: 'Philosophy', size: 29, description: 'Moral principles and values.' },
  { name: 'Consciousness', category: 'Philosophy', size: 26, description: 'The state of being aware and perceiving.' },
  { name: 'Logic', category: 'Philosophy', size: 23, description: 'The study of reasoning and argumentation.' },

  { name: 'Nutrition', category: 'Health', size: 30, description: 'The science of food and its effects on health.' },
  { name: 'Mental Health', category: 'Health', size: 33, description: 'Emotional and psychological well-being.' },
  { name: 'Fitness', category: 'Health', size: 28, description: 'Physical health and exercise.' },
];

export function generateAtlasData(): { nodes: Node[]; links: Link[] } {
  const categoryMap = new Map(categories.map(c => [c.name, c.color]));

  const nodes: Node[] = topics.map((topic, i) => ({
    id: `node-${i}`,
    name: topic.name,
    category: topic.category,
    size: topic.size,
    color: categoryMap.get(topic.category) || '#6366f1',
    description: topic.description,
    examples: generateExamples(topic.name),
    relatedTopics: generateRelatedTopics(topic.name, topics),
  }));

  const links: Link[] = [];

  // Create connections between related topics
  for (let i = 0; i < nodes.length; i++) {
    // Connect to topics in same category
    for (let j = i + 1; j < nodes.length; j++) {
      if (nodes[i].category === nodes[j].category && Math.random() > 0.4) {
        links.push({
          source: nodes[i].id,
          target: nodes[j].id,
          strength: Math.random() * 0.5 + 0.5,
        });
      }
    }

    // Create some cross-category connections
    for (let j = 0; j < nodes.length; j++) {
      if (i !== j && nodes[i].category !== nodes[j].category && Math.random() > 0.85) {
        links.push({
          source: nodes[i].id,
          target: nodes[j].id,
          strength: Math.random() * 0.3 + 0.2,
        });
      }
    }
  }

  return { nodes, links };
}

function generateExamples(topicName: string): string[] {
  const templates = [
    `How do I get started with ${topicName}?`,
    `What are the key concepts in ${topicName}?`,
    `Can you explain ${topicName} in simple terms?`,
    `What are some practical applications of ${topicName}?`,
  ];
  return templates;
}

function generateRelatedTopics(topicName: string, allTopics: any[]): string[] {
  return allTopics
    .filter(t => t.name !== topicName)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map(t => t.name);
}
