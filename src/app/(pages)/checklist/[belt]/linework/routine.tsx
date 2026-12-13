import { type BeltKey, belts } from "@/lib/data/belts";
import { linework } from "@/lib/data/linework";
import { MoveElements } from "@/components/moves";
import { ArrowLeftIcon, ArrowRightIcon, RotateCcwIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LineworkRoutine({ beltSlug }: { beltSlug: BeltKey }) {
    const belt = Object.hasOwn(belts, beltSlug) ? belts[beltSlug] : null;
    if (!belt) return null;
    const hasLinework = Object.hasOwn(linework, beltSlug) && linework[beltSlug] !== undefined;
    if (!hasLinework || !linework[beltSlug]) return null;
    const lineworkRoutine = linework[beltSlug];

    // Insert turn-around moves between every two moves that change direction
    const turnAround = { move: `[Turn around](special://turn-around)`, special: true };
    const moveSequence = lineworkRoutine.reduce(
        (acc: { move: string; backwards?: boolean; special: boolean }[], curr, index) => {
            if (index > 0) {
                const prev = lineworkRoutine[index - 1];
                if (prev.backwards === curr.backwards) {
                    acc.push(turnAround);
                }
            }
            acc.push({ ...curr, special: false });
            return acc;
        },
        []
    );

    return (
        <div className="flex flex-col items-center gap-2 w-full" id="linework">
            <h1 className="m-0 mt-4 text-center">Linework</h1>
            <table className="w-full table-fixed px-2 border-0">
                <colgroup>
                    <col className="w-8 sm:w-10" />
                    <col className="w-24 sm:w-30" />
                    <col />
                </colgroup>
                <tbody>
                    {moveSequence.map((move, index) => (
                        <tr
                            key={index}
                            className={cn(
                                move.special ? "italic" : "",
                                "*:border-muted *:py-1.5 *:align-middle",
                                "last:*:border-b"
                            )}
                        >
                            <td className="p-0 text-center">
                                {move.special ? (
                                    <RotateCcwIcon size={16} className="mx-auto" />
                                ) : move.backwards ? (
                                    <ArrowRightIcon size={16} className="mx-auto" />
                                ) : (
                                    <ArrowLeftIcon size={16} className="mx-auto" />
                                )}
                            </td>
                            <td className="px-1 text-xs italic sm:px-2 sm:text-base">
                                {move.special ? "Turn around" : move.backwards ? "Backwards" : "Forwards"}
                            </td>
                            <td className="wrap-break-word px-1 text-sm sm:px-2 sm:text-base">
                                {!move.special && <MoveElements>{move.move}</MoveElements>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
