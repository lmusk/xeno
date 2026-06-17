import React, {useEffect, useState} from "react";

export interface IProps {
  params: string[];
  onClickItem: (data: any) => void;
  allData: string[]

}

const FilterOptionAllItem = ({params, onClickItem, allData}: IProps) => {
  const [paramItems, setParamItems] = useState<string[]>(params || []);
  useEffect(() => {
    onClickItem(paramItems)
  }, [paramItems]);
  return (
    <div className={`filter-cell ${params.length >= allData.length && `btn-open`}`}
         onClick={() => {
           if (params.length >= allData.length) {
             setParamItems([]);
           } else {
             setParamItems(allData)
           }
         }}>
      <div className="dialog-label">ALL</div>
    </div>
  );
};

export default FilterOptionAllItem;
