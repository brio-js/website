// The gallery of the landing page. The games live in brio-js/playground, which hosts them, their player and the full
// catalog (controls and credits). A new game there needs an entry here and its poster in public/games/<id>/.

export interface GameInfo {
    id: string;
    title: string;
    kind: "2D" | "3D";
    accent: string;
    tagline: { en: string; pt: string };
    /** Engine features the game leans on (shown as chips). */
    features: string[];
}

export const GAMES: GameInfo[] = [
    {
        id: "lumen-vigil",
        title: "Lumen Vigil",
        kind: "2D",
        accent: "#7b6cf0",
        tagline: {
            en: "Survive the night against the horde. Your spells cast themselves; you just keep moving.",
            pt: "Sobreviva à noite contra a horda. Os feitiços se lançam sozinhos; você só precisa continuar se mexendo.",
        },
        features: ["WebGL2", "BrioShader", "Sprite sheets", "Spatial hash", "Web Audio"],
    },
    {
        id: "araucaria-run",
        title: "Araucária Run",
        kind: "3D",
        accent: "#3f8a55",
        tagline: {
            en: "Capibrio is late for the hot spring. Dodge the forest, grab the yuzus.",
            pt: "A Capibrio está atrasada para a fonte termal. Desvie da floresta e pegue as laranjas.",
        },
        features: ["WebGL2", "glTF", "Shadows", "Fog", "Tone mapping"],
    },
    {
        id: "prism-stack",
        title: "Prism Stack",
        kind: "3D",
        accent: "#e0457b",
        tagline: {
            en: "One button. Drop the slab, keep what overlaps, build as high as you dare.",
            pt: "Um botão. Solte a placa, fique com o que sobrepõe e construa o mais alto que conseguir.",
        },
        features: ["WebGL2", "BrioShader", "PBR", "Emissive", "Point lights"],
    },
    {
        id: "comet-garden",
        title: "Comet Garden",
        kind: "2D",
        accent: "#ff48b0",
        tagline: {
            en: "Pull back, let go, and let the planets bend your comet into the flower.",
            pt: "Puxe, solte e deixe os planetas curvarem o seu cometa até a flor.",
        },
        features: ["WebGL2", "BrioShader", "Orthographic camera", "Pointer input", "BrioStorage"],
    },
];
