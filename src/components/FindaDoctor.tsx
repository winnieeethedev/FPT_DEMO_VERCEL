import React, { useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Field, RichText } from '@sitecore-jss/sitecore-jss-nextjs';
import Button from './commons/Button';
import ExternalLinkModal from './commons/ExternalLinkModal';

interface FindaDoctorProps {
  fields: {
    data: {
      item: {
        Title: Field<string>;
        Description: Field<string>;
        PopupDescription: Field<string>;
        PopupImage: Field<{ src: string }>;
        PopupTitle: Field<string>;
        ButtonName1: Field<string>;
        ButtonName2: Field<string>;
        children: {
          results: Array<{
            Logo: {
              jsonValue: {
                value: {
                  src: string;
                  alt: string;
                  width?: string;
                  height?: string;
                };
              };
            };
            Url: {
              href: string;
              className: string | null;
              target: string;
              text: string;
              anchor: string | null;
              linkType: string;
            };
          }>;
        };
      };
    };
  };
}

// Helper to extract href and text from Url object
function getUrlInfo(urlObj: {
  href: string;
  className: string | null;
  target: string;
  text: string;
  anchor: string | null;
  linkType: string;
}): { href: string; text: string } {
  return {
    href: urlObj.href || '#',
    text: urlObj.text || 'Visit',
  };
}

const FindaDoctor: React.FC<FindaDoctorProps> = (props) => {
  console.log('FindaDoctor', props);
  const {
    Title,
    Description,
    PopupDescription,
    PopupImage,
    PopupTitle,
    ButtonName1,
    ButtonName2,
    children,
  } = props?.fields?.data?.item;

  const [showModal, setShowModal] = useState(false);
  const [targetHref, setTargetHref] = useState<string | null>(null);

  const handleButtonClick = (href: string) => {
    // Check if it's an external link
    if (href.startsWith('http://') || href.startsWith('https://')) {
      setTargetHref(href);
      setShowModal(true);
    } else {
      // For internal links, let the Button component handle navigation normally
      return;
    }
  };

  const handleConfirmNavigation = () => {
    if (targetHref) {
      window.location.href = targetHref;
    }
    setShowModal(false);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div className="finda-doctor-bg w-full">
      <Container className="py-4">
        <h1 className="finda-doctor-title">{Title.value}</h1>
        <div className="finda-doctor-subtitle">
          <RichText field={Description} />
        </div>
        <Row className="justify-content-center g-3">
          {children.results.map((child, idx) => {
            const logo = child.Logo.jsonValue.value;
            const link = getUrlInfo(child.Url);
            return (
              <Col key={idx} xs={12} sm={6} md={4} lg={4} className="d-flex justify-content-center">
                <Card className="finda-doctor-card">
                  <Card.Body className="finda-doctor-card-body">
                    {logo.src && (
                      <div className="finda-doctor-logo">
                        <img
                          src={logo.src}
                          alt={logo.alt || 'Doctor logo'}
                          width={logo.width || '400'}
                          height={logo.height || '152'}
                        />
                      </div>
                    )}

                    <Button
                      goToUrl={link.href.startsWith('http') ? undefined : link.href}
                      label={link.text}
                      className="button button-green w-[180px]"
                      onClick={() => handleButtonClick(link.href)}
                    />
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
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

export default FindaDoctor;
