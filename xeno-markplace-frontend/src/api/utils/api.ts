import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { store } from "@redux/store";
import { logOut } from "@redux/slices/authSlice";
import { disconnect } from "@redux/slices/walletSlice";
import { camelizeKeys, decamelizeKeys } from "humps";
import { setModalState } from "@redux/slices/commonSlice";

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_MOCK_BASE_URL || "/api",
  headers: {
    Accept: "application/json"
  }
});

// TODO：緊急対応のため、型にanyを指定
// http.interceptors.request.use(function(config: AxiosRequestConfig) {
  http.interceptors.request.use(function(config: any) {
  if (config.url === 'https://geolocation-db.com/json/') return config;
  const authToken = store.getState().auth.authUser.data;
  if (authToken) {
    // TODO: axios bug workaround, ref: https://github.com/axios/axios/issues/5034
    // エラーのため対比：@ts-expect-error
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${authToken}`
    };
  }
  return config;
}, function(error) {
  return Promise.reject(error);
});
// Axios middleware to convert all api requests to snake_case
// TODO：緊急対応のため、型にanyを指定
// http.interceptors.request.use((config: AxiosRequestConfig) => {
  http.interceptors.request.use((config: any) => {
  const newConfig = { ...config };
  if (config.params) {
    newConfig.params = decamelizeKeys(config.params);
  }
  if (config.data) {
    newConfig.data = decamelizeKeys(config.data);
  }
  return newConfig;
});

http.interceptors.response.use((response: AxiosResponse) => {
  if (
    response.data &&
    response.headers['content-type'] === 'application/json'
  ) {
    response.data = camelizeKeys(response.data);
  }
  return response.data;
}, function(error) {
  if (error.response.status === 401
    || error.response.status === 403
    || (error.response.status === 400 && error.response.data.errors[0].error_code === "C0002")) {
    store.dispatch(logOut());
    store.dispatch(disconnect());
  }
  // if (error.response.status === 500) {
  //   store.dispatch(setModalState({
  //     type: "error",
  //     show: true,
  //     message: `errors.INTERNAL_SERVER_ERROR`
  //   }));
  // }
  if (error.response.status === 502) {
    store.dispatch(setModalState({
      type: "error",
      show: true,
      message: `errors.http502`
    }));
  }
  return Promise.reject(error);
});

export default http;
