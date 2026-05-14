export type DifficultyKey = "extraEasy" | "easy" | "medium" | "hard" | "impossible" | "custom";

export interface DifficultyPreset {
    label: string;
    width?: number;
    height?: number;
    mines?: number;
}

export const DIFFICULTIES: Record<DifficultyKey, DifficultyPreset> = {
    extraEasy: { label: "Extra Easy", width: 5, height: 5, mines: 3 },
    easy: { label: "Easy", width: 8, height: 8, mines: 10 },
    medium: { label: "Medium", width: 10, height: 10, mines: 15 },
    hard: { label: "Hard", width: 15, height: 15, mines: 40 },
    impossible: { label: "Impossible", width: 20, height: 20, mines: 99 },
    custom: { label: "Custom" },
};

const PRESET_KEYS = ["extraEasy", "easy", "medium", "hard", "impossible"] as const;

export const currentBoardPreset = (boardConfig: { width: number; height: number; mines: number }): DifficultyKey => {
    if (boardConfig.width === 0) return "medium";
    for (const key of PRESET_KEYS) {
        const p = DIFFICULTIES[key] as typeof DIFFICULTIES.extraEasy;
        if (p.width === boardConfig.width && p.height === boardConfig.height && p.mines === boardConfig.mines) {
            return key;
        }
    }
    return "custom";
};

export const isCustomDifficulty = (key: DifficultyKey): key is "custom" => key === "custom";
