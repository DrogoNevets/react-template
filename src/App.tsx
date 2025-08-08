import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.scss';
import { Button } from './components';
import { useCounter } from './hooks';

const App: React.FC = () => {
  const { count, increment, decrement, reset, canIncrement, canDecrement } =
    useCounter({
      initialValue: 0,
      min: 0,
      max: 10,
    });

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>React Template</h1>
      <div className="card">
        <div
          style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}
        >
          <Button onClick={decrement} disabled={!canDecrement}>
            -
          </Button>
          <span
            style={{
              fontSize: '1.2em',
              fontWeight: 'bold',
              minWidth: '60px',
              textAlign: 'center',
            }}
          >
            {count}
          </span>
          <Button onClick={increment} disabled={!canIncrement}>
            +
          </Button>
        </div>
        <Button onClick={reset}>Reset Counter</Button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
        <p>
          Counter range: 0-10 | Current: {count} | Can increment:{' '}
          {canIncrement ? 'Yes' : 'No'} | Can decrement:{' '}
          {canDecrement ? 'Yes' : 'No'}
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
};

export default App;
