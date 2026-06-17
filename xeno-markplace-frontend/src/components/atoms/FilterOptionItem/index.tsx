import React, { useEffect, useState } from "react";

export interface IProps {
  params: string[];
  onClickItem: (data: any) => void;
  data: string;
  image: string;
  label: string;
}

const FilterOptionItem = ({ params, onClickItem, data, image, label}: IProps) => {
  return (
    <div className={`filter-cell ${params.includes(data) && `btn-open`}`} onClick={() => onClickItem(data)}>
      <div className="icon">
        <img src={image} alt=""/>
      </div>
      <div className="dialog-label">{label}</div>
    </div>
  );
};

export default FilterOptionItem;
