"use client"

import { answers, questions } from "@/constants/question_answers";
import Image from "next/image";
import { useState } from "react";
import minus from "../../public/icons/minus.svg";
import plus from "../../public/icons/plus.svg";

interface QuestionAnswerProps {
  questionNumber: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const QuestionAnswer: React.FC<QuestionAnswerProps> = ({ questionNumber, question, answer, isOpen, onToggle }) => {
  return (
    <div className="border-b border-gray-200 p-4 w-full max-w-[1104px] bg-green-00">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={onToggle}
      >
        <h2 className="text-[24px] md:text-[30px] font-semibold">
          <span className="font-bold mr-2">Q{questionNumber}.</span>{question}
        </h2>
        <Image
          src={isOpen ? minus : plus}
          alt={isOpen ? "Collapse" : "Expand"}
          width={26}
          height={25}
        />
      </div>
      <div
        className={`mt-2 overflow-hidden transition-all duration-600 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <p className="text-black text-[17px] md:text-[22px]">{answer}</p>
      </div>
    </div>
  );
};

export default function Home() {
  const [openQuestions, setOpenQuestions] = useState<number[]>([]);

  const toggleQuestion = (index: number) => {
    setOpenQuestions((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="flex flex-col items-center px-4 sm:px-10 py-8 sm:py-15 w-full min-h-screen max-w-full bg-red-00 overflow-y-auto">
      <h1 className="text-[#8800C8] font-bold text-center text-2xl sm:text-3xl md:text-4xl mb-8 sticky top-0 bg-red-00 py-4">Frequently asked questions</h1>
      <div className="w-full max-w-[1104px] pb-8">
        {Object.entries(questions).map(([key, question], index) => (
          <QuestionAnswer
            key={key}
            questionNumber={index + 1}
            question={question}
            answer={answers[`answer${index + 1}` as keyof typeof answers]}
            isOpen={openQuestions.includes(index)}
            onToggle={() => toggleQuestion(index)}
          />
        ))}
      </div>
    </div>
  );
}
