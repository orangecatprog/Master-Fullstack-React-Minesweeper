import { useState, type PropsWithChildren } from "react";
import { ModalContext } from "./ModalContext";

export const ModalProvider = ({ children }: PropsWithChildren) => {
    const [isModalOpen, setModalOpen] = useState<boolean | null>(null);

    return (
        <ModalContext.Provider value={{ isModalOpen, setModalOpen }}>
            {children}
        </ModalContext.Provider>
    );
};
