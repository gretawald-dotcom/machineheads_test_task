import { Action } from "redux";
import { FETCH_TOKEN, FETCH_TOKEN_COOKIES_REQUEST, FETCH_TOKEN_ERROR, FETCH_TOKEN_REQUEST, FETCH_TOKEN_SUCCESS } from "./constants";

export interface IFetchTokenActionType {
  type: typeof FETCH_TOKEN,
};

export interface IFetchTokenSuccessActionType  {
  type: typeof FETCH_TOKEN_SUCCESS,
  token: string
};

export interface IFetchTokenErrorActionType {
  type: typeof FETCH_TOKEN_ERROR,
  error: string
};

export interface IFetchTokenRequestActionType extends Action<string> {
  type: typeof FETCH_TOKEN_REQUEST,
  data: FormData
};

export interface IFetchTokenCookiesRequestActionType extends Action<string> {
  type: typeof FETCH_TOKEN_COOKIES_REQUEST,
};

export interface IFetchTokenRequestDataType {
  email: string,
  password: string
};
