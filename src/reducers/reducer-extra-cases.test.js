import { describe, expect, it } from 'vitest';
import auth from './auth';
import common from './common';
import editor from './editor';
import {
  ARTICLE_PAGE_UNLOADED, ARTICLE_SUBMITTED, DELETE_ARTICLE, EDITOR_PAGE_LOADED,
  EDITOR_PAGE_UNLOADED, LOGIN_PAGE_UNLOADED, REGISTER, REGISTER_PAGE_UNLOADED,
  SETTINGS_PAGE_UNLOADED, SETTINGS_SAVED, ASYNC_START
} from '../constants/actionTypes';

describe('remaining auth state transitions', () => {
  it('resets forms and ignores unrelated async requests', () => {
    expect(auth({ email: 'test' }, { type: LOGIN_PAGE_UNLOADED })).toEqual({});
    expect(auth({ email: 'test' }, { type: REGISTER_PAGE_UNLOADED })).toEqual({});
    expect(auth({ inProgress: true }, { type: ASYNC_START, subtype: 'OTHER' })).toEqual({ inProgress: true });
    expect(auth({}, { type: REGISTER, payload: { user: { username: 'ada' } } })).toEqual({ inProgress: false, errors: null });
  });
});

describe('remaining common state transitions', () => {
  it('handles article, settings, authentication and unload actions', () => {
    expect(common({}, { type: ARTICLE_SUBMITTED, payload: { article: { slug: 'hello' } } }).redirectTo).toBe('/article/hello');
    expect(common({}, { type: SETTINGS_SAVED, payload: { user: { username: 'ada' } } })).toMatchObject({ redirectTo: '/', currentUser: { username: 'ada' } });
    expect(common({}, { type: SETTINGS_SAVED, error: true, payload: { user: null } })).toMatchObject({ redirectTo: null, currentUser: null });
    expect(common({}, { type: REGISTER, payload: { user: { username: 'ada', token: 'jwt' } } })).toMatchObject({ redirectTo: '/', token: 'jwt' });
    expect(common({}, { type: REGISTER, error: true, payload: { user: null } })).toMatchObject({ redirectTo: null, token: null, currentUser: null });
    expect(common({}, { type: DELETE_ARTICLE })).toMatchObject({ redirectTo: '/' });
    expect(common({ viewChangeCounter: 0 }, { type: ARTICLE_PAGE_UNLOADED }).viewChangeCounter).toBe(1);
    expect(common({ viewChangeCounter: 0 }, { type: SETTINGS_PAGE_UNLOADED }).viewChangeCounter).toBe(1);
    expect(common({ viewChangeCounter: 0 }, { type: REGISTER_PAGE_UNLOADED }).viewChangeCounter).toBe(1);
  });
});

describe('remaining editor state transitions', () => {
  it('loads existing and new articles and resets after leaving', () => {
    const saved = { article: { slug: 'hello', title: 'Hello', description: 'A post', body: 'Text', tagList: ['react'] } };
    expect(editor({}, { type: EDITOR_PAGE_LOADED, payload: saved })).toMatchObject({ articleSlug: 'hello', title: 'Hello', tagList: ['react'] });
    expect(editor({}, { type: EDITOR_PAGE_LOADED, payload: null })).toMatchObject({ articleSlug: '', title: '', body: '', tagList: [] });
    expect(editor({ title: 'old' }, { type: ARTICLE_SUBMITTED })).toMatchObject({ inProgress: null, errors: null, title: 'old' });
    expect(editor({}, { type: ASYNC_START, subtype: 'OTHER' })).toEqual({});
    expect(editor({ title: 'old' }, { type: EDITOR_PAGE_UNLOADED })).toEqual({});
  });
});
