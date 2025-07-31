"use client"

import { answers, questions } from "@/constants/question_answers";
import Image from "next/image";
import { useState } from "react";
import { CiDark, CiLight } from "react-icons/ci";
import minus from "../../public/icons/minus.svg";
import plus from "../../public/icons/plus.svg";


interface QuestionAnswerProps {
  questionNumber: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  isDarkMode: boolean;
}

const QuestionAnswer: React.FC<QuestionAnswerProps> = ({ questionNumber, question, answer, isOpen, onToggle, isDarkMode }) => {
  return (
    <div className={`border-b ${isDarkMode ? 'border-white' : 'border-gray-200'} p-4 w-full max-w-[1104px] ${isDarkMode ? 'bg-gray-950' : 'bg-green-00'}`}>
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={onToggle}
      >
        <h2 className={`text-[24px] md:text-[30px] font-semibold ${isDarkMode ? 'text-white' : ''}`}>
          <span className="font-bold mr-2">Q{questionNumber}.</span>{question}
        </h2>
        <Image
          src={isOpen ? minus : plus}
          alt={isOpen ? "Collapse" : "Expand"}
          width={20}
          height={20}
          className={`w-5 h-5 md:w-6 md:h-6 ${isDarkMode ? 'filter invert' : ''}`}
        />
      </div>
      <div
        className={`mt-2 overflow-hidden transition-all duration-600 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <p className={`text-[17px] md:text-[22px] ${isDarkMode ? 'text-white' : 'text-black'}`}>{answer}</p>
      </div>
    </div>
  );
};

export default function Home() {
  const [openQuestions, setOpenQuestions] = useState<number[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleQuestion = (index: number) => {
    setOpenQuestions((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`flex flex-col items-center gap-12 px-4 sm:px-10 py-8 sm:py-15 w-full min-h-screen max-w-full overflow-y-auto ${isDarkMode ? 'bg-gray-950' : 'bg-red-00'}`}>
      <div className="flex items-center justify-center sticky top-0 py-4 w-full z-10">
        <h1 className={`font-bold text-center text-2xl sm:text-3xl md:text-4xl mr-4 ${isDarkMode ? 'text-[#2FC1FF]' : 'text-[#8800C8]'}`}>
          Frequently asked questions
        </h1>
        <button onClick={toggleDarkMode} className="text-2xl cursor-pointer">
          {isDarkMode ? <CiLight className="text-white" /> : <CiDark />}
        </button>
      </div>
      <div className="w-full max-w-[1104px] pb-8">
        {Object.entries(questions).map(([key, question], index) => (
          <QuestionAnswer
            key={key}
            questionNumber={index + 1}
            question={question}
            answer={answers[`answer${index + 1}` as keyof typeof answers]}
            isOpen={openQuestions.includes(index)}
            onToggle={() => toggleQuestion(index)}
            isDarkMode={isDarkMode}
          />
        ))}
      </div>
    </div>
  );
}
