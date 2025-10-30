import { Field, RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import React from 'react';
import Button from './commons/Button';

interface ExpertPerspectiveProps {
  ButtonLink1: { value: { href: string } };
  ButtonLink2: { value: { href: string } };
  ButtonName1: Field<string>;
  ButtonName2: Field<string>;
  Description1: Field<string>;
  Description2: Field<string>;
  Disclaimer: Field<string>;
  Image: { value: { src: string } };
  Title: Field<string>;
}

interface RootProps {
  fields: ExpertPerspectiveProps;
}

const ExpertPerspective: React.FC<RootProps> = (props) => {
  const {
    ButtonLink1,
    ButtonLink2,
    ButtonName1,
    ButtonName2,
    Description1,
    Description2,
    Disclaimer,
    Image,
    Title,
  } = props.fields;

  return (
    <div className="component-expert-perspective w-full">
      <div className="q-container flex lg:flex-row md:flex-row mx-auto p-[20px] lg:gap-10 md:gap-2">
        <div className="c-left">
          <h1 className="text-2xl font-bold mb-4">{Title?.value}</h1>
          <img src={Image?.value?.src} alt="Doctor" className="w-full h-auto" />
        </div>
        <div className="c-right">
          <p className="p1">
            <RichText field={Description1} />
          </p>
          <p className="p2">
            <RichText field={Description2} />
          </p>
        </div>
      </div>
      <div className="q-container mx-auto p-[20px]">
        <div className="b-content w-full">
          <h3>
            <RichText field={Disclaimer} />
          </h3>
          <div className="action-container flex flex-col md:flex-row gap-12 justify-center items-center mt-8">
            {ButtonName1?.value && (
              <Button
                className="button button-blue w-fit"
                goToUrl={ButtonLink1?.value}
                label={ButtonName1?.value}
              />
            )}
            {ButtonName2?.value && (
              <Button
                className="button button-blue w-fit"
                goToUrl={ButtonLink2?.value}
                label={ButtonName2?.value}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertPerspective;
