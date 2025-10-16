import PaymentForm from './components/PaymentForm';
import './App.css';

function App() {
  return (
      <div className="App" style={{ position: 'fixed', inset: 0, overflow: 'auto', display: 'flex',justifyContent: 'center' }}>
          <div style={{ maxWidth: 500, width: '100%' }}>
              <PaymentForm />
          </div>
      </div>
  );
}

export default App;
