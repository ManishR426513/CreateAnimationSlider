import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Download, Smartphone, ArrowRight, Scale, Gavel, FileCheck, TrendingUp } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  answers: string[];
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What type of legal assistance do you need?",
    answers: [
      "Personal Injury",
      "Business Law",
      "Family Law",
      "Criminal Defense"
    ]
  },
  {
    id: 2,
    question: "How urgent is your legal matter?",
    answers: [
      "Immediate (within 24 hours)",
      "This week",
      "Within a month",
      "Just exploring options"
    ]
  },
  {
    id: 3,
    question: "Have you worked with a lawyer before?",
    answers: [
      "Yes, currently have a lawyer",
      "Yes, in the past",
      "No, first time",
      "Prefer not to say"
    ]
  },
  {
    id: 4,
    question: "What is your preferred method of consultation?",
    answers: [
      "In-person meeting",
      "Video call",
      "Phone call",
      "Email/Text"
    ]
  }
];

export function QuizSection() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [showDownload, setShowDownload] = useState(false);

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setCurrentAnswer(answerIndex);
  };

  const handleNext = () => {
    if (currentAnswer === null) return;
    
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = currentAnswer;
    setSelectedAnswers(newAnswers);
    setCurrentAnswer(null);

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResults(true);
      }
    }, 200);
  };

  const calculateReward = () => {
    const minAmount = 500 + (selectedAnswers.length * 100);
    const maxAmount = 1500 + (selectedAnswers.length * 200);
    return { min: minAmount, max: maxAmount };
  };

  const handleClaim = () => {
    setShowDownload(true);
  };

  const progressPercentage = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const reward = calculateReward();

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: 'linear-gradient(135deg, #222B3A 0%, #223555 50%, #070A84 100%)' }}>
      {/* Decorative Background Circles */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large circles using brand colors */}
        <motion.div
          className="absolute -top-20 left-10 w-64 h-64 rounded-full"
          style={{ background: 'rgba(0, 124, 226, 0.15)' }}
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-32 -left-32 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(45, 144, 179, 0.2) 0%, rgba(45, 144, 179, 0.05) 100%)' }}
          animate={{
            y: [0, -20, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-48 h-48 rounded-full"
          style={{ background: 'rgba(0, 124, 226, 0.12)' }}
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Dark accent circles */}
        <motion.div
          className="absolute top-10 right-20 w-80 h-80 rounded-full"
          style={{ background: 'rgba(34, 53, 85, 0.4)' }}
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 -right-32 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(7, 10, 132, 0.3) 0%, rgba(7, 10, 132, 0.1) 100%)' }}
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 right-10 w-56 h-56 rounded-full"
          style={{ background: 'rgba(34, 43, 58, 0.35)' }}
          animate={{
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Medium teal accents */}
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-32 h-32 rounded-full"
          style={{ background: 'rgba(45, 144, 179, 0.2)' }}
          animate={{
            y: [0, 20, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute top-1/4 left-1/3 w-40 h-40 rounded-full"
          style={{ background: 'rgba(0, 124, 226, 0.08)' }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Grid pattern overlay with brand color */}
        <div className="absolute inset-0" style={{ opacity: 0.03 }}>
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(203, 213, 224, 0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(203, 213, 224, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        {/* Radial gradient overlay for depth */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(7, 10, 132, 0.4) 100%)'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Big Bold Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-white mb-4 tracking-tight">
            Legal Assessment Quiz
          </h1>
          <p className="text-slate-300 text-xl max-w-3xl mx-auto">
            Discover your consultation credit through our comprehensive legal questionnaire
          </p>
        </motion.div>
        <AnimatePresence mode="wait">
          {!quizStarted ? (
            /* Initial Landing View */
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Main Glass Card Container */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[40px] shadow-2xl p-12 md:p-16 relative overflow-hidden"
              >
                {/* Glass shine effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-[40px] pointer-events-none" />
                <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[500px]">
                  {/* Left Content */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-8 relative z-10"
                  >
                    <div>
                      <p className="text-blue-300 tracking-wider mb-2">UNLOCK YOUR</p>
                      <h1 className="text-white mb-6 leading-tight">
                        LEGAL CREDITS{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                          NOW
                        </span>
                      </h1>
                      
                      <p className="text-slate-300 text-lg leading-relaxed max-w-lg">
                        The ultimate assessment platform for legal professionals. Our comprehensive 
                        questionnaire makes evaluating your case straightforward and efficient.
                      </p>
                    </div>

                    {/* Start Button */}
                    <motion.button
                      onClick={handleStartQuiz}
                      className="backdrop-blur-xl bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 px-10 py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>Let's do it!</span>
                    </motion.button>
                  </motion.div>

                  {/* Right Illustration Section */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="relative lg:block hidden h-[500px]"
                  >
                    {/* Background Blob Shapes - Professional Dark Blue */}
                    <motion.div
                      className="absolute top-20 left-1/2 -translate-x-1/2 w-[350px] h-[250px] bg-gradient-to-br from-blue-600/40 to-blue-500/30 opacity-70 backdrop-blur-sm"
                      style={{
                        borderRadius: '63% 37% 54% 46% / 55% 48% 52% 45%',
                      }}
                      animate={{
                        borderRadius: [
                          '63% 37% 54% 46% / 55% 48% 52% 45%',
                          '50% 50% 45% 55% / 60% 45% 55% 40%',
                          '63% 37% 54% 46% / 55% 48% 52% 45%',
                        ],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    <motion.div
                      className="absolute top-32 right-8 w-[280px] h-[220px] bg-gradient-to-br from-slate-700/50 to-slate-600/40 opacity-80 backdrop-blur-sm"
                      style={{
                        borderRadius: '30% 70% 70% 30% / 60% 40% 60% 40%',
                      }}
                      animate={{
                        borderRadius: [
                          '30% 70% 70% 30% / 60% 40% 60% 40%',
                          '70% 30% 30% 70% / 40% 60% 40% 60%',
                          '30% 70% 70% 30% / 60% 40% 60% 40%',
                        ],
                      }}
                      transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    <motion.div
                      className="absolute bottom-24 left-12 w-[200px] h-[180px] bg-gradient-to-br from-blue-500/30 to-indigo-600/30 opacity-60 backdrop-blur-sm"
                      style={{
                        borderRadius: '50% 50% 45% 55% / 60% 45% 55% 40%',
                      }}
                      animate={{
                        borderRadius: [
                          '50% 50% 45% 55% / 60% 45% 55% 40%',
                          '60% 40% 55% 45% / 50% 50% 50% 50%',
                          '50% 50% 45% 55% / 60% 45% 55% 40%',
                        ],
                      }}
                      transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Scale of Justice */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="absolute top-12 right-16 z-20"
                    >
                      <motion.div
                        className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 shadow-2xl"
                        animate={{
                          y: [0, -15, 0],
                          rotate: [0, -5, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Scale className="w-16 h-16 text-blue-300" />
                      </motion.div>
                    </motion.div>

                    {/* Smartphone with Chart - Glass Effect */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 }}
                      className="absolute bottom-16 right-12 z-20"
                    >
                      <motion.div
                        className="relative w-48 h-80 backdrop-blur-2xl bg-gradient-to-br from-slate-700/60 to-slate-800/60 border border-white/20 rounded-[40px] p-4 shadow-2xl"
                        animate={{
                          y: [0, -10, 0],
                          rotate: [0, 3, 0],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {/* Phone Screen - Glass */}
                        <div className="w-full h-full backdrop-blur-xl bg-white/10 border border-white/10 rounded-[32px] p-4 flex flex-col items-center justify-center">
                          {/* Chart Bars */}
                          <div className="flex items-end gap-2 mb-4">
                            <motion.div
                              className="w-12 h-24 bg-blue-400/80 rounded-t-lg backdrop-blur-sm"
                              animate={{
                                scaleY: [1, 1.2, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            />
                            <motion.div
                              className="w-12 h-32 bg-slate-400/80 rounded-t-lg backdrop-blur-sm"
                              animate={{
                                scaleY: [1, 1.15, 1],
                              }}
                              transition={{
                                duration: 2.3,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.2,
                              }}
                            />
                            <motion.div
                              className="w-12 h-28 bg-blue-300/80 rounded-t-lg backdrop-blur-sm"
                              animate={{
                                scaleY: [1, 1.25, 1],
                              }}
                              transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 0.4,
                              }}
                            />
                          </div>
                          {/* Icon on phone */}
                          <TrendingUp className="w-8 h-8 text-green-400" />
                        </div>
                        
                        {/* Dollar sign icon - Glass */}
                        <motion.div
                          className="absolute -top-4 -left-4 w-12 h-12 backdrop-blur-xl bg-blue-400/30 border border-white/20 rounded-full flex items-center justify-center shadow-lg"
                          animate={{
                            rotate: [0, 360],
                          }}
                          transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          <span className="text-white text-xl">$</span>
                        </motion.div>
                      </motion.div>
                    </motion.div>

                    {/* Floating Gavel Icon - Glass */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="absolute top-32 left-8 z-20"
                    >
                      <motion.div
                        className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 shadow-2xl"
                        animate={{
                          y: [0, 15, 0],
                          rotate: [0, 10, 0],
                        }}
                        transition={{
                          duration: 3.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Gavel className="w-12 h-12 text-slate-300" />
                      </motion.div>
                    </motion.div>

                    {/* Floating Document Icon - Glass */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.9 }}
                      className="absolute bottom-32 left-4 z-20"
                    >
                      <motion.div
                        className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 shadow-2xl"
                        animate={{
                          y: [0, -12, 0],
                          rotate: [0, -8, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <FileCheck className="w-10 h-10 text-blue-300" />
                      </motion.div>
                    </motion.div>

                    {/* Decorative Geometric Shapes - Professional */}
                    <motion.div
                      className="absolute top-24 left-1/3 w-8 h-8 border-4 border-blue-400/50 rounded backdrop-blur-sm"
                      animate={{
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />

                    <motion.div
                      className="absolute top-40 right-24 w-6 h-6 bg-blue-400/40 backdrop-blur-sm rounded-full"
                      animate={{
                        scale: [1, 1.3, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    <motion.div
                      className="absolute bottom-40 right-4 w-5 h-5 bg-slate-400/40 backdrop-blur-sm rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Plus signs */}
                    <motion.div
                      className="absolute top-16 right-32 text-blue-300/60 text-3xl"
                      animate={{
                        rotate: [0, 90, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      +
                    </motion.div>

                    <motion.div
                      className="absolute bottom-24 left-24 text-slate-300/60 text-4xl"
                      animate={{
                        rotate: [0, -90, 0],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      +
                    </motion.div>

                    {/* Circles */}
                    <motion.div
                      className="absolute top-8 left-16 w-4 h-4 border-3 border-blue-300/50 rounded-full backdrop-blur-sm"
                      animate={{
                        scale: [1, 1.4, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    <motion.div
                      className="absolute bottom-8 right-20 w-5 h-5 border-3 border-slate-300/50 rounded-full backdrop-blur-sm"
                      animate={{
                        scale: [1, 1.5, 1],
                      }}
                      transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ) : !showResults ? (
            /* Quiz Questions View */
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl mx-auto"
            >
              <div className="relative">
                {/* Quiz Card - Glass Effect */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[40px] shadow-2xl p-8 md:p-12"
                >
                  {/* Glass shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-[40px] pointer-events-none" />
                  {/* Header */}
                  <div className="mb-8 relative z-10">
                    <motion.h2 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-white mb-4"
                    >
                      Claim Your Legal Consultation Credit
                    </motion.h2>
                    <p className="text-slate-300">
                      Answer a few quick questions to unlock your personalized consultation credit
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-8 relative z-10">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-300">Question {currentQuestion + 1} of {quizQuestions.length}</span>
                      <span className="text-blue-400">{Math.round(progressPercentage)}%</span>
                    </div>
                    <div className="h-3 backdrop-blur-sm bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercentage}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Question */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentQuestion}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-white mb-6 relative z-10">
                        {quizQuestions[currentQuestion].question}
                      </h3>

                      {/* Answers */}
                      <div className="grid gap-4 mb-8 relative z-10">
                        {quizQuestions[currentQuestion].answers.map((answer, index) => (
                          <motion.button
                            key={index}
                            onClick={() => handleAnswerSelect(index)}
                            className={`relative p-5 text-left rounded-xl border-2 transition-all duration-200 group backdrop-blur-sm ${
                              currentAnswer === index
                                ? 'border-blue-400 bg-blue-500/20'
                                : 'border-white/20 hover:border-blue-300/50 hover:bg-white/5'
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="flex items-center justify-between">
                              <span className={`transition-colors ${
                                currentAnswer === index
                                  ? 'text-white'
                                  : 'text-slate-300 group-hover:text-white'
                              }`}>
                                {answer}
                              </span>
                              <div className={`w-6 h-6 rounded-full border-2 transition-all ${
                                currentAnswer === index
                                  ? 'border-blue-400 bg-blue-400'
                                  : 'border-slate-400 group-hover:border-blue-400'
                              }`}>
                                {currentAnswer === index && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-full h-full rounded-full bg-white scale-50"
                                  />
                                )}
                              </div>
                            </div>
                          </motion.button>
                        ))}
                      </div>

                      {/* Next Button */}
                      <div className="flex justify-end relative z-10">
                        <motion.button
                          onClick={handleNext}
                          disabled={currentAnswer === null}
                          className={`px-8 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                            currentAnswer === null
                              ? 'backdrop-blur-sm bg-white/10 text-slate-400 cursor-not-allowed border border-white/10'
                              : 'backdrop-blur-xl bg-blue-600/80 hover:bg-blue-500 text-white shadow-lg hover:shadow-xl border border-blue-400/30'
                          }`}
                          whileHover={currentAnswer !== null ? { scale: 1.05 } : {}}
                          whileTap={currentAnswer !== null ? { scale: 0.95 } : {}}
                        >
                          <span>{currentQuestion === quizQuestions.length - 1 ? 'Finish' : 'Next'}</span>
                          <ArrowRight className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            /* Results View */
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-4xl mx-auto"
            >
              <div className="relative">
                {/* Results Card - Glass Effect */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative backdrop-blur-2xl bg-white/10 border border-white/20 rounded-[40px] shadow-2xl p-8 md:p-12 text-center"
                >
                  {/* Glass shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-[40px] pointer-events-none" />
                  {!showDownload ? (
                    <>
                      {/* Success Icon */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="inline-flex items-center justify-center w-24 h-24 backdrop-blur-xl bg-green-500/20 border border-green-400/30 rounded-full mb-6"
                      >
                        <CheckCircle2 className="w-12 h-12 text-green-400" />
                      </motion.div>

                      <h2 className="text-white mb-4 relative z-10">
                        Congratulations!
                      </h2>
                      <p className="text-slate-300 mb-8 max-w-xl mx-auto relative z-10">
                        Based on your responses, you've unlocked a consultation credit worth:
                      </p>

                      {/* Reward Amount */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="inline-block backdrop-blur-xl bg-blue-500/20 border-2 border-blue-400/30 rounded-2xl p-8 mb-8 relative z-10"
                      >
                        <p className="text-slate-300 mb-2">Your Consultation Credit</p>
                        <p className="text-white">
                          <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            ${reward.min.toLocaleString()} - ${reward.max.toLocaleString()}
                          </span>
                        </p>
                      </motion.div>

                      {/* Claim Button */}
                      <motion.button
                        onClick={handleClaim}
                        className="backdrop-blur-xl bg-blue-600/80 hover:bg-blue-500 border border-blue-400/30 text-white px-12 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-3 relative z-10"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>Claim Your Credit</span>
                        <Download className="w-5 h-5" />
                      </motion.button>

                      <p className="text-slate-400 mt-6 relative z-10">
                        Download our app to claim and use your credit
                      </p>
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="relative z-10"
                    >
                      <Smartphone className="w-16 h-16 text-blue-400 mx-auto mb-6" />
                      <h2 className="text-white mb-4">
                        Download Our App
                      </h2>
                      <p className="text-slate-300 mb-8 max-w-xl mx-auto">
                        Get instant access to top-rated lawyers and claim your consultation credit
                      </p>

                      {/* App Store Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <motion.a
                          href="https://play.google.com/store"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-xl hover:bg-slate-800 transition-colors w-full sm:w-auto justify-center"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                          </svg>
                          <div className="text-left">
                            <div className="text-xs">GET IT ON</div>
                            <div>Google Play</div>
                          </div>
                        </motion.a>

                        <motion.a
                          href="https://www.apple.com/app-store/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-xl hover:bg-slate-800 transition-colors w-full sm:w-auto justify-center"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                          </svg>
                          <div className="text-left">
                            <div className="text-xs">Download on the</div>
                            <div>App Store</div>
                          </div>
                        </motion.a>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}