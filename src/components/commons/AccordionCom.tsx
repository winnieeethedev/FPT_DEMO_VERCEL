import React, { useState } from 'react';
import { Accordion, Card } from 'react-bootstrap';
import { RichText as JssRichText } from '@sitecore-jss/sitecore-jss-nextjs';

interface AccordionProps {
  title: string;
  content: string;
}

const AccordionCom: React.FC<AccordionProps> = ({ title, content }) => {
  const [activeKey, setActiveKey] = useState<string | undefined>(undefined);

  const handleToggle = (key: string) => {
    setActiveKey(activeKey === key ? undefined : key);
  };

  return (
    <div className="component-accordion-com">
      <Accordion
        activeKey={activeKey}
        className="accordion-wrapper w-full flex flex-col item-center"
      >
        <Card>
          <Accordion.Toggle
            as={Card.Header}
            eventKey="0"
            className={`accordion-toggle flex flex-row justify-between ${
              activeKey === '0' ? 'active' : ''
            }`}
            onClick={() => handleToggle('0')}
          >
            {title}
            <span className="accordion-icon">
              {activeKey === '0' ? (
                <img src={'images/svg/icons/accordion-collapse-icon.svg'} alt="Collapse Icon" />
              ) : (
                <img src={'images/svg/icons/accordion-expand-icon.svg'} alt="Expand Icon" />
              )}
            </span>
          </Accordion.Toggle>
          <Accordion.Collapse eventKey="0">
            <Card.Body>
              <JssRichText field={{ value: content }} />
            </Card.Body>
          </Accordion.Collapse>
        </Card>
      </Accordion>
    </div>
  );
};

export default AccordionCom;
