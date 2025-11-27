import React, { useState } from 'react';
import './App.css';

const App = () => {
  const quotes = [
    {
      text: "Единственный способ делать великие дела — это любить то, что ты делаешь.",
      author: "Стив Джобс"
    },
    {
      text: "Если у тебя сегодня нет настроения, чтобы работать, то работай без настроения.",
      author: "Джейсон Стэтхем"
    },
    {
      text: "Чего только у меня нет! Квартиры нет, машины нет, денег нет.",
      author: "Джейсон Стэтхем"
    },
    {
      text: "Жизнь — это то, что происходит с тобой, пока ты строишь другие планы.",
      author: "Джон Леннон"
    },
    {
      text: "Успех — это способность идти от неудачи к неудаче, не теряя энтузиазма.",
      author: "Уинстон Черчилль"
    },
    {
      text: "Будь тем изменением, которое ты хочешь видеть в мире.",
      author: "Махатма Ганди"
    },
    {
      text: "Единственная настоящая роскошь — это роскошь человеческого общения.",
      author: "Антуан де Сент-Экзюпери"
    }
  ];

  const [currentQuote, setCurrentQuote] = useState(quotes[0]);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    let newQuote;
    
    do {
      newQuote = quotes[Math.floor(Math.random() * quotes.length)];
    } while (newQuote.text === currentQuote.text && quotes.length > 1);
    
    setCurrentQuote(newQuote);
  };

  return (
    <div className="app">
      <div className="quote-container">
        <h1>Случайные цитаты</h1>
        
        <div className="quote-box">
          <blockquote className="quote-text">
            "{currentQuote.text}"
          </blockquote>
          <cite className="quote-author">
            — {currentQuote.author}
          </cite>
        </div>

        <button 
          className="new-quote-btn" 
          onClick={getRandomQuote}
        >
          Новая цитата
        </button>
      </div>
    </div>
  );
};

export default App;