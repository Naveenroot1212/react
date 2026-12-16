import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import React from 'react';
import { store } from './store';

import { BrowserRouter, Route, Routes } from 'react-router-dom';

import App from './components/App';

createRoot(document.getElementById('root')).render((
  <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </Provider>
));
