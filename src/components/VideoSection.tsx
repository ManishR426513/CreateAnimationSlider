import { motion } from 'motion/react';
import { Play, ArrowRight, Shield, Award, Users, X, Smartphone } from 'lucide-react';
import { useState } from 'react';

interface QuizQuestion {
  id: number;
  question: string;
  answers: string[];
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Lorem ipsum dolor sit amet?",
    answers: [
      "Consectetur adipiscing elit",
      "Sed do eiusmod tempor",
      "Incididunt ut labore",
      "Dolore magna aliqua"
    ]
  },
  {
    id: 2,
    question: "Ut enim ad minim veniam?",
    answers: [
      "Quis nostrud exercitation",
      "Ullamco laboris nisi",
      "Aliquip ex ea commodo",
      "Consequat duis aute"
    ]
  },
  {
    id: 3,
    question: "Duis aute irure dolor?",
    answers: [
      "Reprehenderit in voluptate",
      "Velit esse cillum",
      "Dolore eu fugiat",
      "Nulla pariatur excepteur"
    ]
  },
  {
    id: 4,
    question: "Excepteur sint occaecat?",
    answers: [
      "Cupidatat non proident",
      "Sunt in culpa qui",
      "Officia deserunt mollit",
      "Anim id est laborum"
    ]
  }
];

