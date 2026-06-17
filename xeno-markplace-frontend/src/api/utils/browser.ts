import axios from "axios";
import {camelizeKeys} from "humps";

const browser = axios.create({
  headers: {
    Accept: "application/json"
  }
});

// @ts-expect-error
browser.interceptors.response.use(response => camelizeKeys(response.data))

export default browser;
