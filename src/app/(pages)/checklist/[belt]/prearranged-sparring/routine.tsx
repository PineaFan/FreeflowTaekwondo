import { type BeltKey, belts } from "@/lib/data/belts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prearrangedSparring, type SparringKey, type SparringRoutine } from "@/lib/data/prearranged-sparring";
import { cn } from "@/lib/utils";
import { SparringRoutineRenderer } from "./routine.client";
import { MoveElements } from "@/components/moves";

export default function PrearrangedSparring({ beltSlug }: { beltSlug: BeltKey }) {
    const belt = Object.hasOwn(belts, beltSlug) ? belts[beltSlug] : null;
    if (!belt) return null;
    const hasPrearrangedSparring = belt.requirements.prearrangedSparring.length > 0;
    if (!hasPrearrangedSparring) return null;
    const multipleRoutines = belt.requirements.prearrangedSparring.length > 1;

    const classNames =
        ["", "grid-cols-1", "grid-cols-2", "grid-cols-3", "grid-cols-4", "grid-cols-5", "grid-cols-6"][
            belt.requirements.prearrangedSparring.length
        ] || "grid-cols-1";

    return (
        <div className="flex flex-col items-center gap-2 w-full px-2" id="prearranged-sparring">
            <h1 className="m-0 mt-4 text-center">Prearranged Sparring</h1>
            {multipleRoutines && (
                <Tabs className="w-full">
                    <TabsList className={cn("grid w-full", classNames)}>
                        {belt.requirements.prearrangedSparring.map((group) => (
                            <TabsTrigger key={group} value={group} className="px-8">
                                {prearrangedSparring[group].name}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    {belt.requirements.prearrangedSparring.map((group) => (
                        <TabsContent key={group} value={group}>
                            <SparringRouter sparringKey={group} />
                        </TabsContent>
                    ))}
                </Tabs>
            )}
            {!multipleRoutines && <SparringRouter sparringKey={belt.requirements.prearrangedSparring[0]!} />}
        </div>
    );
}

function SparringRouter({ sparringKey }: { sparringKey: SparringKey }) {
    const routine = prearrangedSparring[sparringKey];
    if (routine.type === "one-step") return <OneStepRoutine routine={routine} sparringKey={sparringKey} />;
    return <SparringRoutineRenderer routine={routine} />;
}

function OneStepRoutine({ routine, sparringKey }: { routine: SparringRoutine; sparringKey: SparringKey }) {
    if (routine.type !== "one-step") return null;
    // These are done separately. There are 4 types here - standard, traditional, freestyle, and hook
    const threeStepAttackingMoves = Object.values(prearrangedSparring)
        .filter((m) => m.type === "three-step")
        .map((r) => r.sequence.filter((m) => m.type === "attack"))
        .map((moves) => [moves[0], moves[1]]);
    const threeStepDefensiveMoves = Object.values(prearrangedSparring)
        .filter((m) => m.type === "three-step")
        .map((r) => r.sequence.filter((m) => m.type === "defence"))
        .map((moves) => [moves[0], moves[1]]);

    if (sparringKey === "1-step-standard" || sparringKey === "1-step-traditional") {
        return (
            <div className="flex w-full flex-col gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            {sparringKey === "1-step-standard"
                                ? "1-Step Sparring with 3-Step Attacks and Defences"
                                : "1-Step Sparring with 3-Step Attacks and Traditional Defences"}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1 *:m-0">
                        <p>
                            Perform each of the three-step routines in order. Perform the first attack on your right
                            leg, then the left leg, then switch attacker.
                        </p>

                        <p>
                            {sparringKey === "1-step-standard"
                                ? "Defences should be the same as three-step sparring."
                                : "Defences can be any traditional Taekwondo block or strike. Try to avoid standard three-step defences."}
                        </p>
                    </CardContent>
                </Card>

                <div className="grid gap-3 sm:grid-cols-2">
                    {threeStepAttackingMoves.map((moves, index) => (
                        <Card key={index}>
                            <CardHeader>
                                <CardTitle className="text-center">Routine {index + 1}</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-3">
                                {moves.map((move, moveIndex) => (
                                    <div key={moveIndex} className="flex gap-3">
                                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground text-xs font-bold text-mono">
                                            {moveIndex + 1}
                                        </span>

                                        <div className="min-w-0 flex-1 space-y-1 *:m-0">
                                            <p className="text-sm">
                                                <MoveElements>{move.move}</MoveElements>
                                            </p>

                                            {sparringKey === "1-step-standard" && (
                                                <p className="text-sm text-muted-foreground italic">
                                                    <MoveElements>
                                                        {threeStepDefensiveMoves[index][moveIndex].move}
                                                    </MoveElements>
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    const attacks = {
        "1-step-freestyle":
            "[Walking stance](stances://walking-stance) [middle punch](technique://punch?section=middle).",
        "1-step-hook":
            "[Walking stance](stances://walking-stance) [reverse](special://reverse) [high-section hooking punch](technique://hooking-punch?section=high)."
    } as const;

    if (!Object.hasOwn(attacks, sparringKey)) return null;

    return (
        <div className="flex w-full flex-col gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>
                        {sparringKey === "1-step-freestyle"
                            ? "Walking Stance Punch, Freestyle Defences"
                            : "Walking Stance Hooking Punch, Freestyle Defences"}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 *:m-0">
                    <p>
                        Perform a <MoveElements>{attacks[sparringKey as keyof typeof attacks]}</MoveElements>. Perform
                        the first attack on your right leg, then the left leg, then switch attacker.
                    </p>

                    <p>
                        Defences can be any traditional or non-traditional move. You'll want about 5 or 6 memorised for
                        your grading.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
