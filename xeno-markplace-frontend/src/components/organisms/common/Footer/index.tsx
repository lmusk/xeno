import { useTranslation } from "next-export-i18n";
import { useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";

const Footer = () => {
  const { t } = useTranslation();
  const language = useAppSelector(selectLanguage);

  return (
    <footer className="footer">
      <div className="row">
        <img className="logo" src="/img/xeno-logo@1x.png" />
      </div>
      <div className="row">
        <a href="https://project-xeno.com/feature/specified-commercial-transactions-act" target="_blank" rel = "noreferrer" className="link">{t("footer.specified_commercial_transaction_law")}</a>
      </div>
      <div className="row">
        {language === 'ja' && <>
          <a
            href="https://project-xeno.com/file/terms_of_use/PROJECT_XENO_MARKETPLACE_%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84.pdf"
            className="link">利用規約</a>
          <a
            href="https://project-xeno.com/file/disclaimer/PROJECT_XENO_MARKETPLACE_%E5%85%8D%E8%B2%AC%E4%BA%8B%E9%A0%85.pdf"
            className="link">免責事項</a>
          <a
            href="https://project-xeno.com/file/privacy_policy/PROJECT_XENO_MARKETPLACE_%E3%83%97%E3%83%A9%E3%82%A4%E3%83%90%E3%82%B7%E3%83%BC%E3%83%9D%E3%83%AA%E3%82%B7%E3%83%BC.pdf"
            className="link">プライバシーポリシー</a>
        </>}
        {language === 'en' && <>
          <a href="https://project-xeno.com/file/terms_of_use/PROJECT_XENO_MARKETPLACE_Terms_of_Use.pdf"
             className="link">Terms of Use</a>
          <a href="https://project-xeno.com/file/disclaimer/PROJECT_XENO_MARKETPLACE_Disclaimer.pdf"
             className="link">Disclaimer</a>
          <a href="https://project-xeno.com/file/privacy_policy/PROJECT_XENO_MARKETPLACE_Privacy_Policy.pdf"
             className="link">Privacy Policy</a>
        </>}
      </div>
      <div className="row">
        <div className="copy">©2022 PROJECT XENO. ALL Rights Reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;
