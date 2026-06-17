// @ts-nocheck
import { useRouter } from 'next/router';

const GamesContactUsEn = () => {
  const router = useRouter()
  const { query } = router;
  return <>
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
            <div className="contact-item title en">Contact PROJECT XENO</div>
            <div className="contact-item">
              <p className="contact-notion en">
              *We may not be able to reply depending on the content of your inquiry.
              </p>
            </div>
            <div className="contact-item">
              <a href={`mailto:support-global@project-xeno.com?subject=InquireOfProjectXeno&body=${query?.usercode?'UserID:'+query.usercode:''}`} className="link en">＞ For inquiries about the game, click here ＜</a>
            </div>
          </div>
        </div>
      </div>
      <div className="ly_contect">
        <div className="contact games">
          <div className="contact-items">
            <div className="contact-item title en">Opinions and requests for PROJECT XENO</div>
            <div className="contact-item">
              <p className="contact-notion en">
              *Opinions and requests received will be used as reference for future game development. 
              <br/>Please note that we do not provide individual guidance. Thank you in advance for your understanding.
              </p>
            </div>
            <div className="contact-item">
              <a href={`mailto:opinion@project-xeno.com?subject=InquireOfProjectXeno&body=${query?.usercode?'UserID:'+query.usercode:''}`} className="link en">＞ Click here to send us your comments or requests ＜</a>
            </div>
          </div>
        </div>
      </div>
  </>;
};

export default GamesContactUsEn;
