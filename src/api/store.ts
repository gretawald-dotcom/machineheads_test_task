import { composeWithDevTools } from "@redux-devtools/extension";
import { applyMiddleware, combineReducers, legacy_createStore as createStore, Reducer, UnknownAction} from "redux";
import createSagaMiddleware from "redux-saga";
import { fetchTokenWatcher, IFetchTokenActionsType, IFetchTokenStateType, initialTokenState, tokenReducer } from "./fetchToken";
import { FETCH_POSTS, FETCH_POSTS_ERROR, FETCH_POSTS_SUCCESS, fetchPostsWatcher, IFetchPostsActionsType, IFetchPostsStateType, initialPostsState, postsReducer } from "./fetchPosts";
import { FETCH_TOKEN, FETCH_TOKEN_ERROR, FETCH_TOKEN_SUCCESS } from "./fetchToken/constants";
import { all } from "redux-saga/effects";

export interface IRootState {
    token: IFetchTokenStateType,
    posts: IFetchPostsStateType
};

export type IActionsType = IFetchTokenActionsType |  IFetchPostsActionsType;

export const initialState = {
    token: initialTokenState,
    posts: initialPostsState
}

export const rootReducer: Reducer<IRootState, IActionsType> = (state = initialState, action) =>{
  switch(action.type) {
    case FETCH_POSTS:
    case FETCH_POSTS_SUCCESS:
    case FETCH_POSTS_ERROR:
      return {
        ...state,
        posts: postsReducer(state.posts, action)
      }
    case FETCH_TOKEN:
    case FETCH_TOKEN_SUCCESS:
    case FETCH_TOKEN_ERROR:
      return {
        ...state,
        token: tokenReducer(state.token, action)
      }

    default:
      return state;
  }
}

export const sagaMiddleware = createSagaMiddleware();

export const store = createStore<IRootState, IActionsType>(
    rootReducer,
    composeWithDevTools(
        applyMiddleware(sagaMiddleware)
    )
);

export function* rootWatcher() {
  yield all([
    fetchTokenWatcher(),
    fetchPostsWatcher(),
  ]);
}

export type AppDispatch = typeof store.dispatch;

