import React from 'react';
import { Field, RichText as JssRichText } from '@sitecore-jss/sitecore-jss-nextjs';
import Button from './commons/Button';
interface TImage {
  src: string;
}

interface RootProps {
  fields: BannerProps;
}

interface BannerProps {
  Link: {
    value: {
      href: string;
      text: string;
    };
  };
  Description: Field<string>;
  Banner: Field<TImage>;
  Style: Field<string>;
  SubTitle: Field<string>;
  Title: Field<string>;
  MobileTitle: Field<string>;
  ButtonText1: Field<string>;
  ButtonLink1: {
    value: {
      text: string;
      anchor: string;
      linktype: string;
      class: string;
      title: string;
      target: string;
      querystring: string;
      id: string;
      href: string;
    };
  };
  ButtonText2: Field<string>;
  ButtonLink2: {
    value: {
      href: string;
      linktype: string;
      url: string;
      anchor: string;
      target: string;
    };
  };
}

const TitleOnly: React.FC<BannerProps> = (props) => {
  const { Title, Banner, ButtonText1, ButtonLink1, ButtonText2, ButtonLink2, MobileTitle } =
    props || {};

  return (
    <div className="w-full">
      <div
        className="lady-with-text"
        style={{
          backgroundImage: `url(${Banner?.value?.src})`,
        }}
      >
        <div className="text-overlay">
          <div className="title text-right">
            <JssRichText field={Title} />
          </div>
          <div className="action flex flex-row gap-4 mt-8 justify-end">
            <Button
              label={ButtonText1?.value || 'Talk to Your Doctor'}
              className="button button-green font-bold color-white"
              textColor="yellow"
              goToUrl={ButtonLink1?.value?.href}
            />
            <Button
              label={ButtonText2?.value || 'BMI Calculator'}
              className="button button-yellow font-bold"
              textColor="green"
              goToUrl={ButtonLink2?.value?.href}
            />
          </div>
        </div>
      </div>
      <div className="small-screen-wrapper w-full flex flex-col">
        <div className="small-screen-title w-full flex items-center justify-center content-center">
          <JssRichText field={MobileTitle} />
        </div>
        <div className="w-full mt-[20px] flex gap-4 items-center justify-center content-center">
          <Button
            label={ButtonText1?.value || 'Talk to Your Doctor'}
            className="button button-dark-green font-bold w-fit"
            textColor="yellow"
            goToUrl={ButtonLink1?.value?.href}
          />
          <Button
            label={ButtonText2?.value || 'BMI Calculator'}
            className="button button-yellow font-bold w-fit"
            textColor="green"
            goToUrl={ButtonLink2?.value?.href}
          />
        </div>
      </div>
    </div>
  );
};

const NoLink: React.FC<BannerProps> = (props) => {
  const { Title, Description, SubTitle, Banner } = props || {};

  return (
    <>
      <div
        className="what-is-obesity"
        style={{
          backgroundImage: `url(${Banner?.value?.src})`,
        }}
      >
        <div className="content w-[70%] flex flex-col gap-6 item-center justify-start">
          <h1 className="text-overlay">{Title?.value}</h1>
          <div className="content-wrapper">
            <div className="content-tittle">
              <JssRichText field={SubTitle} />
            </div>
            <JssRichText className="desc-content" field={Description} />
          </div>
        </div>
        <div className="trapezoid"></div>
      </div>

      {/* Tablte & Mobile */}
      <div className="what-is-obesity-small-screen mt-[40px]">
        <img src={Banner?.value?.src} alt="Banner" />
        <div className="content w-full flex flex-col item-center justify-start">
          <h1 className="text-overlay text-center mb-8">{Title?.value}</h1>
          <div className="content-wrapper">
            <div className="content-tittle">
              <JssRichText field={SubTitle} />
            </div>
            <JssRichText className="desc-content" field={Description} />
          </div>
        </div>
        <div className="trapezoid"></div>
      </div>
    </>
  );
};

const ImageOnly: React.FC<BannerProps> = (props) => {
  const { Banner } = props || {};
  return (
    <div
      className="component-lady-with-approaches m-bg-img-position-left  lg:aspect-[2.3] md:aspect-[1.8] w-full"
      style={{
        backgroundImage: `url(${Banner?.value?.src || '/images/lady311.png'})`,
      }}
    ></div>
  );
};

const TitleWithLink: React.FC<BannerProps> = (props) => {
  const { Title, Description, Banner, Link } = props || {};

  return (
    <>
      <div
        className="component-lady-with-approaches desktop-only aspect-[1.23]"
        style={{
          backgroundImage: `url(${Banner?.value?.src || '/images/lady211.png'})`,
        }}
      >
        <div className="content w-full flex flex-col item-center justify-start">
          <div className="text-overlay">
            <JssRichText field={Title} />
          </div>
          <div className="content-wrapper h-fit">
            <JssRichText className="desc-content" field={Description} />
            {Link?.value?.text && (
              <Button
                id="learnactnow"
                label={Link?.value?.text}
                goToUrl={Link?.value?.href}
                className="button button-green mt-4 mx-4 w-fit"
              />
            )}
          </div>
        </div>
        <div className="trapezoid"></div>
      </div>
      {/* Tablet & mobile */}
      <div className="component-lady-with-approaches tablet-only flex flex-col item-center justify-center">
        <img src={Banner?.value?.src} alt="Banner" />
        <div className="content w-full flex flex-col items-center justify-center">
          <div className="text-overlay lg:text-center w-full px-4 text-center">
            <JssRichText field={Title} />
          </div>
          <JssRichText className="desc-content" field={Description} />
          {Link?.value?.text && (
            <Button
              label={Link?.value?.text}
              goToUrl={Link?.value?.href}
              className="button button-green mt-4 mx-4 w-fit"
            />
          )}
        </div>
        <div className="trapezoid"></div>
      </div>
    </>
  );
};

const Banner: React.FC<RootProps> = (props) => {
  const { Style } = props?.fields;

  const style = Style?.value || 'TitleOnly';

  const BannerComponent = (() => {
    switch (style) {
      case 'TitleOnly':
        return TitleOnly;
      case 'NoLink':
      case 'TitleAndDescription':
        return NoLink;
      case 'ImageOnly':
        return ImageOnly;
      case 'TitleWithLink':
        return TitleWithLink;
      default:
        return TitleOnly; // Fallback to TitleOnly if no match
    }
  })();

  return <BannerComponent {...props.fields} />;
};

export default Banner;
