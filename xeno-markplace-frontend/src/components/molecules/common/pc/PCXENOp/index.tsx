import React, {MouseEventHandler} from 'react';
import XENOpIcon from "@components/atoms/XENOpIcon";
import {formatPointAmount} from "@constants/utils";

export interface IProps {
  amount: number

  onClick?: () => void

}

const PCXENOp = ({amount, onClick}: IProps) => {
  return (
    <div className="XP-wrap" onClick={onClick}>
      <XENOpIcon/>
      <p className="XP">{formatPointAmount(amount)}</p>
    </div>
  );
};

export default PCXENOp;
