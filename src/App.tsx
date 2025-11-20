import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { AnimatedRoadmap } from './components/AnimatedRoadmap';
import { VideoSection } from './components/VideoSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';

function AutoLayoutVertical() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-white w-[708px]" data-name="Auto Layout Vertical">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[64px] w-[min-content]">Lorem ipsum dolor sit amet consectetur adipiscing</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[20px] w-[608px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
    </div>
  );
}

function AutoLayoutHorizontal() {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0 cursor-pointer hover:bg-[rgba(0,0,0,0.5)] transition-colors" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Learn More</p>
    </div>
  );
}

function AutoLayoutHorizontal1() {
  return (
    <div className="bg-[rgba(0,115,255,0.8)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0 cursor-pointer hover:bg-[rgba(0,115,255,1)] transition-colors" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Get Started</p>
    </div>
  );
}

function AutoLayoutHorizontal2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Auto Layout Horizontal">
      <AutoLayoutHorizontal />
      <AutoLayoutHorizontal1 />
    </div>
  );
}

function Content() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-[708px]" data-name="content-1">
      <AutoLayoutVertical />
      <AutoLayoutHorizontal2 />
    </div>
  );
}

function AutoLayoutVertical1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-white w-[708px]" data-name="Auto Layout Vertical">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[64px] w-[min-content]">Ut enim ad minim veniam quis nostrud exercitation</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[20px] w-[608px]">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    </div>
  );
}

function AutoLayoutHorizontal3() {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0 cursor-pointer hover:bg-[rgba(0,0,0,0.5)] transition-colors" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Explore Our Services</p>
    </div>
  );
}

function AutoLayoutHorizontal4() {
  return (
    <div className="bg-[rgba(0,115,255,0.8)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0 cursor-pointer hover:bg-[rgba(0,115,255,1)] transition-colors" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Contact Us</p>
    </div>
  );
}

function AutoLayoutHorizontal5() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0" data-name="Auto Layout Horizontal">
      <AutoLayoutHorizontal3 />
      <AutoLayoutHorizontal4 />
    </div>
  );
}

function Content1() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-[708px]" data-name="content-2">
      <AutoLayoutVertical1 />
      <AutoLayoutHorizontal5 />
    </div>
  );
}

function AutoLayoutVertical2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-white w-[708px]" data-name="Auto Layout Vertical">
      <p className="font-['Poppins:SemiBold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[64px] w-[min-content]">Duis aute irure dolor in reprehenderit voluptate</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[20px] w-[608px]">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur.</p>
    </div>
  );
}

function AutoLayoutHorizontal6() {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0 cursor-pointer hover:bg-[rgba(0,0,0,0.5)] transition-colors" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">View Case Studies</p>
    </div>
  );
}

function AutoLayoutHorizontal7() {
  return (
    <div className="bg-[rgba(0,115,255,0.8)] box-border content-stretch flex gap-[3px] h-[48px] items-center justify-center px-[24px] py-[16px] relative rounded-[100px] shadow-[0px_100px_80px_0px_rgba(0,0,0,0.07),0px_41.778px_33.422px_0px_rgba(0,0,0,0.05),0px_22.336px_17.869px_0px_rgba(0,0,0,0.04)] shrink-0 cursor-pointer hover:bg-[rgba(0,115,255,1)] transition-colors" data-name="Auto Layout Horizontal">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-nowrap text-white whitespace-pre">Partner With Us</p>
    </div>
  );
}

function AutoLayoutHorizontal8() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0" data-name="Auto Layout Horizontal">
      <AutoLayoutHorizontal6 />
      <AutoLayoutHorizontal7 />
    </div>
  );
}

function Content2() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-[708px]" data-name="content-3">
      <AutoLayoutVertical2 />
      <AutoLayoutHorizontal8 />
    </div>
  );
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const slides = [
    { 
      id: 0, 
      component: Content,
      image: "https://images.unsplash.com/photo-1758518731462-d091b0b4ed0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBsYXd5ZXIlMjBvZmZpY2V8ZW58MXx8fHwxNzYzNDAyMDI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    { 
      id: 1, 
      component: Content1,
      image: "https://images.unsplash.com/photo-1659870237858-c37e26a2e98f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXclMjBib29rcyUyMGNvdXJ0cm9vbXxlbnwxfHx8fDE3NjM0NjIzNzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    { 
      id: 2, 
      component: Content2,
      image: "https://images.unsplash.com/photo-1688167217076-190b0ec8428f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGxhd3llciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzQ1OTg2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
  ];

  const totalSlides = slides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 8000); // Auto-advance every 8 seconds (slower)

    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  const imageVariants = {
    enter: {
      opacity: 0,
      scale: 1.1,
    },
    center: {
      opacity: 1,
      scale: 1,
    },
    exit: {
      opacity: 0,
      scale: 0.95,
    },
  };

  const CurrentSlideComponent = slides[currentSlide].component;
  const currentImage = slides[currentSlide].image;

  return (
    <>
      <div className="relative size-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Background Images with Animation */}
        <AnimatePresence initial={false}>
          <motion.div
            key={currentSlide}
            variants={imageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              opacity: { duration: 1.2, ease: "easeInOut" },
              scale: { duration: 1.5, ease: "easeInOut" },
            }}
            className="absolute inset-0"
          >
            <ImageWithFallback
              src={currentImage}
              alt="Lawyer professional"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/70 to-transparent"></div>
          </motion.div>
        </AnimatePresence>

        {/* Main slider container */}
        <div className="relative size-full flex items-center justify-start pl-[160px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 200, damping: 35 },
                opacity: { duration: 0.6, ease: "easeInOut" },
              }}
              className="absolute"
            >
              <CurrentSlideComponent />
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-all z-10 group"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-all z-10 group"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all ${
                  index === currentSlide
                    ? 'w-12 bg-white'
                    : 'w-3 bg-white/40 hover:bg-white/60'
                } h-3 rounded-full`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
      
      <AnimatedRoadmap />
      <VideoSection />
      <FAQSection />
      <Footer />
    </>
  );
}