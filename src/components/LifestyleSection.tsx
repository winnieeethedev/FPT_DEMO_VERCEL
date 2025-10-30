import { Field, LinkField, RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import React from 'react';
import Button from './commons/Button';

interface LifestyleSectionProps {
  Title: Field<string>;
  BottomImage: {
    value: {
      src: string; // URL of the image
      alt: string; // Alt text for the image
      width: string; // Width of the image
      height: string; // Height of the image
    };
  };
  HabitImage1: {
    value: {
      src: string; // URL of the image
      alt: string; // Alt text for the image
      width: string; // Width of the image
      height: string; // Height of the image
    };
  };
  HabitTitle1: Field<string>;
  HabitImage2: {
    value: {
      src: string; // URL of the image
      alt: string; // Alt text for the image
      width: string; // Width of the image
      height: string; // Height of the image
    };
  };
  HabitTitle2: Field<string>;
  HabitDescription1: Field<string>;
  HabitDescription2: Field<string>;
  MedicalImage1: {
    value: {
      src: string; // URL of the image
      alt: string; // Alt text for the image
      width: string; // Width of the image
      height: string; // Height of the image
    };
  };
  MedicalTitle1: Field<string>;
  MedicalDescription1: Field<string>;
  MedicalImage2: {
    value: {
      src: string; // URL of the image
      alt: string; // Alt text for the image
      width: string; // Width of the image
      height: string; // Height of the image
    };
  };
  MedicalTitle2: Field<string>;
  MedicalDescription2: Field<string>;
  ButtonText: Field<string>;
  ButtonLink: LinkField;
}

interface RootProps {
  fields: LifestyleSectionProps;
}

const LifestyleSection: React.FC<RootProps> = (props) => {
  const {
    Title,
    BottomImage,
    HabitImage1,
    HabitTitle1,
    HabitImage2,
    HabitTitle2,
    HabitDescription1,
    HabitDescription2,
    MedicalImage1,
    MedicalTitle1,
    MedicalDescription1,
    MedicalImage2,
    MedicalTitle2,
    MedicalDescription2,
    ButtonText,
    ButtonLink,
  } = props?.fields;

  return (
    <div className="lifestyle-changes w-full flex flex-col item-center">
      <h3 className="text-header">{Title?.value}</h3>
      <div className="w-wrapper w-full m-4 flex lg:flex-row md:flex-row justify-start item-center mx-auto gap-8">
        <div className="c-left flex-1 pr-8 pl-24 py-4 flex flex-col item-center">
          {/* Left Column Content */}
          <div className="img-wrapper mx-auto flex flex-row item-center justify-center">
            <img
              className="m-auto"
              src={HabitImage1?.value?.src || '/images/apple.png'}
              alt="Eating for wellness"
            />
          </div>
          <h5 className="w-full m-8">{HabitTitle1?.value}</h5>
          <p>
            <RichText field={HabitDescription1} />
          </p>
        </div>
        <div className="c-right flex-1 lg:pr-24 pl-8 py-4 flex flex-col item-center">
          {/* Right Column Content */}
          <div className="img-wrapper mx-auto flex flex-row item-center justify-center">
            <img className="m-auto" src={HabitImage2?.value?.src} alt={HabitTitle2?.value} />
          </div>
          <h5 className="w-full m-8">{HabitTitle2?.value}</h5>
          <div>
            <RichText field={HabitDescription2} />
          </div>
        </div>
      </div>
      <div className="more-wrapper lg:p-4 w-full flex flex-col justify-start item-center mx-auto mt-24">
        <div className="item-left flex-1 pr-8 py-4 flex lg:flex-row md:flex-row lg:gap-40 md:gap-20 justify-start">
          <div className="w-fit">
            {/* <img className="mx-auto" src="/images/svg/docs.svg" alt="Eating for wellness" /> */}
            <img
              className="mx-auto"
              src={MedicalImage1?.value?.src || '/images/svg/docs.svg'}
              alt={MedicalTitle1?.value}
            />
          </div>
          <div className="cc-wrapper mx-auto flex-1 item-center justify-center">
            <h5 className="w-full pb-4">
              <RichText field={MedicalTitle1} />
            </h5>
            <p className="mr-40">
              <RichText field={MedicalDescription1} />
            </p>
          </div>
        </div>
        <div className="item-right flex-1 pr-8 py-4 flex lg:flex-row md:flex-row lg:gap-40 md:gap-20 ">
          <div className="w-fit">
            {/* <img className="m-auto" src="/images/svg/hospital.svg" alt="Eating for wellness" /> */}
            <img
              className="m-auto"
              src={MedicalImage2?.value?.src || '/images/svg/hospital.svg'}
              alt={MedicalTitle2?.value}
            />
          </div>
          <div className="cc-wrapper mx-auto flex-1 item-center justify-center">
            <h5 className="w-full pb-4">
              <RichText field={MedicalTitle2} />
            </h5>
            <p className="mr-40">
              <RichText field={MedicalDescription2} />
            </p>
          </div>
        </div>
      </div>
      <div className="more-wrapper lg:p-4 w-full flex justify-center item-center mx-auto mt-24">
        <Button
          label={ButtonText?.value}
          className="button button-yellow w-fit"
          textColor="green"
          goToUrl={ButtonLink?.value?.href}
        ></Button>
      </div>
      <div className="h-[150px] w-full relative">
        <div
          className="bottom-bg flex-1 w-full"
          style={{
            backgroundImage: `url(${BottomImage?.value?.src})`,
          }}
        ></div>
      </div>
    </div>
  );
};

export default LifestyleSection;
