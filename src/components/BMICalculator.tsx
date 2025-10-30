import React, { useState } from 'react';
import { RichText } from '@sitecore-jss/sitecore-jss-react';
import Nav from 'react-bootstrap/Nav';
import BodyMassIndex from './childs/BodyMassIndex';
import WaistToHipRatio from './childs/WaistToHipRatio';

// BMI Range Item interface
export interface BMIRangeItem {
  id: string;
  url: string;
  name: string;
  displayName: string;
  fields: {
    BMIRange: { value: string };
    BMIDescription: { value: string };
    BMIResult: { value: string };
  };
}

// WHR Range Item interface (reusing BMIRangeItem structure for consistency)
export interface WHRRangeItem {
  id: string;
  url: string;
  name: string;
  displayName: string;
  fields: {
    BMIRange: { value: string };
    BMIDescription: { value: string };
    BMIResult: { value: string };
  };
}

// Gender Item interface
export interface GenderItem {
  id: string;
  url: string;
  name: string;
  displayName: string;
  fields: Record<string, never>;
}

// Button/Link interface
export interface ButtonLink {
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

// Main props interface
export interface RootProps {
  fields: {
    // BMI Calculator fields
    BMIRange: BMIRangeItem[];
    BMIPopupButtonText: { value: string };
    BMIPopupTitle: { value: string };
    BMISubTitle: { value: string };
    Disclaimer: { value: string };
    Height: { value: string };
    Title: { value: string };
    TitleBMIRange: { value: string };
    Weight: { value: string };
    BMIPopupContent: { value: string };
    BMIButton1: { value: ButtonLink };
    BMIButton2: { value: ButtonLink };
    BMITabTitle: { value: string };
    BMIDescription: { value: string };

    // WHR Calculator fields
    WHRDescription: { value: string };
    WHRTitle: { value: string };
    WHRSubTitle: { value: string };
    WHRHeight: { value: string };
    WHRWeight: { value: string };
    WHRPopupButtonText: { value: string };
    WHRPopupTitle: { value: string };
    WHRPopupContent: { value: string };
    WHRGender: GenderItem[];
    WHRDisclaimer: { value: string };
    WHRButton1: { value: ButtonLink };
    WHRButton2: { value: ButtonLink };
    TitleWHRRange: { value: string };
    WHRRange: WHRRangeItem[];
    WHRFemaleRange: WHRRangeItem[];
    WHRMaleRange: WHRRangeItem[];
    WHRTabTitle: { value: string };
    MainTitle: { value: string };
  };
}

export interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export const InputField = ({ id, label, value, onChange, placeholder }: InputFieldProps) => (
  <div className="control flex flex-col">
    <label className="text-left" htmlFor={id}>
      {label}
    </label>
    <input
      className="px-4"
      type="number"
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      min="0"
      step="0.1"
    />
  </div>
);

InputField.displayName = 'InputField';

export const BMIRangeList = ({ ranges }: { ranges: BMIRangeItem[] }) => (
  <div className="bmi-detail w-full flex flex-col gap-2">
    {ranges?.map((range) => (
      <React.Fragment key={range.id}>
        <div className="bmi-detail-header flex flex-row justify-center items-center gap-4">
          <h4 className="text-left w-[28%] font-bold">{range?.fields?.BMIRange?.value}</h4>
          <div className="text-left w-[72%]">
            <RichText field={range.fields.BMIDescription} />
          </div>
        </div>
        <hr className="w-full" />
      </React.Fragment>
    ))}
  </div>
);

BMIRangeList.displayName = 'BMIRangeList';

const BMICalculator: React.FC<RootProps> = (props) => {
  const [activeTab, setActiveTab] = useState('bmi');

  return (
    <div
      id="bmi-calculator"
      className="calculators w-full flex flex-col justify-center item-center"
      role="region"
      aria-label="BMI Calculator"
    >
      <div className="w-wrapper w-full flex justify-center item-center m-auto">
        <h3 className="top-title text-center pt-8 pb-6">
          {props.fields.MainTitle?.value || 'Are you living with obesity?'}
        </h3>
      </div>
      <div className="w-wrapper flex flex-col justify-center item-center m-auto">
        <Nav
          variant="tabs"
          activeKey={activeTab}
          onSelect={(selectedKey) => setActiveTab(selectedKey || 'bmi')}
          className="bmi-tabs mx-auto w-fit justify-center item-center"
          justify
        >
          <Nav.Item>
            <Nav.Link eventKey="bmi">
              {props.fields.BMITabTitle?.value || 'Body Mass Index'}
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="whr">
              {props.fields.WHRTabTitle?.value || 'Waist to Hip Ratio'}
            </Nav.Link>
          </Nav.Item>
        </Nav>

        <div className="tab-content">
          {activeTab === 'bmi' && <BodyMassIndex {...props} />}
          {activeTab === 'whr' && <WaistToHipRatio {...props} />}
        </div>
      </div>
    </div>
  );
};

BMICalculator.displayName = 'BMICalculator';

export default BMICalculator;
