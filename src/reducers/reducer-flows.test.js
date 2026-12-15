import { describe, expect, it } from 'vitest';
import article from './article';
import articleList from './articleList';
import home from './home';
import profile from './profile';
import settings from './settings';
import {
  ADD_COMMENT, ARTICLE_FAVORITED, ARTICLE_PAGE_LOADED, ARTICLE_PAGE_UNLOADED,
  APPLY_TAG_FILTER, ASYNC_START, CHANGE_TAB, DELETE_COMMENT,
  HOME_PAGE_LOADED, HOME_PAGE_UNLOADED, PROFILE_FAVORITES_PAGE_LOADED,
  PROFILE_FAVORITES_PAGE_UNLOADED, PROFILE_PAGE_LOADED, PROFILE_PAGE_UNLOADED,
  SETTINGS_PAGE_UNLOADED, SETTINGS_SAVED, FOLLOW_USER, UNFOLLOW_USER,
  SET_PAGE
} from '../constants/actionTypes';

const listPayload = { articles: [{ slug: 'post', favorited: false, favoritesCount: 1 }], articlesCount: 1 };

describe('article reducer', () => {
  it('loads and unloads article data and adds or deletes comments', () => {
    expect(article({}, { type: ARTICLE_PAGE_LOADED, payload: [{ article: { slug: 'post' } }, { comments: [] }] })).toMatchObject({ article: { slug: 'post' }, comments: [] });
    expect(article({ comments: [] }, { type: ADD_COMMENT, payload: { comment: { id: 2 } } })).toMatchObject({ commentErrors: null, comments: [{ id: 2 }] });
    expect(article({}, { type: ADD_COMMENT, error: true, payload: { errors: ['bad'] } })).toMatchObject({ commentErrors: ['bad'], comments: null });
    expect(article({ comments: [{ id: 1 }, { id: 2 }] }, { type: DELETE_COMMENT, commentId: 1 }).comments).toEqual([{ id: 2 }]);
    expect(article({}, { type: ARTICLE_PAGE_UNLOADED })).toEqual({});
  });
});

describe('article list reducer', () => {
  it('handles favorites, paging, filters, tabs, profiles, and unloads', () => {
    const state = { articles: listPayload.articles };
    expect(articleList(state, { type: ARTICLE_FAVORITED, payload: { article: { slug: 'post', favorited: true, favoritesCount: 2 } } }).articles[0]).toMatchObject({ favorited: true, favoritesCount: 2 });
    expect(articleList({}, { type: SET_PAGE, page: 2, payload: listPayload }).currentPage).toBe(2);
    expect(articleList({}, { type: APPLY_TAG_FILTER, pager: () => {}, tag: 'react', payload: listPayload })).toMatchObject({ tag: 'react', tab: null, currentPage: 0 });
    expect(articleList({}, { type: HOME_PAGE_LOADED, pager: () => {}, tab: 'global', payload: [{ tags: ['react'] }, listPayload] })).toMatchObject({ tags: ['react'], tab: 'global' });
    expect(articleList({}, { type: CHANGE_TAB, pager: () => {}, tab: 'feed', payload: listPayload })).toMatchObject({ tab: 'feed', tag: null, articles: listPayload.articles });
    expect(articleList({}, { type: PROFILE_PAGE_LOADED, pager: () => {}, payload: [null, listPayload] }).articles).toEqual(listPayload.articles);
    expect(articleList({}, { type: PROFILE_FAVORITES_PAGE_LOADED, pager: () => {}, payload: [null, listPayload] }).articlesCount).toBe(1);
    expect(articleList({}, { type: ARTICLE_PAGE_UNLOADED })).toEqual({});
    expect(articleList({}, { type: HOME_PAGE_UNLOADED })).toEqual({});
    expect(articleList({}, { type: PROFILE_PAGE_UNLOADED })).toEqual({});
    expect(articleList({}, { type: PROFILE_FAVORITES_PAGE_UNLOADED })).toEqual({});
  });
});

describe('home reducer', () => {
  it('stores and clears tags', () => {
    expect(home({}, { type: HOME_PAGE_LOADED, payload: [{ tags: ['react'] }] })).toEqual({ tags: ['react'] });
    expect(home({}, { type: HOME_PAGE_UNLOADED })).toEqual({});
  });
});

describe('profile reducer', () => {
  it('stores profile load and follow changes and clears on unload', () => {
    expect(profile({}, { type: PROFILE_PAGE_LOADED, payload: [{ profile: { username: 'ada' } }] })).toEqual({ username: 'ada' });
    expect(profile({}, { type: FOLLOW_USER, payload: { profile: { following: true } } })).toEqual({ following: true });
    expect(profile({}, { type: UNFOLLOW_USER, payload: { profile: { following: false } } })).toEqual({ following: false });
    expect(profile({}, { type: PROFILE_PAGE_UNLOADED })).toEqual({});
  });
});

describe('settings reducer', () => {
  it('tracks saves, failures, loading, and unload', () => {
    expect(settings({}, { type: SETTINGS_SAVED })).toMatchObject({ inProgress: false, errors: null });
    expect(settings({}, { type: SETTINGS_SAVED, error: true, payload: { errors: ['invalid'] } })).toMatchObject({ inProgress: false, errors: ['invalid'] });
    expect(settings({}, { type: ASYNC_START })).toEqual({ inProgress: true });
    expect(settings({}, { type: SETTINGS_PAGE_UNLOADED })).toEqual({});
  });
});
