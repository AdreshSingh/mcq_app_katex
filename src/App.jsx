// src/App.jsx
import React, { useState } from "react";
import { renderWithKaTeX } from "./utils/renderWithKaTeX";
import "katex/dist/katex.min.css";

export default function App() {
  const [jsonInput, setJsonInput] = useState("");
  const [mcqList, setMcqList] = useState([]);
  const [answers, setAnswers] = useState({});

  const handleParse = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setMcqList(parsed.res?.list || []);
      setAnswers({});
    } catch (e) {
      alert("Invalid JSON");
    }
  };

  const handleAnswer = (qId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [qId]: optionIndex }));
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-bold text-center">MCQ Paper Generator</h1>

      {/* Input Box */}
      
        <textarea
        rows={10}
        value={jsonInput}
        onChange={(e) => setJsonInput(e.target.value)}
        className="w-full p-2 border rounded font-mono text-sm min-h-screen"
        placeholder="Paste your MCQ JSON here"
      />
      <button
        onClick={handleParse}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Generate Paper
      </button>

      {/* MCQ List */}
      {mcqList.map((q, qIndex) => {
        const selected = answers[q._id];
        return (
          <div key={q._id} className="border p-4 rounded space-y-2 shadow">
            <div className="font-semibold">
              {renderWithKaTeX(`${qIndex + 1}. ${q.question}`)}
            </div>
            <div className="space-y-1">
              {q.options.map((opt, i) => {
                const isCorrect = opt.isAnswer;
                const isSelected = selected === i;

                let bg = "hover:bg-gray-100";
                if (selected !== undefined) {
                  if (isCorrect) bg = "bg-green-100 border-green-500";
                  else if (isSelected) bg = "bg-red-100 border-red-500";
                }
                //? previously using {bg}
                //? Now to show always correct & wrong:
                //? {opt.isAnswer?"bg-green-100 border-green-500":"bg-red-100 border-red-500"}
                //? New version, we only showing correct answer:
                //? 
                return (
                  <button
                    key={i}
                    className={`block w-full text-left p-2 border rounded ${opt.isAnswer?"bg-green-100 border-green-500":""}`}
                    onClick={() => handleAnswer(q._id, i)}
                  >
                    {renderWithKaTeX(opt.input)}
                  </button>
                );
              })}
            </div>
            {/* Old way to display data */}
            {/* {selected !== undefined && (
              <div className="mt-2 text-sm p-2 bg-blue-50 border-l-4 border-blue-400">
                {renderWithKaTeX(q.explanation)}
              </div>
            )} */}

            {true && (
              <div className="mt-2 text-sm p-2 bg-blue-50 border-l-4 border-blue-400">
                {renderWithKaTeX(q.explanation)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
