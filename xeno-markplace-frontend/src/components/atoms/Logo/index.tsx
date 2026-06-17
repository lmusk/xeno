import React from 'react';
import styles from './styles.module.scss';
import Link from "next/link";
export interface IProps {
}

const Logo = () => {
  return (
    <Link href="/"><img className={styles.logo} src="/img/frame-icon/icon_xeno_logo.png" /></Link>
  );
};

export default Logo;
