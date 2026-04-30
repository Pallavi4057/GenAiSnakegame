/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Direction, Point } from '../types';
import { GRID_SIZE, INITIAL_SNAKE_SPEED, CANVAS_SIZE } from '../constants';
import { Trophy, RefreshCcw, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
  gameColor: string;
}

const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange, gameColor }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<{
    snake: Point[];
    food: Point;
    direction: Direction;
    isGameOver: boolean;
    isPaused: boolean;
    score: number;
  }>({
    snake: [{ x: 10, y: 10 }],
    food: { x: 5, y: 5 },
    direction: Direction.RIGHT,
    isGameOver: false,
    isPaused: true,
    score: 0,
  });

  const nextDirection = useRef<Direction>(Direction.RIGHT);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood: Point;
    do {
      newFood = {
        x: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
        y: Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE)),
      };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    const initialSnake = [{ x: 10, y: 10 }];
    setGameState({
      snake: initialSnake,
      food: generateFood(initialSnake),
      direction: Direction.RIGHT,
      isGameOver: false,
      isPaused: false,
      score: 0,
    });
    nextDirection.current = Direction.RIGHT;
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (gameState.direction !== Direction.DOWN) nextDirection.current = Direction.UP;
        break;
      case 'ArrowDown':
        if (gameState.direction !== Direction.UP) nextDirection.current = Direction.DOWN;
        break;
      case 'ArrowLeft':
        if (gameState.direction !== Direction.RIGHT) nextDirection.current = Direction.LEFT;
        break;
      case 'ArrowRight':
        if (gameState.direction !== Direction.LEFT) nextDirection.current = Direction.RIGHT;
        break;
      case ' ':
        setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
        break;
    }
  };

  useEffect(() => {
    onScoreChange(gameState.score);
  }, [gameState.score, onScoreChange]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.direction]);

  useEffect(() => {
    if (gameState.isPaused || gameState.isGameOver) return;

    const moveSnake = () => {
      setGameState(prev => {
        const newSnake = [...prev.snake];
        const head = { ...newSnake[0] };
        const currentDir = nextDirection.current;

        switch (currentDir) {
          case Direction.UP: head.y -= 1; break;
          case Direction.DOWN: head.y += 1; break;
          case Direction.LEFT: head.x -= 1; break;
          case Direction.RIGHT: head.x += 1; break;
        }

        // Collision detection
        if (
          head.x < 0 || head.x >= CANVAS_SIZE / GRID_SIZE ||
          head.y < 0 || head.y >= CANVAS_SIZE / GRID_SIZE ||
          newSnake.some(segment => segment.x === head.x && segment.y === head.y)
        ) {
          return { ...prev, isGameOver: true };
        }

        newSnake.unshift(head);

        // Check if food is eaten
        if (head.x === prev.food.x && head.y === prev.food.y) {
          const newScore = prev.score + 10;
          return {
            ...prev,
            snake: newSnake,
            food: generateFood(newSnake),
            score: newScore,
            direction: currentDir,
          };
        } else {
          newSnake.pop();
          return { ...prev, snake: newSnake, direction: currentDir };
        }
      });
    };

    const intervalId = setInterval(moveSnake, INITIAL_SNAKE_SPEED);
    return () => clearInterval(intervalId);
  }, [gameState.isPaused, gameState.isGameOver, generateFood, onScoreChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear board
    ctx.fillStyle = '#010101';
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= CANVAS_SIZE; i += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, CANVAS_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(CANVAS_SIZE, i);
      ctx.stroke();
    }

    // Draw Snake
    gameState.snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? gameColor : `${gameColor}cc`;
      ctx.shadowBlur = isHead ? 20 : 10;
      ctx.shadowColor = gameColor;

      // Body segments
      ctx.beginPath();
      ctx.roundRect(
        segment.x * GRID_SIZE + 2,
        segment.y * GRID_SIZE + 2,
        GRID_SIZE - 4,
        GRID_SIZE - 4,
        isHead ? 4 : 2
      );
      ctx.fill();
    });

    // Draw Food
    ctx.fillStyle = '#fff01f'; // Neon Yellow Gold
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#fff01f';
    ctx.beginPath();
    ctx.arc(
      gameState.food.x * GRID_SIZE + GRID_SIZE / 2,
      gameState.food.y * GRID_SIZE + GRID_SIZE / 2,
      GRID_SIZE / 2 - 4,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow for next frame
    ctx.shadowBlur = 0;
  }, [gameState, gameColor]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="mb-4 flex items-center justify-between w-full font-mono">
        <div className="flex flex-col">
          <span className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Data_Flux</span>
          <span className="text-xl font-black italic text-neon-cyan leading-none glitch-text" data-text={gameState.score.toString().padStart(4, '0')}>
            {gameState.score.toString().padStart(4, '0')}
          </span>
        </div>
        <button
          onClick={() => setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }))}
          className="p-2 border border-neon-cyan/20 hover:border-neon-magenta hover:text-neon-magenta font-black text-[10px] tracking-widest transition-colors"
        >
          {gameState.isPaused ? 'RESUME_OS' : 'HALT_OS'}
        </button>
      </div>

      <div className="relative p-1 border-2 border-neon-cyan/10 bg-black overflow-hidden shadow-[0_0_50px_rgba(0,255,255,0.1)]" id="snake-canvas-container">
        <div className="absolute inset-0 pointer-events-none z-20 border-[20px] border-black/10" style={{ boxShadow: 'inset 0 0 100px rgba(0,255,255,0.05)' }} />
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="bg-black block"
        />
        
        <AnimatePresence>
          {(gameState.isGameOver || gameState.isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
            >
              {gameState.isGameOver ? (
                <>
                  <h2 className="text-5xl font-black text-neon-magenta mb-8 tracking-tighter italic glitch-text" data-text="SYNC_FAILED">SYNC_FAILED</h2>
                  <button
                    onClick={resetGame}
                    className="px-10 py-4 bg-neon-magenta text-black font-black italic border-r-4 border-b-4 border-magenta-900 active:translate-y-1 transition-all"
                  >
                    REBOOT_CORE
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-5xl font-black text-neon-cyan mb-2 tracking-tighter italic opacity-50">INPUT_WAIT</h2>
                  <p className="text-[10px] text-white/30 mb-8 font-mono tracking-[0.3em] uppercase">Ready for transmission signal...</p>
                  <button
                    onClick={() => setGameState(prev => ({ ...prev, isPaused: false }))}
                    className="px-10 py-4 bg-neon-cyan text-black font-black italic border-r-4 border-b-4 border-cyan-900 active:translate-y-1 transition-all"
                  >
                    RESUME_SYNC
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-6 font-mono opacity-40">
        <div className="flex gap-4 text-[10px] font-bold tracking-[0.5em] uppercase text-neon-cyan">
          <span>Arrows: Nav</span>
          <span>Space: Halt</span>
        </div>
      </div>
    </div>
  );
};

export default SnakeGame;
