import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import img01 from '../assets/Banner Images/img07.jpg';
import img02 from '../assets/Banner Images/img02.jpg';
import img03 from '../assets/Banner Images/img03.jpg';
import img04 from '../assets/Banner Images/img04.jpg';
import img05 from '../assets/Banner Images/img05.jpg';

export default function Banner() {
  const slides = [
    {
      title: 'Transform Your Fitness Journey',
      subtitle: 'Empower Your Every Move',
      description:
        'Experience a smarter way to stay fit with personalized workouts, tracking tools, and real-time insights.',
      button: 'Get Started Today',
      image: img01,
    },
    {
      title: 'Train Smarter, Not Harder',
      subtitle: 'Tech Meets Training',
      description:
        'Unlock your full potential with AI-powered fitness plans built just for you',
      button: 'Explore Smart Plans',
      image: img02,
    },
    {
      title: 'Join a Thriving Fitness Community',
      subtitle: ' Inspiration. Motivation. Accountability',
      description:
        'Connect with others who share your goals, celebrate milestones, and stay inspired together',
      button: 'Join the Community',
      image: img03,
    },
    {
      title: ' Track Progress Like a Pro',
      subtitle: 'Your Fitness, Visualized',
      description:
        'From calories burned to goals achieved — visualize your wellness progress with powerful analytics',
      button: 'View My Dashboard',
      image: img04,
    },
    {
      title: 'Fitness On Your Terms',
      subtitle: 'Anytime, Anywhere',
      description:
        'Access expert coaching, video workouts, and wellness tips — all from your phone',
      button: 'Start Free Trial',
      image: img05,
    },
  ];
  return (
    <div className="w-full md:h-[80vh] overflow-hidden bg-black mt-4">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-full"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="w-full md:h-[30rem] bg-cover bg-center bg-no-repeat flex items-center justify-start px-4 md:px-20"
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="md:max-w-xl w-xs  text-lime-200 bg-gradient-to-r from-black/80 to-transparent  shadow-xl md:p-6 p-3 rounded-xl"
              >
                <p className="text-[8px] md:text-sm text-lime-100 font-bold font-[Mulish] tracking-widest uppercase">
                  {slide.subtitle}
                </p>
                <h2 className="text-[10px] md:text-5xl font-extrabold font-[Suse] md:my-4 md:py-2 my-1 py-1">
                  {slide.title}
                </h2>
                <p className="md:mb-4 mb-2 text-[7px] md:text-lg  w-1/2 md:w-full text-lime-400 font-semibold font-[sora] ">
                  {slide.description}
                </p>
                <Link
                  to="/"
                  className="bg-lime-600 hover:bg-lime-800 text-white font-bold font-[Raleway] md:py-2 md:px-4 py-1 px-2 rounded shadow text-xs md:text-xl"
                >
                  {slide.button}
                </Link>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
