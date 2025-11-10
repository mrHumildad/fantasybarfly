import React, { useState, useEffect, useMemo } from 'react';

const Typewriter = ({ player, setPlayer, stats, setStats, next }) => {
  const [step, setStep] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const story = useMemo(() => [
    "En el mundo fantástico no todo son héroes ni gestas gloriosas...",
    "Hay quienes sobreviven a base de tragos, trifulcas y deudas sin pagar.",
    "Y ahí entras tú...",
    "¿Cómo te llamas, alma en pena?"
  ], []);

  // random typing delay
  const randomDelay = () => Math.floor(35 + Math.random() * 80);

  useEffect(() => {
    if (!story[step]) {
      if (step >= story.length) {
        next();
      }
      return;
    }

    const text = story[step];
    let i = 0;
    let timeoutId;

    const typeNext = () => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
        timeoutId = setTimeout(typeNext, randomDelay());
      } else {
        setIsTyping(false);
        setDisplayedLines(prev => [...prev, text]);
      }
    };

    setIsTyping(true);
    setDisplayedText('');
    timeoutId = setTimeout(typeNext, randomDelay());

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [step, story, next]);

  const handleContinue = () => {
    if (step === 3 && inputValue.trim() !== '') {
      setPlayer({ ...player, name: inputValue });
      setDisplayedLines((prev) => [
        ...prev,
        `${inputValue}, ¿eh? Nombre digno de un perdedor legendario.`,
      ]);
      setInputValue('');
      setStep((s) => s + 1);
      return;
    }
    setStep((s) => s + 1);
  };

  return (
    <div className="typewriter-container">
      {displayedLines.map((line, index) => (
        <p key={index} className="narration-line">{line}</p>
      ))}

      {isTyping && <p className="narration-line">{displayedText}</p>}

      {!isTyping && step === 3 && (
        <div className="input-container">
          <input
            type="text"
            className="name-input"
            value={inputValue}
            placeholder="Tu nombre..."
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button onClick={handleContinue}>Confirmar</button>
        </div>
      )}

      {!isTyping && step < story.length - 1 && step !== 3 && (
        <button onClick={handleContinue}>Continuar...</button>
      )}

      <div className="stats-panel">
        <h3>Stats actuales</h3>
        {Object.entries(stats).map(([key, value]) => (
          <p key={key}>
            {key}: {value}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Typewriter;
