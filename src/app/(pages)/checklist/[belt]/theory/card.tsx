import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type BeltKey, belts } from "@/lib/data/belts";
import { theory, type TheoryQuestion } from "@/lib/data/theory";

export default function TheoryCard({ beltSlug }: { beltSlug: BeltKey }) {
    const belt = Object.hasOwn(belts, beltSlug) ? belts[beltSlug] : null;
    if (!belt) return null;
    const hasTheory = Object.hasOwn(theory, beltSlug) && theory[beltSlug] !== undefined;
    if (!hasTheory || !theory[beltSlug]) return null;
    const theoryContent = theory[beltSlug];

    return (
        <div className="flex flex-col items-center gap-2 w-full px-2" id="theory">
            <h1 className="m-0 mt-4 text-center">Theory</h1>
            <TabbedIfRequired questions={theoryContent.questions} extra={theoryContent.extra} />
        </div>
    );
}

function TabbedIfRequired({ questions, extra }: { questions: TheoryQuestion[]; extra?: TheoryQuestion[] }) {
    if (!extra || extra.length === 0) {
        return <TheoryQuestions questions={questions} />;
    }

    return (
        <Tabs className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="theory">Theory Questions</TabsTrigger>
                <TabsTrigger value="extra">Extra Information</TabsTrigger>
            </TabsList>
            <TabsContent value="theory">
                <TheoryQuestions questions={questions} />
            </TabsContent>
            <TabsContent value="extra">
                <TheoryQuestions questions={extra} />
            </TabsContent>
        </Tabs>
    );
}

function TheoryQuestions({ questions }: { questions: TheoryQuestion[] }) {
    return (
        <div className="flex flex-col gap-3">
            {questions.map((item, index) => (
                <article key={index} className="w-full rounded-lg border border-border bg-card p-4 shadow-sm">
                    <h2 className="mb-2 text-base font-semibold">
                        <span className="mr-2 text-muted-foreground">{index + 1}.</span>
                        {item.prompt}
                    </h2>
                    <p className="m-0 whitespace-pre-line text-muted-foreground">{item.answer}</p>
                </article>
            ))}
        </div>
    );
}
