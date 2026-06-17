import {useEffect, useState} from "react";
import {useAppDispatch, useAppSelector} from "@hook/index";
import {getUserNftTransactions, selectUserNftTransactions} from "@redux/slices/userNftSlice";
import GridHistories from "@components/molecules/profile/GridHistories";

const NFTHistories = () => {
  const saleData = useAppSelector(selectUserNftTransactions);
  const dispatch = useAppDispatch();
  const [params, setParams] = useState({page: 1, pageSize: 30});

  useEffect(() => {
    dispatch(getUserNftTransactions(params));
  }, [params]);

  return <>
    <GridHistories
      loading={saleData.loading}
      items={saleData.data?.data || []}
      page={params.page}
      nextPage={() => {
        if ((saleData.data?.data || []).length === params.pageSize * (params.page)) {
          setParams({...params, page: params.page + 1});
        }
      }}
      pageSize={params.pageSize}/>
  </>;
};
export default NFTHistories;
