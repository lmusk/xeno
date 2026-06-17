import React, { useState } from "react";
import { iTab } from "./data";

export default function Tab({ children, handlePageClick }: iTab) {
  const [selected, setSelected] = useState<number>(0);
  const handleChange = (index: number, type: string) => {
    setSelected(index);
    type && handlePageClick(index, type);
  };

  const renderTab = () => {
    if (children && children.length !== undefined) {
      return children.map((elem: any, index: number) => {
        return (
          <div key={index} className="x298-1" onClick={() => {
            handleChange(index, elem.props.data);
          }}>
            <div className="xeno">{elem.props.data}</div>
            <div className="xeno-icons"></div>
            <div className="number">300</div>
          </div>
        );
      });
    }
    return (
      <div className="x298-1" onClick={() => handleChange(0, "Character")}></div>);
  };

  return (
    <div className="x41 corporatelogover2-bold-white-16px">
      {renderTab()}
    </div>
  );
}
