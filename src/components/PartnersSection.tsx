import React from 'react';
import { Field } from '@sitecore-jss/sitecore-jss-nextjs';
import ExternalLinkModal from './commons/ExternalLinkModal';
import { useAppDispatch, useAppSelector } from 'src/store/hooks';
import { closeModal, openModal } from 'src/store/slices/modalSlice';

interface PartnerLogo {
  jsonValue: {
    value: {
      src: string;
      alt: string;
      width: string;
      height: string;
    };
  };
}

interface PartnerUrl {
  href: string;
  className: string | null;
  target: string;
  text: string | null;
  anchor: string | null;
  linkType: string;
}

interface Partner {
  PartnerLogo: PartnerLogo;
  PartnerUrl: PartnerUrl;
}

interface PartnersSectionProps {
  fields: {
    data: {
      item: {
        Content: Field<string>;
        children: {
          results: Partner[];
        };
      };
      PopupSection?: {
        PopupDescription: Field<string>;
        PopupImage: Field<{ src: string }>;
        PopupTitle: Field<string>;
        ButtonName1: Field<string>;
        ButtonName2: Field<string>;
      };
    };
  };
  className?: string;
}

const PartnersSection: React.FC<PartnersSectionProps> = ({ fields, className = '' }) => {
  const rootData = fields?.data?.item;
  const popupData = fields?.data?.PopupSection;
  const title = rootData?.Content?.value || 'We are Partner with';
  const partners = rootData?.children?.results || [];
  const dispatch = useAppDispatch();
  const { isOpen: isModalOpen, externalUrl } = useAppSelector((state) => state.modal);

  const handleModalClose = () => {
    dispatch(closeModal());
  };

  const handleModalOpen = (url?: string) => {
    dispatch(openModal(url || ''));
  };

  return (
    <>
      <div className={`w-full partners-section ${className}`}>
        <div className="partners-container flex lg:gap-[30px] md:gap-[15px] lg:items-center md:items-left">
          {title && <h3 className="partners-title color-[#144B2D]">{title}</h3>}
          <div className="partners-grid flex flex-row items-center">
            {partners.map((partner, index) => (
              <div key={index} className="partner-item">
                <a
                  target={partner.PartnerUrl?.target || '_blank'}
                  rel="noopener noreferrer"
                  className="partner-link"
                >
                  <img
                    src={partner.PartnerLogo?.jsonValue?.value?.src || ''}
                    alt={partner.PartnerLogo?.jsonValue?.value?.alt || `Partner ${index + 1}`}
                    width={partner.PartnerLogo?.jsonValue?.value?.width}
                    height={partner.PartnerLogo?.jsonValue?.value?.height}
                    className="partner-logo"
                    onError={(e) => {
                      // Fallback for missing images
                      const target = e.target as HTMLImageElement;
                      target.src =
                        'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjgwIiB2aWV3Qm94PSIwIDAgMTIwIDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik02MCA0MEw3MCA1MEw2MCA2MEw1MCA1MEw2MCA0MFoiIGZpbGw9IiNDQ0NDQ0MiLz4KPHRleHQgeD0iNjAiIHk9IjcwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTk5OTk5IiBmb250LXNpemU9IjEwIj5Mb2dvPC90ZXh0Pgo8L3N2Zz4K';
                    }}
                    onClick={() => {
                      handleModalOpen(partner?.PartnerUrl?.href || '');
                    }}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ExternalLinkModal
        show={isModalOpen}
        onHide={handleModalClose}
        popupImage={
          popupData?.PopupImage || {
            value: { src: '/images/leaving-website.png' },
          }
        }
        popupTitle={popupData?.PopupTitle || { value: 'You are leaving this website' }}
        popupDescription={
          popupData?.PopupDescription || {
            value: 'You are about to visit an external website. Do you want to continue?',
          }
        }
        buttonName1={popupData?.ButtonName1 || { value: 'Cancel' }}
        buttonName2={popupData?.ButtonName2 || { value: 'Continue' }}
        externalUrl={externalUrl}
      />
    </>
  );
};

export default PartnersSection;
