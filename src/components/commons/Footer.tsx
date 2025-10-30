import React from 'react';
import { TJsonVal } from '../../types/jsonvalue';
import { Field, RichText as JssRichText } from '@sitecore-jss/sitecore-jss-nextjs';
import { useRouter } from 'next/router';
import Link from 'next/link';

interface FooterProps {
  fields: {
    data: {
      FooterNavigation: {
        children: {
          results: MLink[];
        };
      };
      FooterContent: {
        Description: Field<string>;
        FooterLogo: TJsonVal;
      };
    };
  };
}

interface MLink {
  Link: {
    jsonValue: {
      value: {
        href: string;
        text: string;
      };
    };
  };
}

const Header: React.FC<FooterProps> = (props) => {
  const data = props?.fields?.data;

  const content = data.FooterContent?.Description;
  const footerNavigation = data?.FooterNavigation?.children?.results || [];
  const router = useRouter();
  const locale = router.locale || process.env.DEFAULT_LANGUAGE;

  return (
    <div className="component-footer w-full flex flex-col lg:items-start md:items-center lg:justify-start bg-white lg:px-[12%] mt-26">
      <img
        src={data.FooterContent?.FooterLogo?.jsonValue?.value?.src}
        alt="Footer Logo"
        className="h-[70px] mr-auto"
      />
      <hr className="w-full border-t border-black mt-[50px] mb-[25px]" />
      <div className="f-content">
        <JssRichText className="rich-text-content" field={content} />
      </div>
      <div className="bottom-menu">
        <ul className="flex lg:flex-row lg:items-start md:items-center lg:justify-start gap-4 mt-6">
          {footerNavigation?.map((item, index) => (
            <li key={index} className="menu-item">
              <Link href={item.Link?.jsonValue?.value?.href || '#'} lang={locale}>
                {item.Link?.jsonValue?.value?.text || 'Menu Item'}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Header;
