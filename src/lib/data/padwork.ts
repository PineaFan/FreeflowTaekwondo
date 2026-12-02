import { type BeltKey } from "./belts";

type PadworkRoutine = {
    startingPosition: string;
    moves: string[];
    note?: string;
    isFreestyle: boolean;
}

const guardingBlockStartPosition = "Start in [guarding block](technique://guarding-block)."

export const padwork: Partial<Record<BeltKey, PadworkRoutine>> = {
    "white-junior": {
        startingPosition: guardingBlockStartPosition,
        moves: ["Perform a [double punch](technique://punch?type=double) on the pad."],
        note: "Perform 5 on each side.",
        isFreestyle: false
    },
    "purple-junior": {
        startingPosition: guardingBlockStartPosition,
        moves: [
            "Perform a [double punch](technique://punch?type=double)",
            "Followed by a [45 kick](technique://TODO"
        ],
        note: "Perform 5 on each side.",
        isFreestyle: true
    },
    "orange-junior": {
        startingPosition: guardingBlockStartPosition,
        moves: ["Perform a [side piercing kick](technique://side-piercing-kick) off the front leg."],
        note: "Perform 5 on each side.",
        isFreestyle: true
    },
    "white-senior": {
        startingPosition: guardingBlockStartPosition,
        moves: ["Perform a [double punch](technique://punch?type=double) on the pad."],
        note: "Perform 5 on each side.",
        isFreestyle: false
    },
    "yellow-stripe": {
        startingPosition: guardingBlockStartPosition,
        moves: [
            "Perform a [sliding](special://sliding) [double punch](technique://punch?type=double)",
            "Followed by a [sliding](special://sliding) [double punch](technique://punch?type=double) backwards"
        ],
        isFreestyle: false
    },
    "yellow-belt": {
        startingPosition: guardingBlockStartPosition,
        moves: ["Perform a [sliding](special://sliding) [double side kick](technique://side-piercing-kick?type=double)"],
        isFreestyle: false
    },
    "green-stripe": {
        startingPosition: guardingBlockStartPosition,
        moves: [
            "Perform a [double side kick](technique://side-piercing-kick?type=double)",
            "Followed by a [double punch](technique://punch?type=double)"
        ],
        isFreestyle: false
    },
    "green-belt": {
        startingPosition: guardingBlockStartPosition,
        moves: [
            "Perform a [backfist](technique://backfist)",
            "Followed by a [reverse](special://reverse) [knifehand](technique://knifehand-strike?section=middle)",
            "Then a [45 kick](technique://TODO)"
        ],
        note: "The kick can be performed going forwards or backwards. The padholder will decide by moving in that direction.",
        isFreestyle: true
    },
    "blue-stripe": {
        startingPosition: guardingBlockStartPosition,
        moves: [
            "Perform a [45 kick](technique://TODO) off the back leg",
            "Followed by a [reverse](special://reverse) [punch](technique://punch), stepping back at 90° to the left"
        ],
        isFreestyle: true
    },
    "blue-belt": {
        startingPosition: guardingBlockStartPosition,
        moves: [
            "Perform a [double step 45 kick](technique://TODO)",
            "Followed by a [back kick](technique://back-kick)",
            "Then a [jumping](special://jumping) [double punch](technique://punch?type=double)"
        ],
        isFreestyle: true
    },
    "red-stripe": {
        startingPosition: guardingBlockStartPosition,
        moves: [
            "Perform a [double punch](technique://punch?type=double)",
            "Followed by a [45 kick](technique://TODO)",
            "Land with the same foot behind to perform a [reverse turning kick](technique://reverse-turning-kick)"
        ],
        isFreestyle: true
    },
    "red-belt": {
        startingPosition: guardingBlockStartPosition,
        moves: [
            "Perform a [45 kick](technique://TODO) off the front or back leg, depending on which side is open. If the pad holder steps forwards on their right foot, attack their left side.",
            "Following this, the pad holder will hold up the pad for a [reverse turning kick](technique://reverse-turning-kick). Adjust your stance if necessary to kick the pad on the correct side."
        ],
        isFreestyle: true
    }
}
