import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store';

import App from './components/App';

createRoot(document.getElementById('root')).render((
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>
));
