import { useAppDispatch } from 'src/store/hooks';
import { openModal } from 'src/store/slices/modalSlice';

export const useExternalLinkModal = () => {
  const dispatch = useAppDispatch();

  const showModal = (externalUrl?: string) => {
    dispatch(openModal(externalUrl));
  };

  return { showModal };
};
