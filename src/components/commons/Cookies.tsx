import React, { useEffect, useState } from 'react';
import useLocalStorage from 'src/hooks/useLocalStorage';

// interface ICookiesProps {
//   fields?: {
//     Content: Field<string>;
//     PrivacyPolicy: Field<LinkFieldValue>;
//     CookiePolicy: Field<LinkFieldValue>;
//     AcceptButtonText: Field<string>;
//   };
//   params?: ComponentParams;
// }

const Cookies = (): JSX.Element => {
  const ACCEPT_COOKIES_NAME = 'acceptedCookies';
  //const ACCEPT_COOKIES_VAL = '1';

  const [acceptCookie, setAcceptCookie] = useState<boolean>(true);
  const [acceptCookieStorage, setAcceptCookieStorage] = useLocalStorage(ACCEPT_COOKIES_NAME, '');

  useEffect(() => {
    setAcceptCookie(!!+acceptCookieStorage);
  }, [acceptCookieStorage]);

  const handleAcceptCookie = (val: string) => {
    setAcceptCookieStorage(val);
    // const isAccept = acceptCookieStorage && +acceptCookieStorage;
    // if (!isAccept) {
    //   setAcceptCookieStorage(val);
    // }
  };

  if (!acceptCookie) {
    return (
      <>
        <div
          className={`component-cookies flex flex-row gap-12 ${
            +acceptCookieStorage ? ' hide' : ''
          }`}
        >
          <div className="cookie_text">
            {/* <JssRichText className="rich-text__content" field={content} /> */}
            Our website uses cookies. We and third parties we work with use cookies to collect
            information about your internet browsing activities to provide you relevant content and
            advertising on this and other websites,media and devices you use, and to understand your
            interests to improve the site. For more information on our use of cookies, please view
            our full
          </div>
          <button className="zp-cookie__close" onClick={() => handleAcceptCookie('1')}>
            I Disagree
          </button>
          <button className="zp-cookie__close" onClick={() => handleAcceptCookie('2')}>
            I Agree
          </button>
        </div>
      </>
    );
  }

  return <></>;
};

export default Cookies;
