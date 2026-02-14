import { createRoot } from 'react-dom/client';
import 'react-toastify/dist/ReactToastify.css';
import App from './App';
import { ToastContainer } from 'react-toastify';
import './App.css';

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <>
      <ToastContainer />
      <App />
    </>
  );
}
