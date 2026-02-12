import { ActionCreator } from "redux";
import { FETCH_TOKEN, FETCH_TOKEN_COOKIES_REQUEST, FETCH_TOKEN_ERROR, FETCH_TOKEN_REQUEST, FETCH_TOKEN_SUCCESS } from "./constants";
import { IFetchTokenActionType, IFetchTokenCookiesRequestActionType, IFetchTokenErrorActionType, IFetchTokenRequestActionType, IFetchTokenSuccessActionType } from "./types";

export const fetchTokenAction:ActionCreator<IFetchTokenActionType> = () => ({
    type: FETCH_TOKEN
});

export const fetchTokenSuccessAction:ActionCreator<IFetchTokenSuccessActionType> = (token:string) => (
  {
    type: FETCH_TOKEN_SUCCESS,
    token,
  }
);

export const fetchTokenErrorAction:ActionCreator<IFetchTokenErrorActionType> = (error: string) => (
  {
    type: FETCH_TOKEN_ERROR,
    error
  }
);

export const fetchTokenRequest:ActionCreator<IFetchTokenRequestActionType> = (data: FormData): IFetchTokenRequestActionType  => ({
  type: FETCH_TOKEN_REQUEST,
  data,
});

export const fetchTokenCookiesRequest: ActionCreator<IFetchTokenCookiesRequestActionType> = () => ({
  type: FETCH_TOKEN_COOKIES_REQUEST
});