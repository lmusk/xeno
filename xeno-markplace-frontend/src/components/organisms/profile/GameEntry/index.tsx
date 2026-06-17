import { useEffect, useState } from "react";
import { getGeoInfo, selectGeoInfo } from "@redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@hook/index";
import GameModal from "@components/organisms/modal/GameModal";
import { IGameEntry } from "@api/userAuthApi";
import { useTranslation } from "next-export-i18n";
import useInterval from "@hook/useInterval";

const GameEntry = () => {
  const { t } = useTranslation();

  const [modalIsOpenGameModal, setIsOpenGameModal] = useState(false);

  const dispatch = useAppDispatch();
  const data = useAppSelector(selectGeoInfo);

  const [timeRetry, setTimeRetry] = useState<number>();

  useInterval(() => {
    dispatch(getGeoInfo({}));
  }, !timeRetry ? null : timeRetry);

  useEffect(() => {
    setTimeRetry(!data ? 3000 : undefined);
  }, [data]);

  useEffect(() => {
    return () => setTimeRetry(undefined)
  }, []);

  const isPhilippines = () => data && data.countryCode === "PH";

  return <>
    {isPhilippines() && <>
      <div className="game-modal" id="modal-open13" onClick={() => {
        setIsOpenGameModal(true);
      }}>
        <div className="game-mtitle-img-cnt">
          <img src="/img/game-modal-img/check.png" alt="" />
        </div>
        <h2 className="game-mtitle-text">{t("gameModal.btnGameModal")}</h2>
        <GameModal initValue={modalIsOpenGameModal}
                   onSubmit={(data: IGameEntry) => {
                   }}
                   onClose={() => setIsOpenGameModal(false)} />

      </div>
    </>}
  </>;
};

export default GameEntry;
