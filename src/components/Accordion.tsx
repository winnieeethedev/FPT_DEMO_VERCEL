import React, { useState, useEffect } from 'react';
import { Accordion, Card } from 'react-bootstrap';
import { Field, RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import ExternalLinkModal from './commons/ExternalLinkModal';

interface AccordionProps {
  fields: {
    Title: Field<string>;
    Description: Field<string>;
    BackgroundColor: Field<string>;
    ButtonName1: Field<string>;
    ButtonName2: Field<string>;
    PopupDescription: Field<string>;
    PopupImage: Field<{ src: string }>;
    PopupTitle: Field<string>;
  };
}

const AccordionCom: React.FC<AccordionProps> = (props) => {
  const {
    Title,
    Description,
    BackgroundColor,
    ButtonName1,
    ButtonName2,
    PopupDescription,
    PopupImage,
    PopupTitle,
  } = props.fields || {};

  const [activeKey, setActiveKey] = useState<string | undefined>(undefined);
  const [showModal, setShowModal] = useState(false);
  const [targetHref, setTargetHref] = useState<string | null>(null);

  const handleToggle = (key: string) => {
    setActiveKey(activeKey === key ? undefined : key);
  };

  const handleConfirmNavigation = () => {
    if (targetHref) {
      window.location.href = targetHref; // Navigate to the stored href
    }
    setShowModal(false); // Close the modal
  };

  const handleCloseModal = () => {
    setShowModal(false); // Close the modal without navigating
  };

  const handleContainerClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement;

    // Check if the clicked element is an <a> tag
    if (target.tagName === 'A') {
      event.preventDefault(); // Prevent default navigation
      const href = target.getAttribute('href');
      setTargetHref(href); // Store the href of the clicked link
      setShowModal(true); // Show the confirmation modal
    }
  };

  useEffect(() => {
    const container = document.querySelector('.accordion-content');
    container?.addEventListener('click', handleContainerClick);

    return () => {
      container?.removeEventListener('click', handleContainerClick);
    };
  }, []);

  return (
    <div
      className="component-accordion-com w-full flex flex-row justify-center item-center relative"
      style={{
        backgroundColor: `${BackgroundColor?.value || '#99BFE5'}`,
      }}
    >
      <div className="accordion-wrapper lg:w-[50%]">
        <Accordion activeKey={activeKey}>
          <Card>
            <Accordion.Toggle
              as={Card.Header}
              eventKey="0"
              className={`accordion-toggle w-full flex flex-row justify-between cursor-pointer ${
                activeKey === '0' ? 'active' : ''
              }`}
              onClick={() => handleToggle('0')}
            >
              {Title?.value}
              <span className="accordion-icon">
                {activeKey === '0' ? (
                  <img src={'/images/svg/icons/accordion-collapse-icon.svg'} alt="Collapse Icon" />
                ) : (
                  <img src={'/images/svg/icons/accordion-expand-icon.svg'} alt="Expand Icon" />
                )}
              </span>
            </Accordion.Toggle>
            <Accordion.Collapse eventKey="0">
              <Card.Body className="accordion-content">
                <RichText field={Description} className="px-6" />
              </Card.Body>
            </Accordion.Collapse>
          </Card>
        </Accordion>
      </div>
      {/* Confirmation Modal */}
      <ExternalLinkModal
        show={showModal}
        onHide={handleCloseModal}
        onConfirm={handleConfirmNavigation}
        popupImage={PopupImage}
        popupTitle={PopupTitle}
        popupDescription={PopupDescription}
        buttonName1={ButtonName1}
        buttonName2={ButtonName2}
      />
    </div>
  );
};

export default AccordionCom;
