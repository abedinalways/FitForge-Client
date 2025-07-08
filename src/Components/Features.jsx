import { Card } from 'flowbite-react';
import { motion } from 'framer-motion';
import {
  FaDumbbell,
  FaChartLine,
  FaUsers,
  FaVideo,
  FaAppleAlt,
} from 'react-icons/fa';

const features = [
  {
    title: 'Smart Workout Plans',
    description:
      'Get AI-powered personalized routines tailored to your fitness level and goals.',
    icon: <FaDumbbell className="text-4xl text-blue-500 mb-4" />,
  },
  {
    title: 'Real-Time Progress Tracking',
    description:
      'Monitor your daily achievements and track performance metrics easily.',
    icon: <FaChartLine className="text-4xl text-green-500 mb-4" />,
  },
  {
    title: 'Community Challenges',
    description:
      'Join challenges, compete with friends, and stay motivated together.',
    icon: <FaUsers className="text-4xl text-pink-500 mb-4" />,
  },
  {
    title: 'Expert Trainers',
    description:
      'Work with certified professionals dedicated to your fitness success.',
    icon: <FaVideo className="text-4xl text-purple-500 mb-4" />,
  },
  {
    title: 'Nutrition Insights',
    description:
      'Track your meals and get nutrition advice tailored to your goals.',
    icon: <FaAppleAlt className="text-4xl text-red-500 mb-4" />,
  },
];

export default function Features() {
  return (
    <section className="py-16 px-4 md:px-12 bg-black">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-5xl font-extrabold text-center mb-12 text-white font-[Mulish]"
      >
        Featured Highlights
      </motion.h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="font-[relaway] font-bold text-lg"
          >
            <Card className="max-w-sm font-[raleway] text-center">
              <div className="flex flex-col items-center justify-center h-full">
                {feature.icon}
              </div>
              <h5 className="text-2xl font-bold tracking-tight  text-gray-900 dark:text-white">
                {feature.title}
              </h5>
              <p className="font-normal tetx-center text-gray-700 dark:text-gray-400">
                {feature.description}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
