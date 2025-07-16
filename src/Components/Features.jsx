import { Card } from 'flowbite-react';
import { motion } from 'framer-motion';
import {
  FaDumbbell,
  FaChartLine,
  FaUsers,
  FaVideo,
  FaAppleAlt,
} from 'react-icons/fa';
import trainer from '../assets/feature icon/trainer.png';
import planning from '../assets/feature icon/target.png';
import progress from '../assets/feature icon/performance.png';
import community from '../assets/feature icon/team.png';
import groupClass from '../assets/feature icon/group-class.png';
import nutrition from '../assets/feature icon/diet.png';
const features = [
  {
    title: 'Smart Workout Plans',
    description:
      'Get AI-powered personalized routines tailored to your fitness level and goals.',
    icon: <img src={planning} className="w-12" />,
  },
  {
    title: 'Real-Time Progress Tracking',
    description:
      'Monitor your daily achievements and track performance metrics easily.',
    icon: <img src={progress} className="w-12" />,
  },
  {
    title: 'Community Challenges',
    description:
      'Join challenges, compete with friends, and stay motivated together.',
    icon: <img src={community} className="w-12" />,
  },
  {
    title: 'Expert Trainers',
    description:
      'Work with certified professionals dedicated to your fitness success.',
    icon: <img src={trainer} className="w-12" />,
  },
  {
    title: 'Group Classes',
    description:
      'Engage in dynamic, instructor-led classes like yoga, HIIT, and Zumba.',
    icon: <img src={groupClass} className="w-12" />,
  },
  {
    title: 'Nutrition Insights',
    description:
      'Track your meals and get nutrition advice tailored to your goals.',
    icon: <img src={nutrition} className="w-12" />,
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
        className="md:text-5xl text-3xl font-extrabold text-center mb-12 text-white font-[Mulish]"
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
