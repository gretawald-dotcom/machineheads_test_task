import { IFetchTokenActionType, IFetchTokenCookiesRequestActionType, IFetchTokenErrorActionType, IFetchTokenRequestActionType, IFetchTokenSuccessActionType } from "./types";
import { FETCH_TOKEN, FETCH_TOKEN_ERROR, FETCH_TOKEN_SUCCESS } from "./constants";

export type IFetchTokenStateType = {
  loading: boolean,
  error: string,
  token: string,
};

export const initialTokenState: IFetchTokenStateType = {
  loading: false,
  error: '',
  token: '',
};

export type IFetchTokenActionsType = IFetchTokenActionType | IFetchTokenSuccessActionType | IFetchTokenErrorActionType | IFetchTokenRequestActionType | IFetchTokenCookiesRequestActionType;

export const tokenReducer = (state: IFetchTokenStateType= initialTokenState, action: IFetchTokenActionsType): IFetchTokenStateType  => {
  switch(action.type) {
    case FETCH_TOKEN:
      return  {
        ...state,
        loading: true
      }
    case FETCH_TOKEN_SUCCESS:
      return {
        ...state,
        loading: false,
        token: action.token
      }
    case FETCH_TOKEN_ERROR: {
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
