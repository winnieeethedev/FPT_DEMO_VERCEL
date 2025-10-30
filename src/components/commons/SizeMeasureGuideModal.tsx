import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Field, RichText } from '@sitecore-jss/sitecore-jss-nextjs';

interface SizeMeasureGuideModalProps {
  show: boolean;
  onHide: () => void;
  content?: Field<string>;
}

const SizeMeasureGuideModal: React.FC<SizeMeasureGuideModalProps> = ({ show, onHide, content }) => {
  return (
    <Modal show={show} onHide={onHide} centered className="size-measure-modal modal-lg" size="lg">
      <Modal.Header className="size-measure-modal-header">
        <div className="d-flex justify-content-between align-items-center w-100">
          <Modal.Title className="size-measure-title">Size Measure Guide</Modal.Title>
          <Button
            className="close-btn"
            variant="outline-secondary"
            size="lg"
            onClick={onHide}
            aria-label="Close"
          >
            <img src="/images/svg/close1.svg" alt="Close" className="h-[30px] w-[30px] m-auto" />
          </Button>
        </div>
      </Modal.Header>
      <Modal.Body className="size-measure-modal-body">
        <div className="size-measure-content">{content && <RichText field={content} />}</div>
      </Modal.Body>
    </Modal>
  );
};

export default SizeMeasureGuideModal;
