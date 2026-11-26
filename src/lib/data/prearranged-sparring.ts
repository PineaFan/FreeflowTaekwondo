export type SparringMove = {
    type: "attack" | "defence" | "counter";
    move: string;
    timestamp?: [number, number];
};

type SparringRoutineBase = {
    name: string;
    type: "one-step" | "two-step" | "three-step";
    measure: string;
    start: string;
    sequence: SparringMove[];
};

export type SparringRoutine =
    | (SparringRoutineBase & {
          video?: never;
          source?: never;
      })
    | (SparringRoutineBase & {
          video: string;
          source: keyof typeof videoAttribution;
      });

// export const oldPrearrangedSparring = {
//     "1-step-standard": {
//         name: "1 Step - 3 step attacks and defences",
//         type: "one-step",
//         measure: "None, choose the correct distance for the attack.",
//         attack: { description: "All 1-6 attacks from 3 step sparring", moves: [] },
//         defence: { description: "All 1-6 defences and counters from 3 step sparring", moves: [] }
//     },
//     "1-step-traditional": {
//         name: "1 Step - 3 step attacks, traditional defences",
//         type: "one-step",
//         measure: "None, choose the correct distance for the attack.",
//         attack: { description: "All 1-6 attacks from 3 step sparring", moves: [] },
//         defence: {
//             description:
//                 "Any traditional Taekwondo defence and counter. You cannot use the standard 3 step techniques for a given attack",
//             moves: []
//         }
//     },
//     "1-step-freestyle": {
//         name: "1 Step - Walking stance punch, freestyle defence",
//         type: "one-step",
//         measure: "None, choose the correct distance for the attack.",
//         attack: {
//             description: "Walking stance, middle section punch",
//             moves: [
//                 {
//                     technique: "middlePunch",
//                     stance: "walking",
//                     stanceSide: "right",
//                     side: "right"
//                 },
//                 {
//                     technique: "middlePunch",
//                     stance: "walking",
//                     stanceSide: "left",
//                     side: "left"
//                 }
//             ]
//         },
//         defence: { description: "Any Taekwondo defence and counter", moves: [] }
//     },
//     "1-step-hook": {
//         name: "1 Step - Walking stance hook punch, freestyle defence",
//         type: "one-step",
//         measure: "None, choose the correct distance for the attack.",
//         attack: {
//             description: "Walking stance, middle section hook punch",
//             moves: [
//                 {
//                     technique: "hookPunch",
//                     stance: "walking",
//                     stanceSide: "left",
//                     side: "right"
//                 },
//                 {
//                     technique: "hookPunch",
//                     stance: "walking",
//                     stanceSide: "right",
//                     side: "left"
//                 }
//             ]
//         },
//         defence: { description: "Any Taekwondo defence and counter", moves: [] }
//     }
// } satisfies Record<string, SparringRoutine>;

const FPS30 = 1 / 30;

const measures = {
    footToFoot: "Right foot outside opponent's left foot, heel to toe.",
    heelToHeel: "Right foot outside opponent's left foot, heels overlapping.",
    center: "Right foot between opponent's feet, heel to toe.",
    inside: "Right foot inside opponent's feet, close to the opponent's left foot.",
    none: "None, choose the correct distance for the attack."
} as const;
const readyPosition = {
    stepBackLowBlock: "Step back into a [walking stance](stance://walking-stance) [low block](technique://low-block).",
    stepBackLGuard:
        "Step back into an [L-stance](stance://l-stance) [guarding block](technique://middle-guarding-block)."
} as const;

export const videoAttribution = {
    essingtonTaekwondo: {
        name: "Essington Taekwondo",
        url: "https://www.youtube.com/@essingtontaekwon-do8391"
    }
} as const;


