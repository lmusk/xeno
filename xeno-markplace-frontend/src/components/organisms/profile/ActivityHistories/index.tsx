import {useAppDispatch, useAppSelector} from "@hook/index";
import {getMarketTransactions, selectUserMarketTransactions} from "@redux/slices/userMarketSlice";
import {useEffect, useState} from "react";
import GridHistoryActivities from "@components/molecules/profile/GridHistoryActivities";

const ActivityHistories = () => {
  const saleData = useAppSelector(selectUserMarketTransactions);
  const dispatch = useAppDispatch();
  const [params, setParams] = useState({page: 1, pageSize: 10});

  useEffect(() => {
    dispatch(getMarketTransactions(params));
  }, [params]);

  return <>
    <GridHistoryActivities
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
export default ActivityHistories;
