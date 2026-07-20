
import Game from "./components/game";
import {generatorLevel} from "./settings/generatorLevel";

export default function Home() {
    const firstGeneration = generatorLevel(1)
    return (
        <div>
            <main>
                <Game initialLevel={firstGeneration}/>
            </main>
        </div>
    );
}