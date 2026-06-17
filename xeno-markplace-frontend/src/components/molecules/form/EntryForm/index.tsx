import {useTranslation} from "next-export-i18n";

export interface Props {
  onSignup: () => void;
  onOnLogin: () => void;
  onClose?: () => void
}

const EntryForm = ({ onOnLogin, onSignup, onClose }: Props) => {
  const { t } = useTranslation();

  return <>
    <div className="login">
      <div className="login-item">
        <img className="logo" src="/img/img1-header-1-2x-2@1x.png" />
        {onClose && <p className="login-back" onClick={onClose}>×</p>}
      </div>
      <div className="login-items">
        <div className="login-notion">
          {t("login.entry_signup_title")}
        </div>
        <div className="login-item btn-ripple" onClick={onSignup}>
          <button className="large-btn orange">{t("login.entry_signup_btn")}</button>
        </div>
        <div className="login-item line"></div>
        <div className="login-notion">
          {t("login.entry_login_title")}
        </div>
        <div className="login-item btn-ripple" onClick={onOnLogin}>
          <button className="large-btn">{t("login.entry_login_btn")}</button>
        </div>
      </div>
    </div>
  </>
};

export default EntryForm;
