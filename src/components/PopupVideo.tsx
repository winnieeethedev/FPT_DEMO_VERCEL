import React, { useEffect, useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Field } from '@sitecore-jss/sitecore-jss-nextjs';
import { getSiteUnlocked, onSiteUnlock } from './PasswordLayer';
const SHOW_PASSCODE = process.env.NEXT_PUBLIC_SHOW_PASSCODE == 'true' ? true : false;

interface PopupVideoProps {
  fields?: {
    Video: Field<string>;
    Title: Field<string>;
  };
}

const PopupVideo: React.FC<PopupVideoProps> = (props) => {
  const { Video, Title } = props.fields || {};

  const [showModal, setShowModal] = useState(false);

  // Extract URL from anchor tag in Video field
  const extractVideoUrl = (videoField: string): string | null => {
    const urlMatch = videoField.match(/href="([^"]+)"/);
    return urlMatch ? urlMatch[1] : null;
  };

  const videoUrl = Video?.value ? extractVideoUrl(Video.value) : '';

  // Auto-show modal when video URL is available and site is unlocked
  useEffect(() => {
    if (videoUrl) {
      if (getSiteUnlocked() || !SHOW_PASSCODE) {
        setShowModal(true);
      } else {
        // Wait for site to be unlocked before showing modal
        onSiteUnlock(() => {
          setShowModal(true);
        });
      }
    }
  }, [videoUrl]);

  // Only render if we have video content
  if (!videoUrl) {
    return null;
  }

  const handleCloseModal = () => {
    setShowModal(false);
  };

  // Extract video ID from YouTube URL for embedding
  const getYouTubeEmbedUrl = (url: string): string => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11
      ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&rel=0`
      : url;
  };

  return (
    <Modal show={showModal} onHide={handleCloseModal} centered size="lg" className="video-modal">
      <Modal.Header>
        <div className="d-flex justify-content-between align-items-center w-100">
          {Title?.value && <Modal.Title className="modal-title">{Title.value}</Modal.Title>}
          <Button
            className="close-btn"
            variant="outline-secondary"
            size="sm"
            onClick={handleCloseModal}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
            >
              <path
                d="M1.70598 0.988281L0.556641 2.13762L14.3737 15.9547L0.556641 29.7717L1.70598 30.9211L15.523 17.104L29.3401 30.9211L30.4894 29.7717L16.6724 15.9547L30.4894 2.13762L29.3401 0.988281L15.523 14.8053L1.70598 0.988281Z"
                fill="black"
              />
            </svg>
          </Button>
        </div>
      </Modal.Header>
      <Modal.Body className="video-modal-body">
        <div className="video-container">
          <iframe
            src={getYouTubeEmbedUrl(videoUrl || '')}
            title={Title?.value || 'Video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="video-iframe"
          />
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default PopupVideo;
