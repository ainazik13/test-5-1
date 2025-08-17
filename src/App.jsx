import { useState } from 'react'
import './App.css'

function Quiz({ question, answers, correctIndex }) {
    const [isCorrect, setIsCorrect] = useState(false);

    const handleAnswer = (index) => {
        if (index === correctIndex) {
            setIsCorrect(true);
        }else{
            setIsCorrect(false);
        }
    };

    return (
        <div className="questions_item">
            <h2 className="question">{question}</h2>
            <div className="options">
                {answers.map((answer, index) => (
                    <button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        className="buttons"
                    >
                        {answer}
                    </button>
                ))}
            </div>
            {isCorrect && (
                <p className="correct_text">ПРАВИЛЬНО!</p>
            )}
        </div>
    );
}

export default function App() {
    return (
        <Quiz
            question="Столица Южной Кореи?"
            answers={["Токио", "Пекин", "Сеул", "Бангкок"]}
            correctIndex={2}
        />
    );
}