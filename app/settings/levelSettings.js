const animations = ['jump', 'swing', 'blinking'];
const emptyAnimation = "square";

export const levelsSettings = {
    increaseOffset: 3,
    getAnimations(level) {
        return level < 3 ? [emptyAnimation] : animations;
    },
    getRange(level) {
        level = Math.min(level, level <= 6 ? 3 : 4);

        let min = 10 ** (level - 1)
        let max = 10 ** (level)

        return {
            min,
            max
        }
    }
}