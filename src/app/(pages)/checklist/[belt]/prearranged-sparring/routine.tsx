import { type BeltKey, belts } from "@/lib/data/belts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { prearrangedSparring } from "@/lib/data/prearranged-sparring";
import { cn } from "@/lib/utils";
import { SparringRoutine } from "./routine.client";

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
        <div className="flex flex-col items-center gap-2 w-full" id="prearranged-sparring">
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
                            <SparringRoutine routine={prearrangedSparring[group]} />
                        </TabsContent>
                    ))}
                </Tabs>
            )}
            {!multipleRoutines && (
                <SparringRoutine routine={prearrangedSparring[belt.requirements.prearrangedSparring[0]!]} />
            )}
        </div>
    );
}
