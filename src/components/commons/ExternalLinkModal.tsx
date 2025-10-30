import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Field, RichText } from '@sitecore-jss/sitecore-jss-nextjs';

interface ExternalLinkModalProps {
  show: boolean;
  onHide: () => void;
  onConfirm?: () => void;
  popupImage?: Field<{ src: string }>;
  popupTitle?: Field<string>;
  popupDescription?: Field<string>;
  buttonName1?: Field<string>;
  buttonName2?: Field<string>;
  externalUrl?: string;
}

const ExternalLinkModal: React.FC<ExternalLinkModalProps> = ({
  show,
  onHide,
  onConfirm,
  popupImage,
  popupTitle,
  popupDescription,
  buttonName1,
  buttonName2,
  externalUrl,
}) => {
  const handleExternalLink = () => {
    console.log('externalUrl: ', externalUrl);
    if (externalUrl) {
      // Check if it's an external URL
      if (externalUrl.startsWith('http://') || externalUrl.startsWith('https://')) {
        // Open external URL in new tab
        window.open(externalUrl, '_blank');
      }
    }
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered className="confirm-modal modal-xl">
      <Modal.Body className="confirm-modal-body w-full flex flex-col gap-4 items-center justify-center">
        <img
          className="car"
          src={popupImage?.value?.src || '/images/leaving-website.png'}
          alt="car"
        />
        <div className="title">
          <RichText field={popupTitle} />
        </div>
        <div className="description">
          <RichText field={popupDescription} />
        </div>
        <div className="actions m-16 flex flex-row gap-12">
          <Button className="cancel" onClick={onHide}>
            {buttonName1?.value}
          </Button>
          <Button className="continue" onClick={externalUrl ? handleExternalLink : onConfirm}>
            {buttonName2?.value}
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default ExternalLinkModal;
