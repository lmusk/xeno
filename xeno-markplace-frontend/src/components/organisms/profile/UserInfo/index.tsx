import MyAccount from "@components/organisms/profile/MyAccount";
import XenoPoint from "@components/organisms/profile/XenoPoint";
import MyAssets from "@components/organisms/profile/MyAssets";

const UserInfo = () => {
  return <div className="user-info">
    <MyAccount/>
    <XenoPoint/>
    <MyAssets/>
  </div>
}

export default UserInfo
