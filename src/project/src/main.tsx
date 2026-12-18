import { Provider } from 'react-redux';
import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import { loadEnvironment } from './environment';

import './index.css';

const start = async () => {
    await loadEnvironment();
    const [{ App }, { default: store }] = await Promise.all([import('./App'), import('./store')]);

    ReactDOM.createRoot(document.getElementById('root')!).render(
        <StrictMode>
            <Provider store={store}>
                <App />
            </Provider>
        </StrictMode>,
    );
};

start().catch((error: unknown) => {
    console.error(error);
    const root = document.getElementById('root');
    if (root) root.textContent = 'No se pudo cargar la configuración del sistema.';
});
