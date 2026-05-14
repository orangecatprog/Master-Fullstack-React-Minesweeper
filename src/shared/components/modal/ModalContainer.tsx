import { useEffect, useRef, type PropsWithChildren } from "react";
import { createPortal } from "react-dom";
import { useModal } from "../../context/ModalContext";

export const ModalContainer = ({ children }: PropsWithChildren) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const { isModalOpen, setModalOpen } = useModal();

    const closeModal = () => {setModalOpen(false)};

    const handleContentClick = (event: React.MouseEvent<HTMLDivElement>) => {
        event.stopPropagation();
    };

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setModalOpen(false);
            }
        };

        if (isModalOpen) {
            document.addEventListener("keydown", handleEsc);
        }

        return () => {
            document.removeEventListener("keydown", handleEsc);
        };
    }, [isModalOpen, setModalOpen]);

    if (!isModalOpen) return null;

    const modalRoot = document.getElementById("modal-root");
    if (!modalRoot) return null;

    return createPortal(
        <div className="overlay" onClick={closeModal}>
            <div className="modal" onClick={handleContentClick} ref={modalRef}>
                <button className="close-button" onClick={closeModal}>
                    Cerrar
                </button>
                {children}
            </div>
        </div>,
        modalRoot,
    );
};
