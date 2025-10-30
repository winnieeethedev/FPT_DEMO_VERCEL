import React from 'react';
import { Field, RichText as JssRichText } from '@sitecore-jss/sitecore-jss-nextjs';
import Button from './commons/Button';
interface TImage {
  src: string;
}

interface LinkFieldValue {
  text: string;
  anchor: string;
  linktype: string;
  class: string;
  title: string;
  target: string;
  querystring: string;
  id: string;
  href: string;
}

interface LinkField {
  value: LinkFieldValue;
}

interface TwoColumnContentProps {
  fields: {
    ButtonLink1: LinkField;
    ButtonLink2: LinkField;
    ButtonName1: Field<string>;
    ButtonName2: Field<string>;
    Description: Field<string>;
    Description2: Field<string>;
    Image: Field<TImage>;
    StyleBackground: {
      fields: {
        BackgroundColor: Field<string>;
      };
    };
    SubTitle1: Field<string>;
    Subtitle2: Field<string>;
    Title: Field<string>;
    BottomImage: Field<TImage>;
    LeftImage: Field<TImage>;
  };
}

const TwoColumnContent: React.FC<TwoColumnContentProps> = (props) => {
  const {
    Title,
    Description,
    StyleBackground,
    BottomImage,
    ButtonName1,
    ButtonName2,
    ButtonLink1,
    ButtonLink2,
    LeftImage,
  } = props?.fields;

  const bottomBg = BottomImage?.value?.src;

  return (
    <div
      className="md:flex main-container flex flex-col w-full item-center justify-center"
      style={{
        backgroundColor: `${StyleBackground?.fields?.BackgroundColor?.value || '#C6DCD8'}`,
      }}
    >
      <div className="component-two-column-content flex lg:flex-row md:flex-row lg:py-[80px] md:py-[20px]">
        <div className={`c-left flex-1 pr-4`}>
          {/* Left Column Content */}
          <p
            style={{
              color: `${
                StyleBackground?.fields?.BackgroundColor?.value == '#C6DCD8'
                  ? '#144B2D'
                  : '#0F3A85 '
              }`,
            }}
            className={`${
              StyleBackground?.fields?.BackgroundColor?.value == '#C6DCD8' ? 'v1' : 'v2'
            }`}
          >
            {Title?.value}
          </p>
          {LeftImage?.value?.src && (
            <div
              className="man-with-bg"
              style={{
                backgroundImage: `url('${LeftImage?.value?.src}')`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: 'contain',
                backgroundPosition: 'center',
              }}
            ></div>
          )}
        </div>
        <div className="c-right flex-1 lg:pl-4 md:pl-4">
          {/* Right Column Content */}
          <JssRichText className="content" field={Description} />
          <div className="w-fit flex flex-col gap-8">
            {ButtonName1?.value && ButtonLink1?.value?.linktype === 'internal' && (
              <Button
                label={ButtonName1?.value || 'Button'}
                goToUrl={ButtonLink1?.value?.href || '#'}
                className="button button-green"
              />
            )}

            {ButtonName1?.value && ButtonLink1?.value?.linktype === 'external' && (
              <Button
                id="learnactnow"
                label={ButtonName1?.value || 'Button'}
                goToUrl={ButtonLink1?.value?.href || '#'}
                className="button button-green"
              />
            )}

            {ButtonName2?.value && ButtonLink2?.value?.linktype === 'internal' && (
              <Button
                label={ButtonName2?.value || 'Button'}
                goToUrl={ButtonLink2?.value?.href || '#'}
                className="button button-green"
              />
            )}

            {ButtonName2?.value && ButtonLink2?.value?.linktype === 'external' && (
              <Button
                id="learnactnow"
                label={ButtonName2?.value || 'Button'}
                goToUrl={ButtonLink2?.value?.href || '#'}
                className="button button-green"
              />
            )}
          </div>
        </div>
      </div>
      {!!bottomBg && (
        <div
          className="w-full h-[120px]"
          style={{
            backgroundImage: `url('${bottomBg}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'bottom',
            backgroundRepeat: 'no-repeat',
          }}
        ></div>
      )}
    </div>
  );
};

export default TwoColumnContent;
