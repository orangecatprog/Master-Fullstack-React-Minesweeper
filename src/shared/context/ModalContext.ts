import { createContext, useContext } from "react";

export const ModalContext = createContext<{
    isModalOpen: boolean | null;
    setModalOpen: (isOpen: boolean) => void;
}>({
    isModalOpen: null,
    setModalOpen: () => {},
});

export const useModal = () => {
    const { isModalOpen, setModalOpen } = useContext(ModalContext);

    return { isModalOpen, setModalOpen };
};
