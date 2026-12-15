import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import './index.css';
import { App } from './App.tsx';
import { Components } from './pages/Components.tsx';
import { GettingStarted } from './pages/GettingStarted.tsx';
import { Introduction } from './pages/Introduction.tsx';
import { NotFound } from './pages/NotFound.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route element={<App />}>
                    <Route index element={<Introduction />} />
                    <Route path="getting-started" element={<GettingStarted />} />
                    <Route path="components" element={<Components />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </StrictMode>,
);
