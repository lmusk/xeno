import {useEffect, useState} from "react";
import {useAppDispatch, useAppSelector} from "@hook/index";
import GridHistoryTokens from "@components/molecules/profile/GridHistoryTokens";
import {getTokenTransactions, selectTokenTransactions} from "@redux/slices/tokenSlice";

const TokenHistories = () => {
  const saleData = useAppSelector(selectTokenTransactions);
  const dispatch = useAppDispatch();
  const [params, setParams] = useState({page: 1, pageSize: 30});

  useEffect(() => {
    dispatch(getTokenTransactions(params));
  }, [params]);

  return <>
    <GridHistoryTokens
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
export default TokenHistories;
