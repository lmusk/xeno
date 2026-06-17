import {useTranslation} from "next-export-i18n";
import {useRouter} from "next/router";
import ActivityHistories from "@components/organisms/profile/ActivityHistories";

const Activities = () => {
  const {t} = useTranslation()
  const router = useRouter()

  return <>
    <div className="container-center-horizontal">
      <div className="history-a-cnt">
        <div className="dialog history-a-dialog">
          <div className="dialog-header">
            <div className="history-a-title">{t('activities.title')}</div>
          </div>
          <div className="dialog-content block">
            <div className="dialog-content">
              <ActivityHistories/>
            </div>
          </div>
          <div className="dialog-footer">
            <button className="large-btn btn-ripple"
                    onClick={() => router.push("/profile/dashboard")}>{t("userMe.mypage")}</button>
          </div>
        </div>
      </div>
    </div>
  </>
}

export default Activities
