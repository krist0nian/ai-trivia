import { useState } from 'react';
import { postJSON } from '../api.js';

// Shows one question, its four options, and the result once an option is picked.
export default function QuestionCard({ data, picked, onPick, bestScore = 0 }) {
  const { question, options, answer, funFact } = data;
  const [hint, setHint] = useState(null);
  const [hintLoading, setHintLoading] = useState(false);
  const [hintError, setHintError] = useState(null);

  async function getHint() {
    setHintLoading(true);
    setHintError(null);
    try {
      const result = await postJSON('/api/hint', { question, options });
      setHint(result.hint);
    } catch (error) {
      setHintError(error.message);
    } finally {
      setHintLoading(false);
    }
  }

  return (
    <div className="card">
      <h2 className="question">{question}</h2>

      {!picked && !hint && (
        <button className="hint-button" disabled={hintLoading} onClick={getHint}>
          {hintLoading ? 'Thinking…' : 'Get Hint'}
        </button>
      )}
      {hint && <p className="hint"><strong>Hint:</strong> {hint}</p>}
      {hintError && <p className="error">{hintError}</p>}

      <div className="options">
        {options.map((option) => {
          let className = 'option';
          if (picked) {
            if (option === answer) className += ' correct';
            else if (option === picked) className += ' wrong';
          }

          return (
            <button
              key={option}
              className={className}
              disabled={Boolean(picked)}
              onClick={() => onPick(option)}
            >
              {option}
            </button>
          );
        })}
      </div>

      {picked && (
        <>
          <p className="result">
            {picked === answer ? 'Correct!' : `Nope — the answer was ${answer}.`}
          </p>
          {funFact && (
            <div className="fun-fact">
              <strong>Did you know?</strong>
              <div>{funFact}</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
