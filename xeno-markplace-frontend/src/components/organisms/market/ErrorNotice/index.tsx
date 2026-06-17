import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import ErrorNoticeEn from "@components/organisms/market/ErrorNotice/En";
import ErrorNoticeJa from "@components/organisms/market/ErrorNotice/Ja";
import { setStopBackScroll } from "@redux/slices/commonSlice";

export interface Props {
  onClose?: () => void;
}

export default function ErrorNotice({ onClose }: Props) {
  const language = useAppSelector(selectLanguage);
  const dispatch = useAppDispatch();

  return <div className="dialog info">
    <div className="dialog-content">
      {language === "en" && <ErrorNoticeEn/>}
      {language === "ja" && <ErrorNoticeJa/>}
      <div className="dialog-footer">
        <div className="dialog-row center">
          <button className="btn negative" onClick={()=>{
            dispatch(setStopBackScroll(false));
            onClose?.()
          }}>OK</button>
        </div>
      </div>
    </div>
  </div>;
}
