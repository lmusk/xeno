import React, { useEffect, useState } from "react";
import { useTranslation } from "next-export-i18n";
import styles from "./styles.module.scss";

export interface IProps {
  seconds: number;

  children?: any;

  onShow: () => void;

  tag?: string;
}

const CountDownItem = ({
                         seconds,
                         children,
                         onShow,
                         tag
                       }: IProps) => {

  const [time, setTime] = useState(seconds);
  const [interval, setIntervalVal] = useState<any>(null);
  const {t} = useTranslation();

  useEffect(() => {
    setTime(seconds);
    if (seconds > 0) {
      setIntervalVal(setInterval(() => {
        setTime(time => time - 1);
      }, 1000));
    }
    return () => interval && clearInterval(interval);
  }, [seconds]);

  useEffect(() => {
    if (time === 0) {
      clearInterval(interval);
      onShow();
    }
  }, [time]);

  if (time <= 0) return children;
  if(tag === 'notice') return <div className="login-item btn-ripple">
    <button className="large-btn">{time}</button>
  </div>
  return <div className="input-title certification-code">{time} <span className={styles.count_down_message}>{t("login.code_sending")} </span></div>;
};

export default CountDownItem;
