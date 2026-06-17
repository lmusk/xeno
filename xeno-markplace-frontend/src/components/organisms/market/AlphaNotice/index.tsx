import { useAppDispatch, useAppSelector } from "@hook/index";
import { selectLanguage } from "@redux/slices/authSlice";
import AlphaNoticeJa from "@components/organisms/market/AlphaNotice/Ja";
import AlphaNoticeAr from "@components/organisms/market/AlphaNotice/Ar";

import AlphaNoticeEn from "@components/organisms/market/AlphaNotice/En";
import { setStopBackScroll } from "@redux/slices/commonSlice";

export interface Props {
  onClose?: () => void;
}

export default function AlphaNotice({ onClose }: Props) {
  const language = useAppSelector(selectLanguage);
  const dispatch = useAppDispatch();

  return <div className="dialog info">
    <div className="dialog-content">
      {language === "en" && <AlphaNoticeEn/>}
      {language === "ja" && <AlphaNoticeJa/>}
      {language === "ar" && <AlphaNoticeAr/>}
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
