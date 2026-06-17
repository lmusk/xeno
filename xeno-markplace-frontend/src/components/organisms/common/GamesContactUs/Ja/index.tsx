// @ts-nocheck
import { useRouter } from 'next/router';

const GamesContactUsJa = () => {
  const router = useRouter()
  const { query } = router;

  return (
    <>
      <div className="ly_faq mt">
        <div className="ttl-wrapper">
          <h2 className="faq-common-title">
            <img src="/img/mobile-logo.png" alt=""/>
            CONTACT (GAME)
          </h2>
        </div>
      </div>
      <div className="ly_contect">
        <div className="contact games">
          <div className="contact-items">
            <div className="contact-item title">「PROJECT XENO」へのお問い合わせ</div>
            <div className="contact-item">
              <p className="contact-notion">
              ※お問い合わせ内容によっては、返信いたしかねる場合がございます。
              </p>
            </div>
            <div className="contact-item">
              <a href={`mailto:game-support@project-xeno.com?subject=ProjectXenoお問い合わせ&body=${query?.usercode?'ユーザーID:'+query.usercode:''}`} className="link">＞ ゲームに関するお問い合わせはこちら ＜</a>
            </div>
          </div>
        </div>
      </div>
      <div className="ly_contect">
        <div className="contact games">
          <div className="contact-items">
            <div className="contact-item title">「PROJECT XENO」へのご意見・ご要望</div>
            <div className="contact-item">
              <p className="contact-notion">
              ※お問い合わせいただいたご意見・ご要望は今後のゲーム開発の参考といたします。
              <br/>また、個別でのご案内は行っておりません。あらかじめご了承ください
              </p>
            </div>
            <div className="contact-item">
              <a href={`mailto:opinion@project-xeno.com?subject=ProjectXenoお問い合わせ&body=${query?.usercode?'ユーザーID:'+query.usercode:''}`} className="link">＞ ご意見・ご要望はこちら ＜</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GamesContactUsJa;