export const prearrangedSparring = {
    "3-step-1": {
        name: "3 Step #1",
        type: "three-step",
        measure: measures.footToFoot,
        start: readyPosition.stepBackLowBlock,
        video: "https://videos.freeflowtaekwondo.com/prearranged-sparring/3-step-1.mp4",
        source: "essingtonTaekwondo",
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [walking stance](stance://walking-stance?side=right) [middle punch](technique://punch?section=middle) with the right hand.",
                timestamp: [9 * FPS30, 51 * FPS30]
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) and perform a [middle block](technique://inner-forearm-block?section=middle) with the left arm.",
                timestamp: [9 * FPS30, 51 * FPS30]
            },
            {
                type: "attack",
                move: "Stepping forwards on your left leg, perform a [walking stance](stance://walking-stance?side=left) [middle punch](technique://punch?section=middle) with the left hand.",
                timestamp: [52 * FPS30, 93 * FPS30]
            },
            {
                type: "defence",
                move: "Step back on your left leg into a [walking stance](stance://walking-stance?side=right) and perform a [middle block](technique://inner-forearm-block?section=middle) with the right arm.",
                timestamp: [52 * FPS30, 93 * FPS30]
            },
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [walking stance](stance://walking-stance?side=right) [middle punch](technique://punch?section=middle) with the right hand.",
                timestamp: [94 * FPS30, 139 * FPS30]
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) and perform a [middle block](technique://inner-forearm-block?section=middle) with the left arm.",
                timestamp: [94 * FPS30, 139 * FPS30]
            },
            {
                type: "counter",
                move: "Without stepping, perform a [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the right hand.",
                timestamp: [140 * FPS30, 165 * FPS30]
            }
        ]
    },
    "3-step-2": {
        name: "3 Step #2",
        type: "three-step",
        measure: measures.heelToHeel,
        start: readyPosition.stepBackLowBlock,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [walking stance](stance://walking-stance?side=right) [high punch](technique://punch?section=high)."
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) and perform a [rising block](technique://outer-forearm-block?section=high) with the left arm."
            },
            {
                type: "attack",
                move: "Stepping forwards on your left leg, perform a [walking stance](stance://walking-stance?side=left) [high punch](technique://punch?section=high) with the left hand."
            },
            {
                type: "defence",
                move: "Step back on your left leg into a [walking stance](stance://walking-stance?side=right) and perform a [rising block](technique://outer-forearm-block?section=high) with the right arm."
            },
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [walking stance](stance://walking-stance?side=right) [high punch](technique://punch?section=high) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) and perform a [rising block](technique://outer-forearm-block?section=high) with the left arm."
            },
            {
                type: "counter",
                move: "Without stepping, perform a [reverse](special://reverse) [high open-fist strike](technique://open-fist-strike?section=high)."
            }
        ]
    },
    "3-step-3": {
        name: "3 Step #3",
        type: "three-step",
        measure: measures.center,
        start: readyPosition.stepBackLowBlock,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform an [L-stance](stance://l-stance?side=left) [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your left leg into an [L-stance](stance://l-stance?side=left) and perform a [twin forearm block](technique://twin-forearm-block?side=right) to the outside."
            },
            {
                type: "attack",
                move: "Stepping forwards on your left leg, perform an [L-stance](stance://l-stance?side=right) [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the left hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into an [L-stance](stance://l-stance?side=right) and perform a [twin forearm block](technique://twin-forearm-block?side=left) to the outside."
            },
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform an [L-stance](stance://l-stance?side=left) [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your left leg into an [L-stance](stance://l-stance?side=left) and perform a [twin forearm block](technique://twin-forearm-block?side=right) to the outside."
            },
            {
                type: "counter",
                move: "Without stepping, perform an [L-stance](stance://l-stance?side=left) [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the right hand to the ribs."
            }
        ]
    },
    "3-step-4": {
        name: "3 Step #4",
        type: "three-step",
        measure: measures.inside,
        start: readyPosition.stepBackLowBlock,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform an [L-stance](stance://l-stance?side=left) [middle knifehand strike](technique://knifehand-strike?section=middle) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into an [L-stance](stance://l-stance?side=right) and perform a [middle inward outer forearm block](technique://inward-outer-forearm-block?section=middle) with the right arm."
            },
            {
                type: "attack",
                move: "Stepping forwards on your left leg, perform an [L-stance](stance://l-stance?side=right) [middle knifehand strike](technique://knifehand-strike?section=middle) with the left hand."
            },
            {
                type: "defence",
                move: "Step back on your left leg into an [L-stance](stance://l-stance?side=left) and perform a [middle inward outer forearm block](technique://inward-outer-forearm-block?section=middle) with the left arm."
            },
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform an [L-stance](stance://l-stance?side=left) [middle knifehand strike](technique://knifehand-strike?section=middle) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into an [L-stance](stance://l-stance?side=right) and perform a [middle inward outer forearm block](technique://inward-outer-forearm-block?section=middle) with the right arm."
            },
            {
                type: "counter",
                move: "With your front leg, perform a [front snap kick](technique://front-snap-kick?section=middle), stepping back into a [guarding block](technique://guarding-block)."
            }
        ]
    },
    "3-step-5": {
        name: "3 Step #5",
        type: "three-step",
        measure: measures.heelToHeel,
        start: readyPosition.stepBackLowBlock,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [walking stance](stance://walking-stance?side=right) [high punch](technique://punch?section=high) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) and perform a [high inner forearm block](technique://inner-forearm-block?section=high) with the left arm."
            },
            {
                type: "attack",
                move: "Stepping forwards on your left leg, perform a [walking stance](stance://walking-stance?side=left) [high punch](technique://punch?section=high) with the left hand."
            },
            {
                type: "defence",
                move: "Step back on your left leg into a [walking stance](stance://walking-stance?side=right) and perform a [high inner forearm block](technique://inner-forearm-block?section=high) with the right arm."
            },
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [walking stance](stance://walking-stance?side=right) [high punch](technique://punch?section=high) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) and perform a [high inner forearm block](technique://inner-forearm-block?section=high) with the left arm."
            },
            {
                type: "counter",
                move: "Without stepping, perform a [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the right hand, stepping back into [guarding block](technique://guarding-block)."
            }
        ]
    },
    "3-step-6": {
        name: "3 Step #6",
        type: "three-step",
        measure: measures.footToFoot,
        start: readyPosition.stepBackLowBlock,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform an [L-stance](stance://l-stance?side=left) [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into an [L-stance](stance://l-stance?side=right) and perform a [middle knifehand guarding block](technique://knifehand-guarding-block?section=middle)."
            },
            {
                type: "attack",
                move: "Stepping forwards on your left leg, perform an [L-stance](stance://l-stance?side=right) [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the left hand."
            },
            {
                type: "defence",
                move: "Step back on your left leg into an [L-stance](stance://l-stance?side=left) and perform a [middle knifehand guarding block](technique://knifehand-guarding-block?section=middle)."
            },
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform an [L-stance](stance://l-stance?side=left) [reverse](special://reverse) [middle punch](technique://punch?section=middle) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into an [L-stance](stance://l-stance?side=right) and perform a [middle knifehand guarding block](technique://knifehand-guarding-block?section=middle)."
            },
            {
                type: "counter",
                move: "With your front leg, perform a [middle side piercing kick](technique://side-piercing-kick?section=middle), stepping back into a [guarding block](technique://guarding-block)."
            }
        ]
    },
    "2-step-1": {
        name: "2 Step #1",
        type: "two-step",
        measure: measures.none,
        start: readyPosition.stepBackLGuard,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [walking stance](stance://walking-stance?side=right) [high punch](technique://punch?section=high) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your left right into a [walking stance](stance://walking-stance?side=left) [rising block](technique://outer-forearm-block?section=high) with the left arm."
            },
            {
                type: "attack",
                move: "Stepping forwards, perform a [low front snap kick](technique://front-snap-kick?section=low) with your left leg, landing with arms by your sides."
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) [x-fist pressing block](technique://x-fist-pressing-block)."
            },
            {
                type: "counter",
                move: "Without stepping, perform a [walking stance](stance://walking-stance?side=right) [high twin vertical punch](technique://twin-vertical-punch?section=high)."
            }
        ]
    },
    "2-step-2": {
        name: "2 Step #2",
        type: "two-step",
        measure: measures.none,
        start: readyPosition.stepBackLGuard,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [fixed stance](stance://fixed-stance?side=right) [middle side punch](technique://punch?section=middle&side=right) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into an [L-stance](stance://l-stance?side=right) [palm upward block](technique://palm-upward-block?section=middle) with the left arm."
            },
            {
                type: "attack",
                move: "Stepping forwards, perform a [middle turning kick](technique://turning-kick?section=middle) with your left leg, landing with arms by your sides."
            },
            {
                type: "defence",
                move: "Step back on your left leg into an [L-stance](stance://l-stance?side=left) [middle waist block](technique://middle-waist-block?section=middle) with the right arm."
            },
            {
                type: "counter",
                move: "Sliding forwards, perform an [L-stance](stance://side=right) [side elbow strike](technique://elbow-strike?section=middle&side=right) with your right arm."
            }
        ]
    },
    "2-step-3": {
        name: "2 Step #3",
        type: "two-step",
        measure: measures.none,
        start: readyPosition.stepBackLGuard,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [low front snap kick](technique://front-snap-kick?section=low)."
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) [x-fist pressing block](technique://x-fist-pressing-block?section=low)."
            },
            {
                type: "attack",
                move: "Stepping forwards, perform a [walking stance](stance://walking-stance?side=left) [high twin vertical punch](technique://twin-vertical-punch?section=high)."
            },
            {
                type: "defence",
                move: "Step back on your left leg into a [walking stance](stance://walking-stance?side=right) [high wedging block](technique://high-wedging-block?section=high)."
            },
            {
                type: "counter",
                move: "Step in for an [upward knee strike](technique://upward-knee-strike?section=middle) with the left leg, stepping back into [guarding block](technique://guarding-block)."
            }
        ]
    },
    "2-step-4": {
        name: "2 Step #4",
        type: "two-step",
        measure: measures.none,
        start: readyPosition.stepBackLGuard,
        sequence: [
            {
                type: "attack",
                move: "Stepping forwards on your right leg, perform a [walking stance](stance://walking-stance?side=right) [high flat fingertip thrust](technique://flat-fingertip-thrust?section=high) with the right hand."
            },
            {
                type: "defence",
                move: "Step back on your right leg into a [walking stance](stance://walking-stance?side=left) [knifehand rising block](technique://knifehand-block?section=high) with the left arm."
            },
            {
                type: "attack",
                move: "Stepping forwards, perform a [middle side piercing kick](technique://side-piercing-kick?section=middle) with your left leg, landing with arms by your sides."
            },
            {
                type: "defence",
                move: "Step back on your left leg into an [L-stance](stance://l-stance?side=left) [palm inward block](technique://palm-inward-block?section=middle) with the right arm."
            },
            {
                type: "counter",
                move: "Depending on distance, use either your front or back leg to perform a [front snap kick](technique://front-snap-kick?section=middle) to the coccyx, stepping into a [twin upset punch](technique://twin-upset-punch?section=middle) to the kidneys."
            }
        ]
    },
    "1-step-standard": {
        name: "1 Step - 3 step attacks and defences",
        type: "one-step",
        measure: measures.none,
        start: readyPosition.stepBackLGuard,
        sequence: []
    },
    "1-step-traditional": {
        name: "1 Step - 3 step attacks, traditional defences",
        type: "one-step",
        measure: measures.none,
        start: readyPosition.stepBackLGuard,
        sequence: []
    },
    "1-step-freestyle": {
        name: "1 Step - Walking stance punch, freestyle defence",
        type: "one-step",
        measure: measures.none,
        start: readyPosition.stepBackLGuard,
        sequence: []
    },
    "1-step-hook": {
        name: "1 Step - Walking stance hook punch, freestyle defence",
        type: "one-step",
        measure: measures.none,
        start: readyPosition.stepBackLGuard,
        sequence: []
    }
} as const satisfies Record<string, SparringRoutine>;

export type SparringKey = keyof typeof prearrangedSparring;
