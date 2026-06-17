import React, {useEffect, useRef} from "react";
import Link from "next/link";
import {useInView} from "react-intersection-observer";

export interface Props {
  items: INftItem[];
  nextPage: () => void;
  loading?: boolean;
}

export default function NFTCardInventory({
                                           items,
                                           nextPage,
                                           loading
                                         }: Props) {
  const options = {};
  const [ref, inView] = useInView(options);

  useEffect(() => {
    if (inView) {
      nextPage();
    }
  }, [inView]);


  return <>
    {items && items.length > 0 && items.map((item: INftItem, index) => {
      const lastElement = index === items.length - 1;
      return <Link
        key={index}
        ref={lastElement ? ref : null}
        href={`/profile/inventory/item/${item.id}`}>
        <img className="xeno-plate" src={item.localImageUri2}/>
      </Link>
    })
    }
  </>

}
