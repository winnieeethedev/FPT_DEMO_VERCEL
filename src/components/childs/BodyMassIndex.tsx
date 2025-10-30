import React, { memo, useState, useEffect, useCallback } from 'react';
import { RichText } from '@sitecore-jss/sitecore-jss-react';
import Button from '../commons/Button';
import SizeMeasureGuideModal from '../commons/SizeMeasureGuideModal';
import { InputField, BMIRangeList, BMIRangeItem, RootProps } from '../BMICalculator';

const BmiResultMessage = ({ result, ranges }: { result: number; ranges: BMIRangeItem[] }) => {
  // Determine category index and severity based on BMI value
  // Index mapping follows the same order used elsewhere in this component
  // 0: <18.5, 1: <23, 2: <25, 3: <30, 4: >=30
  let index = 0;
  if (result < 18.5) index = 0;
  else if (result < 23) index = 1;
  else if (result < 25) index = 2;
  else if (result < 30) index = 3;
  else index = 4;

  // Map category to a visual status
  // Underweight or overweight are warning; obese is error; healthy range is good
  const status: 'good' | 'warning' | 'error' =
    index === 1 ? 'good' : index === 3 || index === 4 ? 'error' : 'warning';

  const descriptionHtml = ranges[index]?.fields?.BMIResult?.value || '';
  const iconClass =
    status === 'good' ? 'icon-good' : status === 'warning' ? 'icon-warning' : 'icon-error';

  return (
    <div
      className={`bmi-result-message mbg-${status} justify-center items-center`}
      role="status"
      aria-live="polite"
    >
      <span className={iconClass} aria-hidden></span>
      <div className="content text-left">
        {descriptionHtml && <RichText field={{ value: descriptionHtml }} />}
      </div>
    </div>
  );
};

const BMICalculator: React.FC<RootProps> = memo((props) => {
  console.log('BMICalculator props:', props);
  const {
    Height,
    Weight,
    BMISubTitle,
    Title,
    BMIRange,
    BMIButton1,
    BMIButton2,
    TitleBMIRange,
    BMIDescription,
    BMIPopupButtonText,
    Disclaimer,
    BMIPopupContent,
  } = props.fields;

  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<string | number | null>('0.0');
  //const [isCalculating, setIsCalculating] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const openPopup = useCallback(() => {
    setShowSizeGuide(true);
  }, []);

  const closeSizeGuide = useCallback(() => {
    setShowSizeGuide(false);
  }, []);

  const calculateBMI = useCallback(() => {
    if (!height || !weight) {
      setBmi('0.0');
      return;
    }

    try {
      const parsedHeight = parseFloat(height);
      const parsedWeight = parseFloat(weight);

      if (isNaN(parsedHeight) || isNaN(parsedWeight)) {
        return;
      }

      if (parsedHeight <= 0 || parsedWeight <= 0) {
        return;
      }

      const heightInMeters = parsedHeight < 10 ? parsedHeight : parsedHeight / 100;
      const weightInKg = parsedWeight;

      let bmiNum = weightInKg / (heightInMeters * heightInMeters);
      bmiNum = Math.min(bmiNum, 299);
      const calculatedBmi = Number(bmiNum.toFixed(1));
      setBmi(calculatedBmi);

      // No message text needed; visual block will represent the category
    } catch (error) {
      // ignore
    }
  }, [height, weight]);

  useEffect(() => {
    calculateBMI();
  }, [calculateBMI]);

  return (
    <div
      id="bmi-calculator"
      className="bmi-calculator w-full flex flex-col justify-center item-center"
      role="region"
      aria-label="BMI Calculator"
    >
      <div className="top-content w-wrapper flex flex-col justify-center item-center m-auto gap-8 text-center">
        <div>
          <RichText field={BMIDescription} />
        </div>
      </div>
      <div className="w-wrapper w-full flex flex-col justify-center item-center m-auto">
        <div className="f-wrapper w-full flex-1 text-right pt-4">
          <h3 className="f-header text-center pt-8 pb-6">{Title?.value}</h3>
          <p className="guide-text text-center text-white">{BMISubTitle?.value}</p>
          <hr className="line" />
          <div className="controls flex lg:flex-row md:flex-row justify-center item-center color-white lg:py-8 lg:px-10">
            <div className="f-left lg:w-1/2 md:w-1/2 flex flex-col gap-4 justify-center item-center">
              <InputField
                id="height"
                label={Height?.value}
                value={height}
                onChange={setHeight}
                placeholder={Height?.value}
              />
              <InputField
                id="weight"
                label={Weight?.value}
                value={weight}
                onChange={setWeight}
                placeholder={Weight?.value}
              />
              <div className="control flex flex-col justify-start items-left">
                <div className="modal-text" onClick={openPopup}>
                  {BMIPopupButtonText?.value || 'Follow Size Measure Guide'}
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
                  <BmiResultMessage result={bmi} ranges={BMIRange} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="more-concerned w-full my-10 pt-4 gap-8 flex flex-col justify-center items-center text-center">
        <h3>
          {Disclaimer?.value || 'If you are concerned about your results, consult your doctor.'}
        </h3>
        <div className="flex flex-row gap-4 justify-center items-center">
          <Button
            className="w-fit button button-green"
            label={BMIButton1?.value?.text}
            goToUrl={BMIButton1?.value?.href}
          />
          <Button
            label={BMIButton2?.value?.text || 'Talk to Your Doctor'}
            className="button button-green"
            goToUrl={BMIButton2?.value?.href}
          />
        </div>
      </div>
      <div className="bmi-description w-wrapper flex flex-row w-full m-auto">
        <div className="c-right flex-1 flex flex-col lg:pl-4 text-left gap-8">
          <h3>
            <RichText field={TitleBMIRange} />
          </h3>
          <BMIRangeList ranges={BMIRange} />
        </div>
      </div>
      <SizeMeasureGuideModal
        show={showSizeGuide}
        onHide={closeSizeGuide}
        content={BMIPopupContent}
      />
    </div>
  );
});

BMICalculator.displayName = 'BMICalculator';

export default BMICalculator;
