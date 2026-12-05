import { type BeltKey } from "./belts";

const stance = {
    ws: "[Walking stance](stance://walking-stance)",
    ls: "[L-stance](stance://l-stance)",
}
const reverse = "[reverse](special://reverse)";


export const linework = {
    "white-junior": [
        { move: `${stance.ws} [punch](technique://punch)` },
        { move: `${stance.ws} [punch](technique://punch)`, backwards: true },
        { move: `${stance.ws} [low block](technique://outer-forearm-block?section=low)` },
        { move: `${stance.ws} [low block](technique://outer-forearm-block?section=low)`, backwards: true },
        { move: `${stance.ws} [middle block](technique://inner-forearm-block?section=middle)` },
        { move: `${stance.ws} [middle block](technique://inner-forearm-block?section=middle)`, backwards: true }
    ],
    "purple-junior": [
        { move: `${stance.ws} [low knifehand block](technique://knifehand-block?section=low)` },
        { move: `${stance.ws} [low knifehand block](technique://knifehand-block?section=low)`, backwards: true },
        { move: `${stance.ws} [rising block](technique://outer-forearm-block?section=high)` },
        { move: `${stance.ws} [rising block](technique://outer-forearm-block?section=high)`, backwards: true }
    ],
    "orange-junior": [
        { move: `${stance.ws} [rising block](technique://outer-forearm-block?section=high), ${reverse} [punch](technique://punch)` },
        { move: `${stance.ws} [rising block](technique://outer-forearm-block?section=high), ${reverse} [punch](technique://punch)`, backwards: true },
        { move: `${stance.ws} [open fist](technique://open-fist), ${reverse} [punch](technique://punch)` },
        { move: `${stance.ws} [open fist](technique://open-fist), ${reverse} [punch](technique://punch)`, backwards: true }
    ],
    "white-senior": [
        { move: `${stance.ws} [punch](technique://punch)` },
        { move: `${stance.ws} [punch](technique://punch)`, backwards: true },
        { move: `${stance.ws} [low block](technique://outer-forearm-block?section=low)` },
        { move: `${stance.ws} [low block](technique://outer-forearm-block?section=low)`, backwards: true },
        { move: `${stance.ws} [middle block](technique://inner-forearm-block?section=middle)` },
        { move: `${stance.ws} [middle block](technique://inner-forearm-block?section=middle)`, backwards: true }
    ],
    "yellow-stripe": [
        { move: `${stance.ls} [knifehand strike](technique://knifehand-strike)` },
        { move: `${stance.ls} [knifehand guarding block](technique://knifehand-guarding-block)`, backwards: true },
        { move: `${stance.ws} [middle inner forearm block](technique://inner-forearm-block?section=middle), ${reverse} [punch](technique://punch)` },
        { move: `${stance.ws} [low block](technique://outer-forearm-block?section=low), [continuous motion](motion://continuous) [rising block](technique://outer-forearm-block?section=high)`, backwards: true },
        { move: `${stance.ws} [low block](technique://outer-forearm-block?section=low), ${reverse} [punch](technique://punch)` }
    ],
    "yellow-belt": [
        { move: `${stance.ws} [straight fingertip thrust](technique://straight-fingertip-thrust)` },
        { move: `${stance.ws} [side backfist](technique://side-backfist)`, backwards: true },
        { move: `${stance.ws} [wedging block](technique://wedging-block)` },
        { move: `${stance.ws} [front snap kick](technique://front-snap-kick), [double punch](technique://punch?type=double)` },
        { move: `${stance.ws} [side piercing kick](technique://side-piercing-kick)` },
        { move: `${stance.ws} [rising block](technique://outer-forearm-block?section=high), ${reverse} [punch](technique://punch)`, backwards: true },
        { move: `${stance.ls} [reverse punch](technique://punch?type=reverse)` },
        { move: `${stance.ls} [outer forearm inward block](technique://outer-forearm-block?section=middle)`, backwards: true }
    ],
    "green-stripe": [
        { move: `${stance.ws} [turning kick](technique://turning-kick), ${stance.ls} [guarding block](technique://guarding-block)` },
        { move: `${stance.ws} [side punch](technique://punch?side=side)`, backwards: true },
        { move: `${stance.ws} [circular block](technique://circular-block)` },
        { move: `${stance.ws} [back piercing kick](technique://back-piercing-kick), ${stance.ls} [guarding block](technique://guarding-block)`, backwards: true },
        { move: `${stance.ws} [bending stance](stance://bending-stance), [side kick](technique://side-piercing-kick), ${stance.ls} [guarding block](technique://guarding-block)` },
        { move: `${stance.ls} [twin knifehand block](technique://twin-knifehand-block)`, backwards: true }
    ],
    "green-belt": [
        { move: `${stance.ws} [palm high hooking block](technique://palm-high-hooking-block), [hooking block](technique://hooking-block), ${reverse} [punch](technique://punch)` },
        { move: `${stance.ls} [palm upward block](technique://palm-upward-block)`, backwards: true },
        { move: `${stance.ws} [X-fist pressing block](technique://x-fist-pressing-block), [twin vertical punch](technique://twin-vertical-punch)` },
        { move: `${stance.ws} [double forearm high block](technique://double-forearm-high-block)`, backwards: true },
        { move: `${stance.ws} [flat fingertip thrust](technique://flat-fingertip-thrust)` },
        { move: `${stance.ws} [double punch](technique://punch?type=double)`, backwards: true },
        { move: `${stance.ws} [twin upset punch](technique://twin-upset-punch)` },
        { move: `${stance.ls} [side elbow thrust](technique://elbow-strike?type=side)`, backwards: true }
    ],
    "blue-stripe": [
        { move: `[Low stance](stance://low-stance) [palm pressing block](technique://palm-pressing-block)` },
        { move: `${stance.ls} [sidefist side strike](technique://sidefist-side-strike)`, backwards: true },
        { move: `[Fixed stance](stance://fixed-stance) [U-shaped block](technique://u-shaped-block)` },
        { move: `${stance.ws} [X-fist rising block](technique://x-fist-rising-block)`, backwards: true },
        { move: `${stance.ws} [reverse angle punch](technique://reverse-angle-punch)` },
        { move: `${stance.ls} [reverse knifehand middle block](technique://reverse-knifehand-block?section=middle)`, backwards: true },
        { move: `${stance.ls} [knifehand guarding block](technique://knifehand-guarding-block), [footshift](motion://footshift) ${stance.ws} [upper elbow strike](technique://elbow-strike?section=high)` },
        { move: `${stance.ls} [double step](motion://double-step), [knifehand guarding block](technique://knifehand-guarding-block)`, backwards: true },
        { move: `[Reverse turning kick](technique://reverse-turning-kick), ${stance.ls} [forearm guarding block](technique://forearm-guarding-block)` },
        { move: `${stance.ws} [arc hand high strike](technique://arc-hand-strike?section=high)`, backwards: true }
    ],
    "blue-belt": [
        { move: `[Sitting stance](stance://sitting-stance) [W-shape block](technique://w-shape-block), moving on the left leg` },
        { move: `${stance.ls} [double forearm pushing block](technique://double-forearm-pushing-block)`, backwards: true },
        { move: `[Downward kick](technique://downward-kick), ${stance.ls} [guarding block](technique://guarding-block)` },
        { move: `${stance.ls} [low knifehand block](technique://knifehand-block?section=low), [footshift](motion://footshift) ${stance.ws} [circular block](technique://circular-block)`, backwards: true },
        { move: `[Side kick](technique://side-piercing-kick), [back kick](technique://back-piercing-kick), ${stance.ws} ${reverse} [punch](technique://punch), [footshift](motion://footshift), [guarding block](technique://guarding-block)` },
        { move: `${stance.ws} [upset fingertip thrust](technique://upset-fingertip-thrust)`, backwards: true },
        { move: `[Turning kick](technique://turning-kick), [reverse turning kick](technique://reverse-turning-kick), ${stance.ws} [reverse knifehand high reverse strike](technique://reverse-knifehand-strike?section=high)` },
        { move: `${stance.ls} [side backfist](technique://side-backfist) and [low outer forearm block](technique://outer-forearm-block?section=low)`, backwards: true }
    ],
    "red-stripe": [
        { move: `${stance.ls} [guarding block](technique://guarding-block), [front kick](technique://front-snap-kick) off the front leg, [turning kick](technique://turning-kick) off the back leg` },
        { move: `${stance.ls} [upward punch](technique://punch?section=high&type=upward)`, backwards: true },
        { move: `[Front kick](technique://front-snap-kick), [side kick](technique://side-piercing-kick) with the same leg` },
        { move: `[Fixed stance](stance://fixed-stance) [side punch](technique://punch?type=side), [pull back](motion://pull-back) into [vertical stance](stance://vertical-stance) [downward knifehand strike](technique://knifehand-strike?section=downward)` },
        { move: `${stance.ws} [punch](technique://punch), [grab](motion://grab), [side kick](technique://side-piercing-kick), ${stance.ls} [knifehand strike](technique://knifehand-strike)` },
        { move: `${stance.ls} [obverse punch](technique://punch?type=obverse)`, backwards: true },
        { move: `[Hooking kick](technique://hooking-kick), [side kick](technique://side-piercing-kick) with front leg, [crescent kick](technique://crescent-kick), [side kick](technique://side-piercing-kick) with back leg, ${stance.ls} [guarding block](technique://guarding-block)` },
        { move: `[Double step](motion://double-step) [side kick](technique://side-piercing-kick), [single step](motion://single-step) to change stance` },
        { move: `[Double step](motion://double-step) [turning kick](technique://turning-kick), [single step](motion://single-step) to change stance` }
    ],
    "red-belt": [
        { move: `${stance.ls} [guarding block](technique://guarding-block), [hooking kick](technique://hooking-kick), [side kick](technique://side-piercing-kick) off the front leg, [reverse turning hooking kick](technique://reverse-turning-hooking-kick) off the back leg` },
        { move: `${stance.ws} [knifehand high front strike](technique://knifehand-strike?section=high) bringing the back hand in front of the head`, backwards: true },
        { move: `[Flying side kick](technique://flying-side-kick) in a [double stepping motion](motion://double-step), [knifehand guarding block](technique://knifehand-guarding-block)` },
        { move: `${stance.ls} [X-knifehand middle checking block](technique://x-knifehand-checking-block?section=middle)`, backwards: true },
        { move: `[Turning kick](technique://turning-kick), [reverse turning kick](technique://reverse-turning-kick), [turning kick](technique://turning-kick) on the same leg` },
        { move: `${stance.ws} [twin palm upward block](technique://twin-palm-upward-block)`, backwards: true },
        { move: `${stance.ls} [guarding block](technique://guarding-block), [double step](motion://double-step) [hooking kick](technique://hooking-kick) off the front leg, [single step](motion://single-step) to change stance` },
        { move: `[Sitting stance](stance://sitting-stance) [middle front outer forearm block](technique://outer-forearm-block?section=middle), [high side backfist](technique://side-backfist?section=high)`, backwards: true },
        { move: `[Front kick](technique://front-snap-kick), [downward kick](technique://downward-kick) on the same leg` },
        { move: `[Flying front kick](technique://flying-front-kick) off the back leg` }
    ]
} as const satisfies Partial<Record<BeltKey, { move: string; backwards?: boolean }[]>>;
