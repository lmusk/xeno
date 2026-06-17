// @ts-nocheck
import { useRouter } from 'next/router';

const GamesContactUsAr = () => {
  const router = useRouter()
  const { query } = router;

  return <>
    <div className="ly_faq mt">
      <div className="ttl-wrapper">
        <h2 className="faq-common-title">
          <img src="/img/mobile-logo.png" alt="" />
          الاتصال (لعبة)
        </h2>
      </div>
    </div>
    <div className="ly_contect">
      <div className="contact games">
        <div className="contact-items">
          <div className="contact-item title">استعلام عن PROJECT XENO</div>
          <div className="contact-item">
            <p className="contact-notion">
              * بناءً على محتوى الاستفسار ، قد لا نتمكن من الرد.
            </p>
          </div>
          <div className="contact-item">
            <a href={`mailto:support-global@project-xeno.com?subject=اتصل بـProjectXeno&body=${query?.usercode ? 'معرف المستخدم:' + query.usercode : ''}`} className="link">＞اضغط هنا للاستفسار عن اللعبة＜</a>
          </div>
        </div>
      </div>
    </div>
    <div className="ly_contect">
      <div className="contact games">
        <div className="contact-items">
          <div className="contact-item title">آراء وطلبات PROJECT XENO</div>
          <div className="contact-item">
            <p className="contact-notion">
              * سوف نستخدم آرائك وطلباتك كمرجع لتطوير اللعبة في المستقبل.
              <br />بالإضافة إلى ذلك ، نحن لا نقدم إرشادات فردية. يرجى الملاحظة
            </p>
          </div>
          <div className="contact-item">
            <a href={`mailto:opinion@project-xeno.com?subject=اتصل بـProjectXeno&body=${query?.usercode ? 'معرف المستخدم:' + query.usercode : ''}`} className="link">＞انقر هنا للحصول على الآراء والطلبات＜</a>
          </div>
        </div>
      </div>
    </div>
  </>;
};

export default GamesContactUsAr;
