import React, { memo, useState, useEffect, useCallback } from 'react';
import { RichText } from '@sitecore-jss/sitecore-jss-react';
import Button from '../commons/Button';
import SizeMeasureGuideModal from '../commons/SizeMeasureGuideModal';
import { InputField, BMIRangeList, BMIRangeItem, RootProps } from '../BMICalculator';

const WthResultMessage = ({ index, ranges }: { index: number; ranges: BMIRangeItem[] }) => {
  // Map category to a visual status
  // Underweight or overweight are warning; obese is error; healthy range is good
  const status: 'good' | 'warning' | 'error' =
    index === 0 ? 'good' : index === 2 ? 'error' : 'warning';

  const descriptionHtml = ranges[index]?.fields?.BMIResult?.value || '';
  const iconClass =
    status === 'good' ? 'icon-good' : status === 'warning' ? 'icon-warning' : 'icon-error';

  return (
    <div className={`bmi-result-message mbg-${status}`} role="status" aria-live="polite">
      <span className={iconClass} aria-hidden></span>
      <div className="content text-left">
        {descriptionHtml && <RichText field={{ value: descriptionHtml }} />}
      </div>
    </div>
  );
};

const WaistToHipRatio: React.FC<RootProps> = memo((props) => {
  const {
    WHRHeight,
    WHRWeight,
    WHRSubTitle,
    WHRTitle,
    WHRMaleRange,
    WHRFemaleRange,
    WHRButton1,
    WHRButton2,
    TitleWHRRange,
    WHRDescription,
    WHRPopupButtonText,
    WHRDisclaimer,
    WHRGender,
    WHRPopupContent,
  } = props.fields;

  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<string | number | null>('0.0');
  const [gender, setGender] = useState('male');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [ranges, setRanges] = useState<BMIRangeItem[]>(WHRMaleRange);
  const [msgIndex, setMsgIndex] = useState(-1);

  const calculateWTHRatio = useCallback(() => {
    // Treat left input as waist and right as hip
    if (!height || !weight) {
      setBmi('0.0');
      return;
    }

    try {
      const waist = parseFloat(height);
      const hip = parseFloat(weight);

      if (isNaN(waist) || isNaN(hip)) {
        return;
      }

      if (waist <= 0 || hip <= 0) {
        return;
      }

      // Calculate Waist-to-Hip Ratio
      let ratio = waist / hip;
      // Prevent extreme outputs
      ratio = Math.min(Math.max(ratio, 0), 9.99);
      const calculated = Number(ratio.toFixed(2));
      setBmi(calculated);

      // Determine risk band based on gender
      let index = 0; // 0-good, 1-warning, 2-error
      if (gender === 'male') {
        // male
        if (calculated <= 0.95) index = 0;
        else if (calculated < 1.0) index = 1;
        else index = 2;
      } else {
        // female
        if (calculated <= 0.8) index = 0;
        else if (calculated <= 0.85) index = 1;
        else index = 2;
      }

      // if (gender === 'male') {
      //   setRanges(WHRMaleRange);
      // } else {
      //   setRanges(WHRFemaleRange);
      // }

      setMsgIndex(index);
    } catch (error) {
      console.log('Error calculating WTH ratio:', error);
      setBmi('0.0');
      return;
    }
  }, [height, weight, gender]);

  useEffect(() => {
    calculateWTHRatio();
  }, [calculateWTHRatio]);

  const openPopup = useCallback(() => {
    setShowSizeGuide(true);
  }, []);

  const closeSizeGuide = useCallback(() => {
    setShowSizeGuide(false);
  }, []);

  const handleGenderChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedGender = event.target.value;
    setGender(selectedGender);
    if (selectedGender === 'male') {
      setRanges(WHRMaleRange);
    } else {
      setRanges(WHRFemaleRange);
    }
    calculateWTHRatio();
  }, []);

  return (
    <div
      id="wthr-calculator"
      className="bmi-calculator w-full flex flex-col justify-center item-center"
      role="region"
      aria-label="Waist to Hip Ratio Calculator "
    >
      <div className="top-content w-wrapper flex flex-col justify-center item-center m-auto gap-8 text-center">
        <div>
          <RichText field={WHRDescription} />
        </div>
      </div>
      <div className="w-wrapper w-full flex flex-col justify-center item-center m-auto">
        <div className="f-wrapper w-full flex-1 text-right pt-4">
          <h3 className="f-header text-center pt-8 pb-6">{WHRTitle?.value}</h3>
          <p className="guide-text text-center text-white">{WHRSubTitle?.value}</p>
          <hr className="line" />
          <div className="controls flex lg:flex-row md:flex-row justify-center item-center color-white py-8 px-10">
            <div className="f-left lg:w-1/2 md:w-1/2 flex flex-col gap-4 justify-center item-center">
              <InputField
                id="height"
                label={WHRHeight?.value}
                value={height}
                onChange={setHeight}
                placeholder={WHRHeight?.value}
              />
              <InputField
                id="weight"
                label={WHRWeight?.value}
                value={weight}
                onChange={setWeight}
                placeholder={WHRWeight?.value}
              />
              <div className="control flex flex-col justify-center item-center">
                <div className="modal-text" onClick={openPopup}>
                  {WHRPopupButtonText?.value || 'Follow Size Measure Guide'}
                </div>
              </div>
              <div className="control flex flex-col justify-start items-left mb-2">
                <label className="text-left mb-2" htmlFor="gender">
                  Gender
                </label>
                <div className="flex flex-row items-center gap-6">
                  {WHRGender?.map((genderOption) => (
                    <label
                      key={genderOption.id}
                      className="flex flex-row justify-center items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="gender"
                        value={genderOption.name.toLowerCase()}
                        checked={gender === genderOption.name.toLowerCase()}
                        onChange={handleGenderChange}
                        className="accent-[#fff]"
                        style={{
                          accentColor: '#fff',
                          border: '2px solid #fff',
                          background: 'transparent',
                          height: 'auto',
                          transform: 'scale(1.3)',
                          transformOrigin: 'left center',
                          cursor: 'pointer',
                        }}
                      />
                      <span className="ml-4 text-white">{genderOption.displayName}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="f-right lg:w-1/2 md:w-1/2">
              <div className="result flex flex-col justify-start items-left">
                <p className="text-left mb-4">Results</p>
                <div className="bmi-result w-full text-left" aria-live="polite">
                  {bmi}
                </div>
                {typeof bmi === 'number' && bmi > 0 && (
                  <WthResultMessage index={msgIndex} ranges={ranges} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="more-concerned w-full my-10 pt-4 gap-8 flex flex-col justify-center items-center text-center">
        <h3>
          {WHRDisclaimer?.value || 'If you are concerned about your results, consult your doctor.'}
        </h3>
        <div className="flex flex-row gap-4 justify-center items-center">
          <Button
            className="w-fit py-4 px-12 button button-green"
            label={WHRButton1?.value?.text}
            goToUrl={WHRButton1?.value?.href}
          />
          <Button
            label={WHRButton2?.value?.text || 'Talk to Your Doctor'}
            className="button button-green"
            goToUrl={WHRButton2?.value?.href}
          />
        </div>
      </div>
      <div className="bmi-description w-wrapper flex flex-row w-full m-auto">
        <div className="c-right flex-1 flex flex-col lg:pl-4 text-left gap-8">
          <h3>
            <RichText field={TitleWHRRange} />
          </h3>
          <BMIRangeList ranges={ranges} />
        </div>
      </div>
      <SizeMeasureGuideModal
        show={showSizeGuide}
        onHide={closeSizeGuide}
        content={WHRPopupContent}
      />
    </div>
  );
});

WaistToHipRatio.displayName = 'WaistToHipRatio';

export default WaistToHipRatio;
