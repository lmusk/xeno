import MyActivities from "@components/organisms/profile/MyActivities";
import MyHistories from "@components/organisms/profile/MyHistories";
import MyNFTs from "@components/organisms/profile/MyNFTs";
import UserInfo from "@components/organisms/profile/UserInfo";
import { useAppSelector } from "@hook/index";
import { selectAuthToken } from "@redux/slices/authSlice";
import PageLoading from "@components/organisms/common/PageLoading";
import GameModal from "@components/organisms/profile/GameEntry";

export default function Dashboard() {
  const isConnected = !!useAppSelector(selectAuthToken);
  if (!isConnected) return <PageLoading />;
  return <div className="parent">
    {/*<GameModal />*/}
    <UserInfo />
    <div className="history-wapper">
      <MyActivities numOfTransactions={3} />
      <MyHistories numOfTransactions={3} />
    </div>
    <div className="holding-items">
      <MyNFTs />
    </div>
  </div>;
};
