import React, { useEffect, useState, useRef } from 'react';
import { Field } from '@sitecore-jss/sitecore-jss-nextjs';
import { useRouter } from 'next/router';
import { TJsonVal } from '../../types/jsonvalue';
import Button from './Button';
import Link from 'next/link';
import PasswordLayer from 'components/PasswordLayer';
import ExternalLinkModal from './ExternalLinkModal';
import { useAppSelector, useAppDispatch } from 'src/store/hooks';
import { openModal, closeModal } from 'src/store/slices/modalSlice';

const SHOW_PASSCODE = process.env.NEXT_PUBLIC_SHOW_PASSCODE == 'true' ? true : false;

interface HeaderProps {
  fields: {
    data: {
      MainContent: {
        MainTitle: Field<string>;
      };
      TopContent: {
        BMICalculator: TJsonVal;
        FindDoctor: TJsonVal;
        TopLogo: TJsonVal;
        SocialLink: {
          jsonValue: {
            value: {
              href: string;
              text: string;
              linktype: string;
              url: string;
              anchor: string;
              target: string;
            };
          };
        };
      };
      MainNavigation: {
        children: {
          results: MLink[];
        };
      };
      Cookies: {
        ButtonAgree: Field<string>;
        ButtonDisagree: Field<string>;
        Description: Field<string>;
      };
      PopupSection?: {
        PopupDescription: Field<string>;
        PopupImage: Field<{ src: string }>;
        PopupTitle: Field<string>;
        ButtonName1: Field<string>;
        ButtonName2: Field<string>;
      };
    };
  };
}

interface MLink {
  Link: TJsonVal;
}

