import { applyMiddleware, createStore } from 'redux';
import { composeWithDevTools } from '@redux-devtools/extension';
import { createLogger } from 'redux-logger';
import { promiseMiddleware, localStorageMiddleware } from './middleware';
import reducer from './reducer';

const getMiddleware = () => {
  const middleware = [promiseMiddleware, localStorageMiddleware];
  if (!import.meta.env.PROD) middleware.push(createLogger());
  return applyMiddleware(...middleware);
};

export const store = createStore(
  reducer, composeWithDevTools(getMiddleware()));
