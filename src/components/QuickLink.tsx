import React from 'react';
import Button from './commons/Button';
import { Field } from '@sitecore-jss/sitecore-jss-nextjs';

interface QuickLinkProps {
  ButtonLink: {
    value: {
      href: string;
      text: string;
    };
  };
  Title: Field<string>;
}

interface RootProps {
  fields: QuickLinkProps;
}

const QuickLink: React.FC<RootProps> = (props) => {
  const { ButtonLink, Title } = props.fields;
  return (
    <div className="quick-link w-full p-[20px] flex item-center justify-center bg-[#144B2D] ">
      <div className="quick-link-title flex items-center justify-center">{Title?.value}</div>
      <Button
        label={ButtonLink?.value?.text || 'BMI Calculator'}
        goToUrl={ButtonLink?.value?.href || '#'}
        className="quick-link-button px-4 py-2 rounded-[12px]"
      />
    </div>
  );
};

export default QuickLink;
