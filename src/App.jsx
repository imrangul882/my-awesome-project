import { useState, useReducer } from 'react'; 
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';

const initialState = { 
  count: 0,
  num1: 0,
  num2: 0,
  operation:'',
  calcResult: 0
};
const reducer = (state, action) => {
  switch(action.type) {
    case "INC":
      return { count: state.count + 1 };
    case "DEC":
      return { count: state.count - 1 };
    case "RESET": return initialState;


    case "SET_NUM1":
      return { ...state, num1: Number(action.payload) };
    case "SET_NUM2":
      return { ...state, num2: Number(action.payload) };
    
    case "SET_OPERATION":
      return { ...state, operation: action.payload };
      
    case "CALCULATE":
      let result = 0;
      switch (state.operation) {
        case "+": result = state.num1 + state.num2; break;
        case "-": result = state.num1 - state.num2; break;
        case "*": result = state.num1 * state.num2; break;
        case "/": result = state.num2 !== 0 ? state.num1 / state.num2 : "Error (÷0)"; break;
        default: result = state.calcResult;
      }
      return { ...state, calcResult: result };
      default:
      return state;
  }
};

function App() {
  
  const [state, dispatch] = useReducer(reducer, initialState);

  
  return (
    <div className="app-wrapper">
      <div className="counter-card">
        
        
        <div className="card-header">
          <span className="badge">hook: useReducer</span>
          <h2>State Management</h2>
        </div>
        
        <div className="display-section">
          <h1 className="counter-value">{state.count}</h1>
          <p className="status-text">Current Counter Value</p>
        </div>
        
        <div className="action-buttons">
          <button className="btn btn-inc" onClick={() => dispatch({ type: "INC" })}>Increment</button>
          <button className="btn btn-dec" onClick={() => dispatch({ type: "DEC" })}>Decrement</button>
          <button className="btn btn-reset" onClick={() => dispatch({ type: "RESET" })}>Reset All</button>
        </div>

        <hr className="section-divider" />

        
        <div className="calculator-section">
          <h3>Sleek Calculator</h3>
          <div className="input-group">
            <input 
              type="number" 
              placeholder="Num 1" 
              value={state.num1 || ''} 
              onChange={(e) => dispatch({ type: "SET_NUM1", payload: e.target.value })}
            />
            <span className="active-operation">{state.operation || '?'}</span>
            <input 
              type="number" 
              placeholder="Num 2" 
              value={state.num2 || ''} 
              onChange={(e) => dispatch({ type: "SET_NUM2", payload: e.target.value })}
            />
          </div>

              <div className="calc-buttons">
            <button className={`btn-calc ${state.operation === '+' ? 'active' : ''}`} onClick={() => dispatch({ type: "SET_OPERATION", payload: "+" })}>+</button>
            <button className={`btn-calc ${state.operation === '-' ? 'active' : ''}`} onClick={() => dispatch({ type: "SET_OPERATION", payload: "-" })}>-</button>
            <button className={`btn-calc ${state.operation === '*' ? 'active' : ''}`} onClick={() => dispatch({ type: "SET_OPERATION", payload: "*" })}>&times;</button>
            <button className={`btn-calc ${state.operation === '/' ? 'active' : ''}`} onClick={() => dispatch({ type: "SET_OPERATION", payload: "/" })}>&divide;</button>
          </div>
          <button className="btn-equal" onClick={() => dispatch({ type: "CALCULATE" })}>=</button>
          <div className="calc-output-box">
            <p className="calc-output-label">Calculator Output</p>
            <h2 className="calc-output-value">{state.calcResult}</h2>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;