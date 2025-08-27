// src/CubeInput.js

import React from 'react';

// This is the color palette the user will select colors from.
const ColorPalette = ({ selectedColor, setSelectedColor }) => {
  const colors = { W: '#FFFFFF', O: '#FF5800', G: '#009B48', R: '#B71234', B: '#0046AD', Y: '#FFD500' };
  
  return (
    <div style={{ margin: '10px 0', display: 'flex', justifyContent: 'center', gap: '5px' }}>
      {Object.entries(colors).map(([code, hex]) => (
        <button
          key={code}
          onClick={() => setSelectedColor(code)}
          style={{
            backgroundColor: hex,
            width: '40px',
            height: '40px',
            border: selectedColor === code ? '3px solid black' : '3px solid transparent',
            cursor: 'pointer',
          }}
        />
      ))}
    </div>
  );
};

// This component represents one face of the cube (a 3x3 grid).
const FaceInput = ({ faceName, faceState, onStickerClick }) => {
  const colors = { W: '#FFFFFF', O: '#FF5800', G: '#009B48', R: '#B71234', B: '#0046AD', Y: '#FFD500' };

  return (
    <div style={{ margin: '5px' }}>
      <p style={{ margin: 0, padding: 0, textAlign: 'center', fontWeight: 'bold' }}>{faceName}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 30px)', gap: '3px' }}>
        {faceState.map((colorCode, index) => (
          <div
            key={index}
            onClick={() => onStickerClick(faceName, index)}
            style={{
              backgroundColor: colors[colorCode],
              width: '30px',
              height: '30px',
              border: '1px solid #555',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </div>
  );
};

// This is the main component that brings everything together.
export default function CubeInput({
  inputState,
  selectedColor,
  setSelectedColor,
  onStickerClick,
  onConfirm,
  onCancel,
}) {
  const faces = [
    { name: 'U', gridArea: '1 / 2 / 2 / 3' },
    { name: 'L', gridArea: '2 / 1 / 3 / 2' },
    { name: 'F', gridArea: '2 / 2 / 3 / 3' },
    { name: 'R', gridArea: '2 / 3 / 3 / 4' },
    { name: 'B', gridArea: '2 / 4 / 3 / 5' },
    { name: 'D', gridArea: '3 / 2 / 4 / 3' },
  ];

  const containerStyle = {
    padding: '20px',
    backgroundColor: 'rgba(40, 44, 52, 0.95)',
    border: '2px solid #61DAFB',
    borderRadius: '10px',
    marginBottom: '20px',
  };

  const unfoldedCubeStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, auto)',
    gridTemplateRows: 'repeat(3, auto)',
    justifyContent: 'center',
    gap: '5px',
    marginBottom: '15px'
  };

  return (
    <div style={containerStyle}>
      <h3 style={{marginTop: 0}}>Paint the Cube</h3>
      <ColorPalette selectedColor={selectedColor} setSelectedColor={setSelectedColor} />
      <div style={unfoldedCubeStyle}>
        {faces.map(face => (
          <div key={face.name} style={{ gridArea: face.gridArea }}>
            <FaceInput 
              faceName={face.name} 
              faceState={inputState[face.name]} 
              onStickerClick={onStickerClick} 
            />
          </div>
        ))}
      </div>
      <div>
        <button onClick={onConfirm} style={{ padding: '10px 20px', marginRight: '10px', backgroundColor: '#90EE90', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Set Cube State</button>
        <button onClick={onCancel} style={{ padding: '10px 20px', backgroundColor: '#FF6347', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Cancel</button>
      </div>
    </div>
  );
}