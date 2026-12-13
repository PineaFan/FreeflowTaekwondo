import { type BeltKey, belts } from "@/lib/data/belts";
import { padwork } from "@/lib/data/padwork";
import { MoveElements } from "@/components/moves";

export default function PadworkRoutine({ beltSlug }: { beltSlug: BeltKey }) {
    const belt = Object.hasOwn(belts, beltSlug) ? belts[beltSlug] : null;
    if (!belt) return null;
    const hasPadwork = Object.hasOwn(padwork, beltSlug) && padwork[beltSlug] !== undefined;
    if (!hasPadwork) return null;
    const padworkRoutine = padwork[beltSlug]!;

    return (
        <div className="flex flex-col items-center gap-2 w-full px-2" id="padwork">
            <h1 className="m-0 mt-4 text-center">Padwork</h1>
            <div className="flex flex-col gap-2">
                <p className="m-0">
                    <MoveElements>{padworkRoutine.startingPosition}</MoveElements>
                </p>
                <div className="flex flex-wrap gap-1">
                    {padworkRoutine.moves.map((move, index) => (
                        <span key={index}>
                            <MoveElements>{move}</MoveElements>
                        </span>
                    ))}
                </div>
                {padworkRoutine.note && <p className="m-0">{padworkRoutine.note}</p>}
                {padworkRoutine.isFreestyle && (
                    <p className="m-0 italic">
                        This is a freestyle routine, so you'll be moving around until the padholder shows the pad.
                    </p>
                )}
            </div>
        </div>
    );
}
