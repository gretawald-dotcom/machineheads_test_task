import { Action } from "redux";
import { FETCH_POSTS, FETCH_POSTS_SUCCESS, FETCH_POSTS_ERROR, FETCH_POSTS_REQUEST} from './constants'

export interface IFetchPostsActionType {
  type: typeof FETCH_POSTS,
};

export interface IFetchPostsSuccessActionType  {
  type: typeof FETCH_POSTS_SUCCESS,
  posts: IPostType[],
  pageCount: number 
};

export interface IFetchPostsErrorActionType {
  type: typeof FETCH_POSTS_ERROR,
  error: string
};

export interface IFetchPostsRequestActionType extends Action<string> {
  type: typeof FETCH_POSTS_REQUEST,
  data: IFetchPostsRequestDataType
};

export interface IPostImgType {
    id: number,
    name: string,
    url: string,
};

export interface IPostType {
    id: number,
    title: string,
    authorName: string,
    updatedAt: string,
    createdAt: string,
    tagsNames: string[],
    previewPicture: IPostImgType,
}

export interface IFetchPostsRequestDataType {
    page: number
}