import { describe, expect, it } from 'vitest';
import auth from './auth';
import common from './common';
import editor from './editor';
import {
  APP_LOAD,
  ARTICLE_SUBMITTED,
  ASYNC_START,
  ADD_TAG,
  LOGIN,
  LOGOUT,
  REDIRECT,
  REMOVE_TAG,
  UPDATE_FIELD_AUTH,
  UPDATE_FIELD_EDITOR
} from '../constants/actionTypes';

describe('auth reducer', () => {
  it('records field edits and tracks login requests', () => {
    expect(auth({}, { type: UPDATE_FIELD_AUTH, key: 'email', value: 'a@b.test' })).toEqual({ email: 'a@b.test' });
    expect(auth({}, { type: ASYNC_START, subtype: LOGIN })).toEqual({ inProgress: true });
  });

  it('stores successful login state and exposes failed login errors', () => {
    expect(auth({}, { type: LOGIN, payload: { user: {} } })).toEqual({ inProgress: false, errors: null });
    expect(auth({}, { type: LOGIN, error: true, payload: { errors: ['invalid'] } })).toEqual({ inProgress: false, errors: ['invalid'] });
  });
});

describe('common reducer', () => {
  it('loads a user and clears redirects', () => {
    expect(common(undefined, { type: APP_LOAD, token: 'jwt', payload: { user: { username: 'ada' } } })).toMatchObject({ appLoaded: true, token: 'jwt', currentUser: { username: 'ada' } });
    expect(common({ redirectTo: '/login' }, { type: REDIRECT })).toMatchObject({ redirectTo: null });
  });

  it('clears auth on logout and increments the view counter on unload', () => {
    expect(common({ token: 'jwt', currentUser: { username: 'ada' } }, { type: LOGOUT })).toMatchObject({ token: null, currentUser: null, redirectTo: '/' });
    expect(common({ viewChangeCounter: 2 }, { type: 'HOME_PAGE_UNLOADED' }).viewChangeCounter).toBe(3);
  });
});

describe('editor reducer', () => {
  it('edits fields, adds and removes tags without mutating prior state', () => {
    const initial = { tagList: ['react'], tagInput: 'redux' };
    const added = editor(initial, { type: ADD_TAG });
    expect(added).toEqual({ tagList: ['react', 'redux'], tagInput: '' });
    expect(initial).toEqual({ tagList: ['react'], tagInput: 'redux' });
    expect(editor(added, { type: REMOVE_TAG, tag: 'react' }).tagList).toEqual(['redux']);
    expect(editor(added, { type: UPDATE_FIELD_EDITOR, key: 'title', value: 'Hello' }).title).toBe('Hello');
  });

  it('marks submission errors and tracks in-progress submission', () => {
    expect(editor({}, { type: ASYNC_START, subtype: ARTICLE_SUBMITTED })).toEqual({ inProgress: true });
    expect(editor({}, { type: ARTICLE_SUBMITTED, error: true, payload: { errors: ['missing'] } })).toEqual({ inProgress: null, errors: ['missing'] });
  });
});
