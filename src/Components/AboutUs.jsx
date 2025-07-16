import { motion } from 'framer-motion';
import aboutImg from '../assets/Banner Images/img06.jpg'

export default function AboutUs() {
  return (
    <section className="py-16 px-4 bg-black">
      <motion.h2
        className="md:text-5xl text-3xl font-extrabold text-center mb-12 text-white font-[Mulish]"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        About Us
      </motion.h2>

      <div className="max-w-7xl md:text-lg mx-auto grid md:grid-cols-2 gap-12 items-center font-[relaway]">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-white mb-6">
            <span className="font-semibold text-lg text-lime-200">Overview:</span> We are at
            the forefront of revolutionizing the fitness industry by combining
            technology and innovation. Our goal is to empower individuals and
            businesses to lead healthier, more active lives. Through our
            community-driven platform, we connect fitness seekers with tools,
            resources, and motivation to thrive in their wellness journey.
          </p>
          <p className="text-white">
            <span className="font-semibold text-lg text-lime-200">Mission:</span>
            Our mission is to deliver innovative fitness solutions that inspire,
            guide, and support every step of the wellness journey. We aim to
            build a supportive digital space where individuals and businesses
            come together to achieve their health goals — backed by data, expert
            insights, and a vibrant community.
          </p>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="w-full"
        >
          <img
            src={aboutImg}
            alt="About ThriveFit Gym"
            className="w-full rounded-xl shadow-lg object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
