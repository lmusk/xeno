import React from 'react';
import styles from './styles.module.scss';
import Link from "next/link";
export interface IProps {
}

const MobileLogo = () => {
  return (
    <Link href="/"><img className="logo" src="/img/mobile-logo.png" alt=""/></Link>
  );
};

export default MobileLogo;
