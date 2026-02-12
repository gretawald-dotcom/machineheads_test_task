import { FETCH_POSTS, FETCH_POSTS_ERROR, FETCH_POSTS_SUCCESS } from "./constants";
import { IFetchPostsActionType, IFetchPostsErrorActionType, IFetchPostsRequestActionType, IFetchPostsSuccessActionType, IPostType } from "./types";

export type IFetchPostsStateType = {
  loading: boolean,
  error: string,
  posts: IPostType[],
  pageCount: number, 
};

export const initialPostsState: IFetchPostsStateType = {
  loading: false,
  error: '',
  posts: [],
  pageCount: 1, 
};

export type IFetchPostsActionsType = IFetchPostsActionType | IFetchPostsSuccessActionType | IFetchPostsErrorActionType | IFetchPostsRequestActionType;

export const postsReducer = (state: IFetchPostsStateType = initialPostsState, action: IFetchPostsActionsType): IFetchPostsStateType  => {
  switch(action.type) {
    case FETCH_POSTS:
      return  {
        ...state,
        loading: true
      }
    case FETCH_POSTS_SUCCESS:
      return {
        ...state,
        loading: false,
        posts: action.posts
      }
    case FETCH_POSTS_ERROR: {
      return {
        ...state,
        loading: false,
        error: action.error
      }
    }
    default:
      return state
  }
};
