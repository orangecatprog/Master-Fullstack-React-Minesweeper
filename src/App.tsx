import { GameContainer } from "./game/GameContainer";
import { ModalProvider } from "./shared/context/ModalProvider";

function App() {
    return (
        <ModalProvider>
            <GameContainer />
        </ModalProvider>
    );
}

export default App;
