
import React, { useState } from 'react';
import { INITIAL_CATEGORIES } from './constants';
import { Category, Question, GameState } from './types';
import Header from './components/Header';
import JeopardyGrid from './components/JeopardyGrid';
import QuestionModal from './components/QuestionModal';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    categories: INITIAL_CATEGORIES,
    activeQuestion: null,
    isFinished: false,
  });

  const handleSelectQuestion = (categoryId: string, questionId: string) => {
    const category = gameState.categories.find(c => c.id === categoryId);
    const question = category?.questions.find(q => q.id === questionId);

    if (question && !question.isAnswered) {
      setGameState(prev => ({
        ...prev,
        activeQuestion: { categoryId, questionId }
      }));
    }
  };

  const handleAnswer = (correct: boolean, customWager?: number) => {
    if (!gameState.activeQuestion) return;

    const { categoryId, questionId } = gameState.activeQuestion;

    setGameState(prev => {
      const newCategories = prev.categories.map(cat => {
        if (cat.id === categoryId) {
          return {
            ...cat,
            questions: cat.questions.map(q => {
              if (q.id === questionId) {
                return { ...q, isAnswered: true };
              }
              return q;
            })
          };
        }
        return cat;
      });

      const activeQ = prev.categories
        .find(c => c.id === categoryId)
        ?.questions.find(q => q.id === questionId);
      
      const pointsToChange = customWager !== undefined ? customWager : (activeQ?.points || 0);
      const newScore = correct ? prev.score + pointsToChange : prev.score - pointsToChange;
      
      const allAnswered = newCategories.every(c => c.questions.every(q => q.isAnswered));

      return {
        ...prev,
        score: newScore,
        categories: newCategories,
        activeQuestion: null,
        isFinished: allAnswered
      };
    });
  };

  const resetGame = () => {
    setGameState({
      score: 0,
      categories: INITIAL_CATEGORIES.map(c => ({
        ...c,
        questions: c.questions.map(q => ({ ...q, isAnswered: false }))
      })),
      activeQuestion: null,
      isFinished: false,
    });
  };

  const currentQuestionData = gameState.activeQuestion ? 
    gameState.categories.find(c => c.id === gameState.activeQuestion?.categoryId)?.questions.find(q => q.id === gameState.activeQuestion?.questionId) 
    : null;

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-8">
      <Header score={gameState.score} onReset={resetGame} />
      
      <main className="flex-grow mt-8">
        <JeopardyGrid 
          categories={gameState.categories} 
          onSelectQuestion={handleSelectQuestion} 
        />
      </main>

      {gameState.isFinished && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
            <h2 className="text-3xl font-bold text-green-700 mb-4">Mäng läbi!</h2>
            <p className="text-xl mb-6">Sinu lõppskoor: <span className="font-bold text-green-600">{gameState.score} punkti</span></p>
            <button 
              onClick={resetGame}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105"
            >
              Mängi uuesti
            </button>
          </div>
        </div>
      )}

      {currentQuestionData && (
        <QuestionModal 
          question={currentQuestionData}
          onAnswer={handleAnswer}
          onClose={() => setGameState(prev => ({ ...prev, activeQuestion: null }))}
          currentScore={gameState.score}
        />
      )}
      
      <footer className="mt-8 text-center text-gray-500 text-sm">
        <p>© 2024 Kuldvillak: Säästev Areng. Põhineb ÜRO säästva arengu eesmärkidel.</p>
      </footer>
    </div>
  );
};

export default App;
