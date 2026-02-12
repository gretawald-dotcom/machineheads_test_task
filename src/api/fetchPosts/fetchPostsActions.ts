import { ActionCreator } from "redux";
import { IFetchPostsActionType, IFetchPostsErrorActionType, IFetchPostsRequestActionType, IFetchPostsRequestDataType, IFetchPostsSuccessActionType, IPostType } from "./types";
import { FETCH_POSTS, FETCH_POSTS_ERROR, FETCH_POSTS_REQUEST, FETCH_POSTS_SUCCESS } from "./constants";

export const fetchPostsAction:ActionCreator<IFetchPostsActionType> = () => ({
    type: FETCH_POSTS
});

export const fetchPostsSuccessAction:ActionCreator<IFetchPostsSuccessActionType> = (posts:IPostType[], pageCount: number) => (
  {
    type: FETCH_POSTS_SUCCESS,
    posts,
    pageCount,
  }
);

export const fetchPostsErrorAction:ActionCreator<IFetchPostsErrorActionType> = (error: string) => (
  {
    type: FETCH_POSTS_ERROR,
    error
  }
);

export const fetchPostsRequest:ActionCreator<IFetchPostsRequestActionType> = (data: IFetchPostsRequestDataType): IFetchPostsRequestActionType  => ({
  type: FETCH_POSTS_REQUEST,
  data,
});