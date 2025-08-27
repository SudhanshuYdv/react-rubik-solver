import React, { useState, useEffect, useCallback } from 'react';
import * as solver from './solverLogic';
import Cube from './Cube';
import CubeJS from 'cubejs';

import './App.css';

CubeJS.initSolver();

const colorMap = { W: 'U', R: 'R', G: 'F', Y: 'D', O: 'L', B: 'B' };

const ColorPalette = ({ selectedColor, setSelectedColor }) => {
  const colors = { W: '#FFFFFF', O: '#FF5800', G: '#009B48', R: '#B71234', B: '#0046AD', Y: '#FFD500' };
  return (
    <div style={{ margin: '10px 0', display: 'flex', justifyContent: 'center', gap: '5px' }}>
      {Object.entries(colors).map(([code, hex]) => (
        <button key={code} onClick={() => setSelectedColor(code)} style={{ backgroundColor: hex, width: '40px', height: '40px', border: selectedColor === code ? '3px solid white' : '3px solid transparent', cursor: 'pointer', borderRadius: '5px' }} />
      ))}
    </div>
  );
};

function App() {
  const [cubeState, setCubeState] = useState(solver.initialCubeState);
  const [isSolverReady, setIsSolverReady] = useState(false);
  const [selectedColor, setSelectedColor] = useState('W');
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentAnimation, setCurrentAnimation] = useState(null);
  const [solutionQueue, setSolutionQueue] = useState([]);
  const [animationSpeed, setAnimationSpeed] = useState(7);

  useEffect(() => {
    setTimeout(() => { CubeJS.initSolver(); setIsSolverReady(true); }, 100);
  }, []);

  const handleAnimationComplete = useCallback(() => {
    if (currentAnimation) {
      setCubeState(prevState => currentAnimation.moveFunction(prevState));
    }
    setIsAnimating(false);
    setCurrentAnimation(null);
  }, [currentAnimation]);

  const applyMove = useCallback((moveName, moveFunction) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentAnimation({ move: moveName, moveFunction: moveFunction });
  }, [isAnimating]);
  
  const processNextAction = useCallback(() => {
    if (solutionQueue.length > 0 && !isAnimating) {
      const nextMove = solutionQueue[0];
      const moveFunction = solver[`rotate${nextMove.replace("'", 'Prime')}`];
      if (moveFunction) {
        applyMove(nextMove, moveFunction);
        setSolutionQueue(prevQueue => prevQueue.slice(1));
      }
    }
  }, [solutionQueue, isAnimating, applyMove]);
  
  useEffect(() => {
    processNextAction();
  }, [processNextAction]);

  const convertStateToString = (state) => {
    const order = ['U', 'R', 'F', 'D', 'L', 'B'];
    let result = '';
    for (const face of order) {
      for (const color of state[face]) { result += colorMap[color]; }
    }
    return result;
  };

  const handleSolve = () => {
    if (isAnimating || !isSolverReady) return;
    
    const allColors = Object.values(cubeState).flat();
    const colorCounts = { W: 0, R: 0, G: 0, B: 0, O: 0, Y: 0 };
    for (const color of allColors) {
      if (colorCounts.hasOwnProperty(color)) { colorCounts[color]++; }
    }
    let errorMessage = '';
    const requiredColors = ['W', 'R', 'G', 'B', 'O', 'Y'];
    for (const color of requiredColors) {
      if (colorCounts[color] !== 9) {
        const colorName = {W: 'White', R: 'Red', G: 'Green', B: 'Blue', O: 'Orange', Y: 'Yellow'}[color];
        errorMessage += `Found ${colorCounts[color]} ${colorName} stickers, but there should be 9.\n`;
      }
    }
    if (errorMessage) {
      alert("Invalid Cube State:\n\n" + errorMessage + "Please correct the colors.");
      return;
    }

    const cubeString = convertStateToString(cubeState);
    try {
      const cube = CubeJS.fromString(cubeString);
      const solution = cube.solve();
      
      if (solution.length === 0) {
        alert("Cube is already solved!");
        return;
      }
      
      const moves = solution.split(' ').flatMap(move => {
        if (move.length === 0) return [];
        if (move.includes('2')) {
          const baseMove = move.replace('2', '');
          return [baseMove, baseMove];
        }
        return move;
      });
      
      setSolutionQueue(moves);

    } catch (e) {
      alert("This cube state is physically unsolvable!");
    }
  };
  
  const handleScramble = () => {
    if (isAnimating || !isSolverReady) return;
    let scrambledState = solver.initialCubeState;
    const moves = Object.keys(solver).filter(k => k.startsWith('rotate'));
    for (let i = 0; i < 25; i++) {
      const randomMoveKey = moves[Math.floor(Math.random() * moves.length)];
      scrambledState = solver[randomMoveKey](scrambledState);
    }
    setCubeState(scrambledState);
  };

  const handleStickerClick = (position, faceIndex) => {
    if (isAnimating) return;
    const [x, y, z] = position.map(p => Math.round(p / 1.05));
    let faceName, row, col;
    if (faceIndex === 2 && y === 1) { faceName = 'U'; row = 1 + z; col = 1 + x; }
    else if (faceIndex === 3 && y === -1) { faceName = 'D'; row = 1 - z; col = 1 + x; }
    else if (faceIndex === 1 && x === -1) { faceName = 'L'; row = 1 - y; col = 1 + z; }
    else if (faceIndex === 0 && x === 1) { faceName = 'R'; row = 1 - y; col = 1 - z; }
    else if (faceIndex === 4 && z === 1) { faceName = 'F'; row = 1 - y; col = 1 + x; }
    else if (faceIndex === 5 && z === -1) { faceName = 'B'; row = 1 - y; col = 1 - x; }
    else { return; }
    if (row === 1 && col === 1) return;
    const stickerIndex = row * 3 + col;
    const newState = { ...cubeState };
    newState[faceName] = [...cubeState[faceName]];
    newState[faceName][stickerIndex] = selectedColor;
    setCubeState(newState);
  };
  
  const buttonStyle = { padding: '10px', margin: '5px', fontSize: '1.1rem' };
  const speedButtonStyle = { ...buttonStyle, width: '90px', backgroundColor: '#444', color: 'white'};

  return (
    <div className="App">
      <header className="App-header">
        <h1>Rubik's Cube Solver</h1>
        <p style={{fontSize: '1rem', margin: '0 0 10px 0'}}>Select a color and click on the cube to paint</p>
        <ColorPalette selectedColor={selectedColor} setSelectedColor={setSelectedColor} />
        <Cube 
          cubeState={cubeState}
          currentAnimation={currentAnimation}
          // THE FIX IS HERE: Use the correct function name
          onAnimationComplete={handleAnimationComplete}
          onStickerClick={handleStickerClick}
          animationSpeed={animationSpeed}
        />
        <div style={{ marginTop: '20px' }}>
          <p style={{fontSize: '1rem', margin: '10px 0 5px 0'}}>Animation Speed</p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
             <button style={{...speedButtonStyle, border: animationSpeed === 3 ? '2px solid #61DAFB' : '2px solid #444' }} onClick={() => setAnimationSpeed(3)}>Slow</button>
             <button style={{...speedButtonStyle, border: animationSpeed === 7 ? '2px solid #61DAFB' : '2px solid #444' }} onClick={() => setAnimationSpeed(7)}>Normal</button>
             <button style={{...speedButtonStyle, border: animationSpeed === 12 ? '2px solid #61DAFB' : '2px solid #444' }} onClick={() => setAnimationSpeed(12)}>Fast</button>
          </div>
        </div>

        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{...buttonStyle, backgroundColor: '#90EE90', color: 'black', width: '130px'}} onClick={handleSolve} disabled={!isSolverReady || isAnimating}>Solve!</button>
          <button style={{...buttonStyle, backgroundColor: '#FFD700', color: 'black', width: '130px'}} onClick={handleScramble} disabled={!isSolverReady || isAnimating}>Scramble</button>
          <button style={{...buttonStyle, backgroundColor: '#61DAFB', color: 'black', width: '130px'}} onClick={() => setCubeState(solver.initialCubeState)} disabled={isAnimating}>Reset</button>
        </div>
        
        {!isSolverReady && <p style={{fontSize: '0.9rem', marginTop: '10px'}}>Initializing Solver...</p>}
      </header>
    </div>
  );
}

export default App;