export function VideoSection() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setSelectedAnswer(null);
    setShowResults(false);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...selectedAnswers, selectedAnswer];
    setSelectedAnswers(newAnswers);
    setSelectedAnswer(null);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRetakeQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setSelectedAnswer(null);
    setShowResults(false);
  };

  const handleClaimNow = () => {
    setShowDownloadModal(true);
  };

  const calculateClaimAmount = () => {
    const baseAmount = 5000;
    const multiplier = selectedAnswers.reduce((acc, val) => acc + val + 1, 0);
    const minAmount = baseAmount + (multiplier * 500);
    const maxAmount = baseAmount + (multiplier * 1500);
    return { min: minAmount, max: maxAmount };
  };

  const claimAmount = calculateClaimAmount();

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #222B3A 0%, #223555 100%)' }}>
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle animated circles */}
        <motion.div
          className="absolute top-20 -left-20 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0, 124, 226, 0.1) 0%, transparent 70%)' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 -right-20 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(45, 144, 179, 0.08) 0%, transparent 70%)' }}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0" style={{ opacity: 0.02 }}>
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(203, 213, 224, 0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(203, 213, 224, 0.5) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {!quizStarted ? (
              <>
                {/* Small Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 backdrop-blur-xl px-4 py-2 rounded-full border"
                  style={{ 
                    backgroundColor: 'rgba(0, 124, 226, 0.1)',
                    borderColor: 'rgba(0, 124, 226, 0.3)'
                  }}
                >
                  <Shield className="w-4 h-4" style={{ color: '#007CE2' }} />
                  <span className="text-sm" style={{ color: '#CBD5E0' }}>Trusted Legal Experts</span>
                </motion.div>

                {/* Heading */}
                <div>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-white mb-4 leading-tight"
                  >
                    Lorem Ipsum Dolor{' '}
                    <span className="text-transparent bg-clip-text" style={{ 
                      backgroundImage: 'linear-gradient(to right, #007CE2, #2D90B3)' 
                    }}>
                      Sit Amet
                    </span>
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-lg leading-relaxed"
                    style={{ color: '#CBD5E0' }}
                  >
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </motion.p>
                </div>

                {/* Feature Points */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="backdrop-blur-xl rounded-lg p-2 mt-1" style={{ backgroundColor: 'rgba(0, 124, 226, 0.15)' }}>
                      <Award className="w-5 h-5" style={{ color: '#007CE2' }} />
                    </div>
                    <div>
                      <h4 className="text-white mb-1">Verified Attorneys</h4>
                      <p style={{ color: '#CBD5E0' }}>Access a network of licensed, experienced legal professionals</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="backdrop-blur-xl rounded-lg p-2 mt-1" style={{ backgroundColor: 'rgba(45, 144, 179, 0.15)' }}>
                      <Users className="w-5 h-5" style={{ color: '#2D90B3' }} />
                    </div>
                    <div>
                      <h4 className="text-white mb-1">24/7 Support</h4>
                      <p style={{ color: '#CBD5E0' }}>Round-the-clock assistance for all your legal needs</p>
                    </div>
                  </div>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  <motion.button
                    onClick={handleStartQuiz}
                    className="group relative backdrop-blur-xl px-8 py-4 rounded-xl transition-all duration-300 flex items-center gap-3 overflow-hidden"
                    style={{ 
                      backgroundColor: '#007CE2',
                      borderWidth: '1px',
                      borderColor: 'rgba(255, 255, 255, 0.2)'
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Shine effect on hover */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)'
                      }}
                    />
                    
                    <span className="relative text-white z-10">Take your quiz now</span>
                    <ArrowRight className="relative w-5 h-5 text-white z-10 group-hover:translate-x-1 transition-transform" />
                  </motion.button>

                  <p className="mt-3 text-sm" style={{ color: '#CBD5E0' }}>
                    No credit card required • Free consultation available
                  </p>
                </motion.div>
              </>
            ) : !showResults ? (
              // Quiz Questions
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm" style={{ color: '#CBD5E0' }}>
                      Question {currentQuestion + 1} of {quizQuestions.length}
                    </span>
                    <span className="text-sm" style={{ color: '#007CE2' }}>
                      {Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(203, 213, 224, 0.1)' }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: '#007CE2' }}
                      initial={{ width: '0%' }}
                      animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Question */}
                <motion.div
                  key={currentQuestion}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-white mb-6">
                    {quizQuestions[currentQuestion].question}
                  </h3>

                  {/* Answer Options */}
                  <div className="space-y-3 mb-6">
                    {quizQuestions[currentQuestion].answers.map((answer, index) => (
                      <motion.button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        className="w-full text-left p-4 rounded-xl border transition-all duration-300"
                        style={{
                          backgroundColor: selectedAnswer === index ? 'rgba(0, 124, 226, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                          borderColor: selectedAnswer === index ? '#007CE2' : 'rgba(0, 124, 226, 0.2)'
                        }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                            style={{ borderColor: selectedAnswer === index ? '#007CE2' : '#CBD5E0' }}
                          >
                            {selectedAnswer === index && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: '#007CE2' }}
                              />
                            )}
                          </div>
                          <span className="text-white">{answer}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Next Button */}
                  <motion.button
                    onClick={handleNextQuestion}
                    disabled={selectedAnswer === null}
                    className="w-full py-4 rounded-xl border transition-all duration-300"
                    style={{
                      backgroundColor: selectedAnswer !== null ? '#007CE2' : 'rgba(203, 213, 224, 0.1)',
                      borderColor: selectedAnswer !== null ? 'rgba(255, 255, 255, 0.2)' : 'rgba(203, 213, 224, 0.2)',
                      opacity: selectedAnswer !== null ? 1 : 0.5,
                      cursor: selectedAnswer !== null ? 'pointer' : 'not-allowed'
                    }}
                    whileHover={selectedAnswer !== null ? { scale: 1.02 } : {}}
                    whileTap={selectedAnswer !== null ? { scale: 0.98 } : {}}
                  >
                    <span className="text-white">
                      {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'See My Results'}
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>
            ) : (
              // Results Screen
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                {/* Success Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="flex justify-center mb-4"
                >
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(0, 124, 226, 0.2)' }}
                  >
                    <Award className="w-10 h-10" style={{ color: '#007CE2' }} />
                  </div>
                </motion.div>

                <h3 className="text-white text-center">
                  Your Potential Claim Value
                </h3>

                {/* Highlighted Money Range */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="p-8 rounded-2xl border text-center"
                  style={{
                    backgroundColor: 'rgba(0, 124, 226, 0.15)',
                    borderColor: 'rgba(0, 124, 226, 0.4)',
                    boxShadow: '0 0 30px rgba(0, 124, 226, 0.3)'
                  }}
                >
                  <p className="text-sm mb-3" style={{ color: '#CBD5E0' }}>
                    Estimated Range
                  </p>
                  <p 
                    className="mb-3"
                    style={{ 
                      background: 'linear-gradient(to right, #007CE2, #2D90B3)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      fontSize: '2.5rem'
                    }}
                  >
                    ${claimAmount.min.toLocaleString()} - ${claimAmount.max.toLocaleString()}
                  </p>
                  <p className="text-sm" style={{ color: '#CBD5E0' }}>
                    Based on your responses
                  </p>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-3"
                >
                  <motion.button
                    onClick={handleClaimNow}
                    className="w-full py-4 rounded-xl border transition-all duration-300"
                    style={{
                      backgroundColor: '#007CE2',
                      borderColor: 'rgba(255, 255, 255, 0.2)'
                    }}
                    whileHover={{ scale: 1.02, backgroundColor: '#2D90B3' }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-white">Claim Now!</span>
                  </motion.button>

                  <motion.button
                    onClick={handleRetakeQuiz}
                    className="w-full py-4 rounded-xl border transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      borderColor: 'rgba(0, 124, 226, 0.3)'
                    }}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="text-white">Retake Quiz</span>
                  </motion.button>
                </motion.div>

                <p className="text-center text-sm" style={{ color: '#CBD5E0' }}>
                  Free consultation • No obligation • Confidential
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Right Video Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Decorative background blob */}
            <motion.div
              className="absolute -inset-4 rounded-[40px] -z-10"
              style={{ background: 'linear-gradient(135deg, rgba(0, 124, 226, 0.15), rgba(45, 144, 179, 0.15))' }}
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Video Container with Glass Effect */}
            <div className="relative backdrop-blur-2xl rounded-[32px] overflow-hidden border shadow-2xl"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderColor: 'rgba(255, 255, 255, 0.1)'
              }}
            >
              {/* Aspect Ratio Container */}
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                {/* Video Element */}
                <video
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80"
                >
                  <source
                    src="https://assets.mixkit.co/videos/preview/mixkit-businessman-working-on-a-laptop-in-an-office-370-large.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support the video tag.
                </video>

                {/* Glass overlay on video */}
                <div className="absolute inset-0 pointer-events-none" style={{
                  background: 'linear-gradient(to bottom, transparent 0%, rgba(34, 43, 58, 0.3) 100%)'
                }} />
              </div>

              {/* Floating Play Indicator */}
              <motion.div
                className="absolute top-6 right-6 backdrop-blur-xl rounded-full p-3 border"
                style={{ 
                  backgroundColor: 'rgba(0, 124, 226, 0.2)',
                  borderColor: 'rgba(255, 255, 255, 0.2)'
                }}
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Play className="w-5 h-5 text-white fill-white" />
              </motion.div>

              {/* Bottom Info Bar */}
              <div className="absolute bottom-0 left-0 right-0 backdrop-blur-xl p-6 border-t"
                style={{ 
                  backgroundColor: 'rgba(34, 43, 58, 0.8)',
                  borderColor: 'rgba(255, 255, 255, 0.1)'
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white mb-1">See How It Works</p>
                    <p className="text-sm" style={{ color: '#CBD5E0' }}>
                      2:45 • Platform Overview
                    </p>
                  </div>
                  <motion.div
                    className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
                    style={{ backgroundColor: 'rgba(0, 124, 226, 0.3)' }}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 124, 226, 0.5)' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="w-5 h-5 text-white fill-white ml-1" />
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Floating Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-8 -left-8 backdrop-blur-2xl rounded-2xl p-4 border shadow-xl"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderColor: 'rgba(255, 255, 255, 0.2)'
              }}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl p-3" style={{ backgroundColor: 'rgba(0, 124, 226, 0.2)' }}>
                  <Users className="w-6 h-6" style={{ color: '#007CE2' }} />
                </div>
                <div>
                  <p className="text-white">10,000+</p>
                  <p className="text-sm" style={{ color: '#CBD5E0' }}>Happy Clients</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              className="absolute -top-8 -right-8 backdrop-blur-2xl rounded-2xl p-4 border shadow-xl"
              style={{ 
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderColor: 'rgba(255, 255, 255, 0.2)'
              }}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl p-3" style={{ backgroundColor: 'rgba(45, 144, 179, 0.2)' }}>
                  <Award className="w-6 h-6" style={{ color: '#2D90B3' }} />
                </div>
                <div>
                  <p className="text-white">98%</p>
                  <p className="text-sm" style={{ color: '#CBD5E0' }}>Success Rate</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Download Modal */}
      {showDownloadModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-6"
          style={{ backgroundColor: 'rgba(7, 10, 132, 0.85)', backdropFilter: 'blur(10px)' }}
          onClick={() => setShowDownloadModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-lg backdrop-blur-2xl rounded-3xl border overflow-hidden"
            style={{
              backgroundColor: 'rgba(34, 43, 58, 0.95)',
              borderColor: 'rgba(0, 124, 226, 0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowDownloadModal(false)}
              className="absolute top-6 right-6 z-10 backdrop-blur-xl rounded-full p-2 border transition-all"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderColor: 'rgba(255, 255, 255, 0.2)'
              }}
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="p-8 md:p-12">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="flex justify-center mb-6"
              >
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(0, 124, 226, 0.2)' }}
                >
                  <Smartphone className="w-10 h-10" style={{ color: '#007CE2' }} />
                </div>
              </motion.div>

              {/* Heading */}
              <h3 className="text-white text-center mb-3">
                Download Our App
              </h3>

              <p className="text-center mb-8" style={{ color: '#CBD5E0' }}>
                Get instant access to your claim and legal support directly from your mobile device
              </p>

              {/* App Store Buttons */}
              <div className="space-y-3">
                {/* Google Play Store */}
                <motion.a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-4 p-4 rounded-xl border transition-all duration-300"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgba(0, 124, 226, 0.3)'
                  }}
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(0, 124, 226, 0.1)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Google Play Icon */}
                  <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none">
                    <path d="M7.5 8.5L26 27L7.5 45.5C6.5 44.7 6 43.5 6 42V11C6 9.5 6.5 8.3 7.5 8.5Z" fill="#32BBFF"/>
                    <path d="M33 20L9.5 6.5C10.5 6 11.5 6 12.5 6.5L35 18L33 20Z" fill="#32BBFF"/>
                    <path d="M35 36L12.5 47.5C11.5 48 10.5 48 9.5 47.5L33 34L35 36Z" fill="#32BBFF"/>
                    <path d="M33 20L35 18L40 21C41.5 21.8 41.5 23.2 40 24L35 27L33 25L26 27L33 20Z" fill="#32BBFF" fillOpacity="0.8"/>
                  </svg>
                  <div className="text-left flex-1">
                    <p className="text-xs" style={{ color: '#CBD5E0' }}>GET IT ON</p>
                    <p className="text-white">Google Play</p>
                  </div>
                </motion.a>

                {/* Apple App Store */}
                <motion.a
                  href="https://www.apple.com/app-store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-4 p-4 rounded-xl border transition-all duration-300"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgba(0, 124, 226, 0.3)'
                  }}
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(0, 124, 226, 0.1)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Apple Icon */}
                  <svg className="w-10 h-10" viewBox="0 0 48 48" fill="white">
                    <path d="M35.5 27.5C35.5 32 38.5 34 38.5 34C38.5 34 35 38 35.5 41C35.8 43 37.5 45.5 39.5 47.5C41 48.5 42.5 49 44 49C45 49 46 48.5 47 48C48 47.5 49 47.5 50 48C51 48.5 52 49 53 49C54.5 49 56 48.5 57.5 47.5C59.5 45.5 61.2 43 61.5 41C62 38 58.5 34 58.5 34C58.5 34 61.5 32 61.5 27.5C61.5 23.5 58.5 20.5 55 19.5C53.5 19 52 19 50.5 19.5C49 20 47.5 20 46 19.5C44.5 19 43 19 41.5 19.5C38 20.5 35.5 23.5 35.5 27.5Z"/>
                    <path d="M44 19C44 19 44.5 12.5 49 10C49 10 50.5 17.5 46 20C45.5 20.5 44.5 20 44 19Z"/>
                  </svg>
                  <div className="text-left flex-1">
                    <p className="text-xs" style={{ color: '#CBD5E0' }}>Download on the</p>
                    <p className="text-white">App Store</p>
                  </div>
                </motion.a>
              </div>

              {/* Footer Text */}
              <p className="text-center text-sm mt-6" style={{ color: '#CBD5E0' }}>
                Available for iOS 13+ and Android 8.0+
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}