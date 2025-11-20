import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import svgPaths from '../imports/svg-lleyeml0fn';

const roadmapSteps = [
  {
    id: 1,
    title: "Lorem Ipsum Dolor",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
    dotPosition: { left: "248px", top: "606px" },
    cardPosition: { left: "249px", top: "674px" },
    numberPosition: { left: "418px", top: "573px" }
  },
  {
    id: 2,
    title: "Consectetur Adipiscing",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
    dotPosition: { left: "715px", top: "474px" },
    cardPosition: { left: "716px", top: "542px" },
    numberPosition: { left: "885px", top: "441px" }
  },
  {
    id: 3,
    title: "Duis Aute Irure",
    description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    dotPosition: { left: "1051px", top: "226px" },
    cardPosition: { left: "1052px", top: "294px" },
    numberPosition: { left: "1210px", top: "193px" }
  }
];

function RoadmapCard({ step, index }: { step: typeof roadmapSteps[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0.9, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, scale }}
      className="absolute"
    >
      {/* Background Number */}
      <p 
        className="absolute font-['Gilroy:Black',sans-serif] leading-[204px] not-italic opacity-5 text-[204px] text-black text-nowrap tracking-[-4.08px] whitespace-pre"
        style={{ left: step.numberPosition.left, top: step.numberPosition.top }}
      >
        {step.id}
      </p>
      
      {/* Card Content */}
      <div 
        className="absolute leading-[30px] text-[16px]"
        style={{ left: step.cardPosition.left, top: step.cardPosition.top }}
      >
        <p className="font-['Manrope:ExtraBold',sans-serif] font-extrabold text-black text-nowrap tracking-[-0.48px] whitespace-pre mb-[5px]">
          {step.title}
        </p>
        <p className="font-['Manrope:Medium',sans-serif] font-medium text-[#64607d] tracking-[-0.32px] w-[279px]">
          {step.description}
        </p>
      </div>

      {/* Dot with white background */}
      <div className="absolute" style={{ left: step.dotPosition.left, top: step.dotPosition.top }}>
        <div className="absolute bg-white rounded-[20px] size-[64px] -translate-x-[20px] -translate-y-[20px]" />
        <div className="absolute bg-[#c4c4c4] rounded-[10px] size-[23px] -translate-x-[11.5px] -translate-y-[11.5px]" />
      </div>
    </motion.div>
  );
}

function AnimatedCurvedPath() {
  const ref = useRef<SVGSVGElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.3"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0, 0.35, 0.7, 1]);

  return (
    <div className="absolute h-[395.256px] left-[123.5px] top-[235.2px] w-[1017px]">
      <svg 
        ref={ref}
        className="block size-full" 
        fill="none" 
        preserveAspectRatio="none" 
        viewBox="0 0 1070 449"
      >
        <g filter="url(#filter0_d_4_475)">
          <motion.path 
            d={svgPaths.p2f594000} 
            stroke="#DC2626" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="5"
            fill="none"
            style={{ pathLength }}
            initial={{ pathLength: 0 }}
          />
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="448.255" id="filter0_d_4_475" width="1070" x="-2.38419e-07" y="0">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feOffset dy="24" />
            <feGaussianBlur stdDeviation="12" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.215686 0 0 0 0 0.203922 0 0 0 0 0.662745 0 0 0 0.3 0" />
            <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_4_475" />
            <feBlend in="SourceGraphic" in2="effect1_dropShadow_4_475" mode="normal" result="shape" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

export function AnimatedRoadmap() {
  return (
    <section className="relative bg-white py-20 overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute left-[1115px] size-[456px] top-[182px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 456 456">
          <circle cx="228" cy="228" fill="#F5F8FF" r="228" />
        </svg>
      </div>

      <div className="relative h-[900px]">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute left-[125px] top-[174px]"
        >
          <p className="font-['Gilroy:Bold',sans-serif] leading-[normal] not-italic text-[14px] text-nowrap uppercase whitespace-pre mb-[32px]" style={{ color: '#DC2626' }}>
            Lorem Ipsum Dolor Sit Amet
          </p>
          <h1 className="font-['Manrope:ExtraBold',sans-serif] font-extrabold leading-[48px] text-[40px] text-black tracking-[-1.2px] mb-[16px]">
            Lorem ipsum dolor sit<br />amet consectetur elit
          </h1>
          <p className="font-['Manrope:Medium',sans-serif] font-medium leading-[30px] text-[#64607d] text-[16px] tracking-[-0.32px] w-[367px] mb-[32px]">
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.
          </p>
          <button className="hover:bg-[#B91C1C] rounded-[47px] h-[47px] px-[40px] transition-colors" style={{ backgroundColor: '#DC2626' }}>
            <p className="font-['Gilroy-SemiBold:☞',sans-serif] leading-[30px] not-italic text-[16px] text-center text-nowrap text-white tracking-[-0.32px] whitespace-pre">
              Get Started
            </p>
          </button>
        </motion.div>

        {/* Animated Curved Path */}
        <AnimatedCurvedPath />

        {/* Roadmap Cards */}
        {roadmapSteps.map((step, index) => (
          <RoadmapCard key={step.id} step={step} index={index} />
        ))}
      </div>
    </section>
  );
}