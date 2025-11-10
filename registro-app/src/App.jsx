import { useState } from 'react';
import Registro from './components/Registro';
import './App.css';

function App() {
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('');

  const handleAlert = (message, type) => {
    setAlertMessage(message);
    setAlertType(type);
  };

  return (
    <div className="container mt-5">
      <Registro handleAlert={handleAlert} alertMessage={alertMessage} alertType={alertType} />
    </div>
  );
}

export default App;


