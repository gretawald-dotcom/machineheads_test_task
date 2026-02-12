import axios from "axios";
import { call, put, select, takeEvery } from 'redux-saga/effects';
import { IFetchPostsRequestActionType } from "./types";
import { fetchPostsAction, fetchPostsSuccessAction } from "./fetchPostsActions";
import { FETCH_POSTS_REQUEST } from "./constants";
import { IRootState } from "../store";
import Cookies from "js-cookie";
import { fetchRefreshTokenWorker, fetchTokenErrorAction } from "../fetchToken";

function* fetchPostsWorker(action: IFetchPostsRequestActionType): Generator<any, void, any> {
  try {
    yield put(fetchPostsAction());

    const token: string = yield select((state: IRootState) => state.token.token);
    
    try {
      const response = yield call(axios.request, {
        method: "get",
        url: "https://rest-test.machineheads.ru/manage/posts",
        params: { "access-token": token },
        data: { page: action.data }
      });

      const posts = response.data;
      const pageCount = response.headers["x-pagination-page-count"];
      yield put(fetchPostsSuccessAction(posts, pageCount));

    } catch (error: any) {

      const refreshToken: string | undefined = yield call(() => Cookies.get('refreshToken'));

      if (error.response?.status === 401 && refreshToken) {
        const refreshedToken: string | null = yield call(fetchRefreshTokenWorker, refreshToken);
        
        if (refreshedToken) {
          const retryResponse = yield call(axios.request, {
            method: "get",
            url: "https://rest-test.machineheads.ru/manage/posts",
            params: { "access-token": refreshedToken },
            data: { page: action.data }
          });
          yield put(fetchPostsSuccessAction(retryResponse.data, retryResponse.headers["x-pagination-page-count"]));
          return;
        }
      }
      throw error; 
    }
  } catch (error: any) {
    const message = error.response?.data?.[0]?.message ?? error.message ?? String(error);
    yield put(fetchTokenErrorAction(message)); 
  }
};

export function* fetchPostsWatcher() {
  yield takeEvery(FETCH_POSTS_REQUEST, fetchPostsWorker);
}