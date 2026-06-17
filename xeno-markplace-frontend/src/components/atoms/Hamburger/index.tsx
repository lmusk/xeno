import React from 'react';
import { useAppDispatch } from "@hook/index";
import { setStopBackScroll } from "@redux/slices/commonSlice";
// import styles from './styles.module.scss';
export interface IProps {
}

const Hamburger = () => {
  const dispatch = useAppDispatch();


  return (
    <label htmlFor="menu-open" className="hamburger" onClick={()=>{
      dispatch(setStopBackScroll(true))
    }}>
      <img src="/img/icon-material-menu@1x.png" alt=""/>
    </label>
  );
};

export default Hamburger;
