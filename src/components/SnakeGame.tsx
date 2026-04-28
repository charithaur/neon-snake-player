import { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  useEffect(() => {
    generateFood(snake);
  }, [generateFood]); // Run once on mount to set initial food, avoiding same position as snake

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && !isGameOver) {
        setIsPaused(p => !p);
        return;
      }

      const { x, y } = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y === 0) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y === 0) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x === 0) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x === 0) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGameOver]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newDirection = directionRef.current;
        setDirection(newDirection);

        const newHead = {
          x: (head.x + newDirection.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + newDirection.y + GRID_SIZE) % GRID_SIZE,
        };

        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const newScore = s + 10;
            if (newScore > highScore) {
              setHighScore(newScore);
            }
            return newScore;
          });
          generateFood(newSnake);
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 8);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [snake, food, isGameOver, isPaused, score, highScore, generateFood]);

  return (
    <div className="flex-1 bg-black/40 backdrop-blur-sm border border-white/10 rounded-3xl relative overflow-hidden flex flex-col items-center justify-center p-6 min-h-[500px] w-full">
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}
      ></div>

      <div className="absolute top-6 left-6 flex gap-4 z-10 w-full sm:w-auto px-6 sm:px-0">
        <div className="bg-black/60 px-4 py-2 rounded-lg border border-white/10">
          <div className="text-[10px] text-gray-500 uppercase font-mono">Score</div>
          <div className="text-2xl font-mono text-cyan-400 font-bold leading-none">{score}</div>
        </div>
        <div className="bg-black/60 px-4 py-2 rounded-lg border border-white/10">
          <div className="text-[10px] text-gray-500 uppercase font-mono">Best</div>
          <div className="text-2xl font-mono text-purple-400 font-bold leading-none">{highScore}</div>
        </div>
      </div>

      <div 
        className="relative w-full aspect-square max-w-[400px] border border-cyan-500/30 bg-black/50 shadow-[0_0_50px_rgba(34,211,238,0.1)] mt-16 sm:mt-8 z-10 flex-shrink-0"
      >
        {/* Render Grid Gridlines - Optional, omitting lines since they clutter frosted theme but keeping grid structure */}
        
        {/* Render Food */}
        <div
          className="absolute bg-rose-500 rounded-full animate-pulse shadow-[0_0_15px_#f43f5e]"
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            transform: 'scale(0.8)',
          }}
        />

        {/* Render Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute rounded-sm transition-all duration-75 ${
                isHead ? 'bg-cyan-500 shadow-[0_0_15px_#22d3ee]' : 'bg-cyan-400 shadow-[0_0_10px_#22d3ee]'
              }`}
              style={{
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`,
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                opacity: isHead ? 1 : 0.85,
                transform: isHead ? 'scale(0.95)' : 'scale(0.85)',
                zIndex: isHead ? 5 : 1
              }}
            />
          );
        })}

        {/* Game Over Overlay */}
        {isGameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm z-20 transition-opacity animate-in fade-in duration-300 border border-purple-500/30">
            <h2 className="text-purple-400 text-3xl font-black mb-2 tracking-widest text-center uppercase">System Failure</h2>
            <p className="text-cyan-400 font-mono text-xl mb-6">Score: {score}</p>
            <button
              onClick={resetGame}
              className="px-6 py-2 bg-transparent border border-cyan-400 text-cyan-400 font-bold rounded-lg tracking-widest hover:bg-cyan-400 hover:text-black transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:shadow-[0_0_25px_rgba(34,211,238,0.6)] transform hover:scale-105 active:scale-95 text-sm uppercase"
            >
              Reboot sequence
            </button>
          </div>
        )}

        {/* Pause Overlay */}
        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-sm z-20 transition-opacity animate-in fade-in duration-200">
            <div className="text-cyan-400 text-3xl font-black tracking-widest animate-pulse uppercase">
              Suspended
            </div>
          </div>
        )}
        
        {/* Start Overlay */}
        {score === 0 && !isGameOver && !isPaused && snake.length === INITIAL_SNAKE.length && directionRef.current === INITIAL_DIRECTION && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
             <div className="text-white/30 text-xs font-mono tracking-widest animate-pulse">Awaiting input...</div>
          </div>
        )}
      </div>
      
      <div className="mt-8 flex gap-4 z-10 hidden sm:flex">
         <span className="text-gray-500 text-[10px] uppercase tracking-widest font-mono">[WASD] Movement</span>
         <span className="text-gray-500 text-[10px] uppercase tracking-widest font-mono">[SPACE] Pause</span>
      </div>
    </div>
  );
}