const Header: React.FC<HeaderProps> = (props) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string>('');
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isOpen: isModalOpen, externalUrl } = useAppSelector((state) => state.modal);

  //const [selectedLanguage, setSelectedLanguage] = useState(router.locale || defaultLangCode);
  //const [showLangDropdown, setShowLangDropdown] = useState(false);
  //const langDropdownRef = useRef<HTMLDivElement>(null);
  // const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
  //   const langugeCode = event.target.value;

  //   setSelectedLanguage(langugeCode);
  //   // Optionally, store the selected language in cookies or local storage
  //   setCookie(COOKIE_LOCALE, langugeCode);

  //   const { pathname, asPath, query } = router;
  //   if (pathname && query) {
  //     router.push(
  //       {
  //         pathname: pathname,
  //         query: query,
  //       },
  //       asPath,
  //       {
  //         locale: langugeCode,
  //         shallow: false,
  //       }
  //     );
  //   }
  // };

  const rootData = props?.fields?.data;
  const mainNavigation = rootData?.MainNavigation?.children?.results || [];

  // Handle Find Doctor button click to show modal
  const handleLearnActNowClick = () => {
    dispatch(openModal(rootData?.TopContent?.FindDoctor?.jsonValue?.value?.href || ''));
  };

  // Handle modal close
  const handleModalClose = () => {
    dispatch(closeModal());
  };

  useEffect(() => {
    const endRoute = router.asPath.replaceAll('/', '');
    setActiveMenu(endRoute);
  }, [router]);

  const isCurrentItem = (itemHref?: string): boolean => {
    return !!(
      (!activeMenu && !itemHref?.replace('/', '')) ||
      (activeMenu && itemHref?.toLocaleLowerCase().endsWith(activeMenu.toLocaleLowerCase()))
    );
  };

  // Close mobile menu on outside click
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  return (
    <>
      {!!SHOW_PASSCODE && <PasswordLayer />}
      <div className="component-header desktop-only w-full justify-between pb-0 bg-white">
        {/* Submenu */}
        <div className="site-title flex items-center">
          <div className="text-center">
            <Link href="/">{rootData?.MainContent?.MainTitle?.value}</Link>
          </div>
        </div>
        <div className="menu-wrapper flex flex-col">
          <div className="sub-menu w-fit flex gap-6 items-center justify-end ml-auto mr-[40px] shadow-md">
            <Button
              label={
                rootData?.TopContent?.BMICalculator?.jsonValue?.value?.text || 'BMI Calculator'
              }
              goToUrl={
                rootData?.TopContent?.BMICalculator?.jsonValue?.value?.href +
                  rootData?.TopContent?.BMICalculator?.jsonValue?.value?.anchor ||
                '/understanding-obesity#bmi-calculator'
              }
              textColor="black"
              className="px-4 py-2 rounded-[12px] bg-white text-[#1A1919]"
            />
            {rootData?.TopContent?.FindDoctor?.jsonValue?.value?.text &&
              (rootData?.TopContent?.FindDoctor?.jsonValue?.value?.linktype === 'external' ? (
                <Button
                  label={
                    rootData?.TopContent?.FindDoctor?.jsonValue?.value?.text || 'Learn & Act Now'
                  }
                  onClick={() => {
                    handleLearnActNowClick();
                  }}
                  textColor="red"
                  className="px-4 py-2 rounded-[12px] bg-white text-[#ff0000]"
                />
              ) : (
                <Button
                  label={
                    rootData?.TopContent?.FindDoctor?.jsonValue?.value?.text || 'Learn & Act Now'
                  }
                  goToUrl={
                    rootData?.TopContent?.FindDoctor?.jsonValue?.value?.href +
                      rootData?.TopContent?.FindDoctor?.jsonValue?.value?.anchor ||
                    '/learn-and-act-now'
                  }
                  textColor="red"
                  className="px-4 py-2 rounded-[12px] bg-white text-[#ff0000]"
                />
              ))}
            <div className="spliter"></div>
            {/*<div ref={langDropdownRef} className="lang-wrapper relative">
              <button
                type="button"
                className="lang-select px-2 py-1 border border-gray-300 flex items-center"
                onClick={() => setShowLangDropdown((v) => !v)}
              >
                <img
                  src={languages.find((l) => l.value === selectedLanguage)?.flag}
                  alt=""
                  className="w-5 h-5 mr-2"
                />
                {languages.find((l) => l.value === selectedLanguage)?.label}
              </button>
              {showLangDropdown && (
                <ul className="absolute bg-white border mt-1 z-10 w-[160px]">
                  {languages.map((lang) => (
                    <li
                      key={lang.value}
                      className="flex items-center p-2 cursor-pointer hover:bg-gray-100"
                      onClick={() => {
                        setSelectedLanguage(lang.value);
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        handleLanguageChange({ target: { value: lang.value } } as any);
                        setShowLangDropdown(false);
                      }}
                    >
                      <img src={lang.flag} alt="" className="w-5 h-5 mr-2" />
                      {lang.label}
                    </li>
                  ))}
                </ul>
              )}
            </div> */}

            {/* Facebook Button */}
            {rootData?.TopContent?.SocialLink?.jsonValue?.value?.text && (
              <a
                href={
                  rootData?.TopContent?.SocialLink?.jsonValue?.value?.href ||
                  'https://www.facebook.com'
                }
                target={rootData?.TopContent?.SocialLink?.jsonValue?.value?.target || '_blank'}
                rel="noopener noreferrer"
                className="facebook-button w-fit flex items-center gap-2 px-4 py-2 bg-[#CADFFF] rounded-[12px] hover:bg-gray-50 decoration-none transition-colors duration-200 border border-gray-200"
              >
                <div className="facebook-icon w-[24px] h-[24px] flex items-center justify-center">
                  <img
                    className="m-auto"
                    src={'/images/svg/facebook-icon.svg'}
                    alt="facebook-icon"
                  />
                </div>
                <span className="facebook-text border-none">
                  {rootData?.TopContent?.SocialLink?.jsonValue?.value?.text ||
                    "It's Not You It's Obesity"}
                </span>
              </a>
            )}
          </div>
          <ul className="menu-list flex items-center justify-start gap-4 mt-6 mb-0 ">
            {mainNavigation.map((item, index) => (
              <li key={index} className="menu-item py-4">
                <Link
                  href={item.Link?.jsonValue?.value?.href || '#'}
                  className={`${isCurrentItem(item.Link?.jsonValue?.value?.href) ? 'active' : ''}`}
                  rel="canonical"
                >
                  {item.Link?.jsonValue?.value?.text || 'Menu Item'}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="component-header tablet-header tablet-only w-full flex items-center px-[20px] py-2 justify-between bg-white relative">
        {/* Logo on the left */}
        <div className="site-title flex items-center text-center">
          <Link href="/">{rootData?.MainContent?.MainTitle?.value}</Link>
        </div>

        {/* Menu button on the right */}
        <button
          type="button"
          className="menu-btn p-2 text-center flex flex-col items-center justify-center"
          onClick={() => setShowMobileMenu((v) => !v)}
        >
          {showMobileMenu ? (
            <>
              <img src="/images/svg/close.svg" alt="Close" className="h-6 w-6 m-auto" />
              <span>Close</span>
            </>
          ) : (
            <>
              <img src="/images/svg/menu.svg" alt="Menu" className="h-6 w-6 m-auto" />
              <span>Menu</span>
            </>
          )}
        </button>

        {/* Dropdown menu */}
        {showMobileMenu && (
          <div
            ref={mobileMenuRef}
            className="menu-list absolute top-full left-0 w-full bg-white shadow-lg z-50 flex flex-col"
          >
            <ul className="flex flex-col">
              {mainNavigation.map((item, index) => (
                <li key={index} className="">
                  <Link
                    href={item.Link?.jsonValue?.value?.href || '#'}
                    className={`block px-6 py-3 ${
                      isCurrentItem(item.Link?.jsonValue?.value?.href) ? 'active' : ''
                    }`}
                    onClick={() => setShowMobileMenu(false)}
                  >
                    {item.Link?.jsonValue?.value?.text || 'Menu Item'}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Language selector at the bottom */}
            {/* <div className="lang-btn px-6 py-2 rounded-lg" ref={langDropdownRef}>
              <button
                className="flex items-center w-full"
                onClick={() => setShowLangDropdown((v) => !v)}
              >
                <img
                  src={languages.find((l) => l.value === selectedLanguage)?.flag}
                  alt=""
                  className="w-5 h-5 mr-2"
                />
                {languages.find((l) => l.value === selectedLanguage)?.label}
                <span className="ml-auto">&#9662;</span>
              </button>
              {showLangDropdown && (
                <ul className="bg-white border mx-6 rounded absolute left-0 right-0">
                  {languages.map((lang) => (
                    <li
                      key={lang.value}
                      className={`flex items-center px-8 py-2 cursor-pointer ${
                        lang.value === selectedLanguage ? 'bg-gray-100' : ''
                      }`}
                      onClick={() => {
                        setSelectedLanguage(lang.value);
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        handleLanguageChange({ target: { value: lang.value } } as any);
                        setShowLangDropdown(false);
                        setShowMobileMenu(false);
                      }}
                    >
                      <img src={lang.flag} alt="" className="w-5 h-5 mr-2" />
                      {lang.label}
                    </li>
                  ))}
                </ul>
              )}
            </div> */}
            <div className="p-6 my-2 flex flex-col gap-4">
              <Button
                label={rootData?.TopContent?.BMICalculator?.jsonValue?.value?.text}
                goToUrl={rootData?.TopContent?.BMICalculator?.jsonValue?.value?.href}
                className="bmi-btn w-fit px-4 py-2 border border-[#C5C5C5] bg-white"
                callBack={() => {
                  setShowMobileMenu(false);
                }}
                textColor="black"
              />
              {rootData?.TopContent?.FindDoctor?.jsonValue?.value?.text && (
                <Button
                  label={
                    rootData?.TopContent?.FindDoctor?.jsonValue?.value?.text || 'Find a Doctor'
                  }
                  onClick={() => {
                    handleLearnActNowClick();
                    setShowMobileMenu(false);
                  }}
                  textColor="red"
                  className="bmi-btn w-fit px-4 py-2 border border-[#C5C5C5] bg-white"
                />
              )}

              {rootData?.TopContent?.SocialLink?.jsonValue?.value?.text && (
                <a
                  href={
                    rootData?.TopContent?.SocialLink?.jsonValue?.value?.href ||
                    'https://www.facebook.com'
                  }
                  target={rootData?.TopContent?.SocialLink?.jsonValue?.value?.target || '_blank'}
                  rel="noopener noreferrer"
                  className="facebook-button w-fit flex items-center gap-2 px-4 py-2 bg-[#CADFFF] rounded-[12px] hover:bg-gray-50 transition-colors duration-200 border border-gray-200 text-decoration-none"
                >
                  <div className="facebook-icon w-[24px] h-[24px] flex items-center justify-center">
                    <img
                      className="m-auto"
                      src={'/images/svg/facebook-icon.svg'}
                      alt="facebook-icon"
                    />
                  </div>
                  <span className="facebook-text border-none">
                    {rootData?.TopContent?.SocialLink?.jsonValue?.value?.text ||
                      "It's Not You It's Obesity"}
                  </span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* External Link Modal - Controlled by Redux state but data from Header */}
      <ExternalLinkModal
        show={isModalOpen}
        onHide={handleModalClose}
        popupImage={
          rootData?.PopupSection?.PopupImage || {
            value: { src: '/images/leaving-website.png' },
          }
        }
        popupTitle={rootData?.PopupSection?.PopupTitle || { value: 'You are leaving this website' }}
        popupDescription={
          rootData?.PopupSection?.PopupDescription || {
            value: 'You are about to visit an external website. Do you want to continue?',
          }
        }
        buttonName1={rootData?.PopupSection?.ButtonName1 || { value: 'Cancel' }}
        buttonName2={rootData?.PopupSection?.ButtonName2 || { value: 'Continue' }}
        externalUrl={externalUrl}
      />
    </>
  );
};

export default Header;
