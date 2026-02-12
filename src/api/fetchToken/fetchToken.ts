import axios, { AxiosResponse } from "axios";
import { call, put, takeEvery } from 'redux-saga/effects';
import { IFetchTokenRequestActionType } from "./types";
import { fetchTokenAction, fetchTokenErrorAction, fetchTokenSuccessAction } from "./fetchTokenActions";
import { FETCH_TOKEN_COOKIES_REQUEST, FETCH_TOKEN_REQUEST } from "./constants";
import Cookies from "js-cookie";

function* fetchTokenWorker(action: IFetchTokenRequestActionType): Generator<any, void, any> {
  try {
    yield put(fetchTokenAction());

    const response: AxiosResponse = yield call(axios.request, {
      method: "post",
      url: "https://rest-test.machineheads.ru/auth/token-generate",
      data: action.data
    });

    if (response.status === 200) {
      const {access_token, refresh_token, access_expired_at, refresh_expired_at} = response.data;

      yield call([Cookies, 'set'], 'accessToken', access_token, { expires: new Date(access_expired_at * 1000), secure: true, sameSite: 'strict' });
      yield call([Cookies, 'set'], 'refreshToken', refresh_token, { expires: new Date(refresh_expired_at * 1000), secure: true, sameSite: 'strict' });

      yield put(fetchTokenSuccessAction(access_token));

    } 
    // В идеале типизировать ошибку
  } catch (error: any) {
    yield put(fetchTokenErrorAction(String(error.response.data[0].message)));
  }
}


export function* fetchRefreshTokenWorker(refreshToken: string) {
  try {
    yield put(fetchTokenAction());

    const data = new FormData();
    data.append('refresh_token', refreshToken);
    
    const response: AxiosResponse = yield call( axios.request,   {        
      method: "post",
            url: "https://rest-test.machineheads.ru/auth/token-refresh",
            data,
    });

    if (response.status === 200) {
        const {access_token, refresh_token, access_expired_at, refresh_expired_at} = response.data;

        yield call([Cookies, 'set'], 'accessToken', access_token, { expires: new Date(access_expired_at * 1000), secure: true, sameSite: 'strict' });
        yield call([Cookies, 'set'], 'refreshToken', refresh_token, { expires: new Date(refresh_expired_at * 1000), secure: true, sameSite: 'strict' });

        yield put(fetchTokenSuccessAction(access_token));
      } 
    // В идеале типизировать ошибку
  } catch (error: any) {
    yield put(fetchTokenErrorAction(error.response.message));
    return null;
  }
}

function* fetchTokenFromCookiesWorker() {
  try {
    const token: string | undefined = yield call(() => Cookies.get('accessToken'));
    const refreshToken: string | undefined = yield call(() => Cookies.get('refreshToken'));

    if (token) {
      yield put(fetchTokenSuccessAction(token));

    } else if (refreshToken){
        yield call(fetchRefreshTokenWorker, refreshToken);

    }
  } catch (error) {
    yield put(fetchTokenErrorAction('Ошибка авторизация'));
  }
}

export function* fetchTokenWatcher() {
  yield takeEvery(FETCH_TOKEN_COOKIES_REQUEST, fetchTokenFromCookiesWorker);
  yield takeEvery(FETCH_TOKEN_REQUEST, fetchTokenWorker);
}