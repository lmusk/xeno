import React, { useEffect, useState } from "react";

export interface IProps {
  params: number[];
  onClickItem: (data: any) => void;
  data: number;
  image: string;
  label: string;
}

const FilterOption = ({ params, onClickItem, data, image, label}: IProps) => {
  return (
    <div className={`filter-cell ${params.includes(data) && `btn-open`}`} onClick={() => onClickItem(data)}>
      <div className="icon">
        <img src={image} alt=""/>
      </div>
      <div className="dialog-label">{label}</div>
    </div>
  );
};

export default FilterOption;
