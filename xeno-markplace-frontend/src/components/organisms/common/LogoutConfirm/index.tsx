import {logOut} from "@redux/slices/authSlice";
import {disconnect} from "@redux/slices/walletSlice";
import {useAppDispatch} from "@hook/index";
import {useTranslation} from "next-export-i18n";
// TODO ログアウトAPIの呼び出し実行ロジックのomit
// import {userAuthApi} from "@api/userAuthApi";

export interface Props {
  onClose: () => void;
}

export default function LogoutConfirm({ onClose }: Props) {

  const dispatch = useAppDispatch()
  const { t } = useTranslation();
  function logout() {
    onClose();
    // TODO ログアウトAPIの呼び出し実行ロジックのomit 追加時にdispatch(logOut());を削除
    dispatch(logOut());
    dispatch(disconnect());
    logOut();
  }
  // TODO ログアウトAPIの呼び出し実行ロジックのomit
  // function logoutAPI() {
  //   userAuthApi.logout();
  //   window.location.reload();
  // }

  return <div className="dialog logout-dialog">
    <div className="dialog-header">
      <h3 className="dialog-title">{t('logout.title')}</h3>
    </div>
    <div className="dialog-content">
      <div className="dialog-section">
        <p>
          {t('logout.question')}
        </p>
      </div>
    </div>
    <div className="dialog-footer">
      <div className="dialog-row center">
        <button className="btn negative" onClick={onClose}>{t('logout.close')}</button>
        <button className="btn logout-btn" onClick={logout}>{t('logout.confirm')}</button>
        {/* TODO ログアウトAPIの呼び出し実行ロジックのomit */}
        {/* <button className="btn logout-btn" 
                onClick = {() => {
                    logout();
                    logoutAPI();
                }}
        >{t('logout.confirm')}</button> */}
      </div>
    </div>
  </div>;
}
