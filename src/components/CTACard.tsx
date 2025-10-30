import { Field } from '@sitecore-jss/sitecore-jss-nextjs';
import React from 'react';
import ButtonDownload from './commons/ButtonDownload';
import Button from './commons/Button';

interface CTACardProps {
  ButtonLink1: Field<{ href: string }>;
  ButtonLink2: Field<{ href: string }>;
  ButtonName1: Field<string>;
  ButtonName2: Field<string>;
  SubTitle: Field<string>;
  Title: Field<string>;
}

interface RootProps {
  fields: CTACardProps;
}

const CTACard: React.FC<RootProps> = (props) => {
  const { ButtonLink1, ButtonName1, ButtonLink2, ButtonName2, SubTitle, Title } = props?.fields;
  return (
    <div className="component-cta-card w-full ">
      <div className="com-wrapper w-full flex flex-col gap-12 mx-auto">
        <h2 className="card-title">{Title?.value}</h2>
        <p className="card-description">{SubTitle?.value}</p>
        {ButtonName1?.value && (
          <ButtonDownload
            goToUrl={ButtonLink1?.value?.href}
            label={ButtonName1?.value}
            className="button button-green w-fit m-auto"
          />
        )}
        {ButtonName2?.value && (
          <Button
            id="learnactnow"
            goToUrl={ButtonLink2?.value?.href}
            label={ButtonName2?.value}
            className="button button-green w-fit m-auto"
          />
        )}
      </div>
    </div>
  );
};

export default CTACard;
