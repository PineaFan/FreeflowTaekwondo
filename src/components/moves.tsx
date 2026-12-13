import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "cn";

const LINK_RE = /\[([^)]+)\]\(([^)]+)\)/g;

type TechniqueDescription = {
    en: string;
    ko?: string;
    move: string[];
};

export function MoveElements({ children }: { children: string }) {
    // split() with 2 capture groups yields: [text, label, link, text, label, link, ..., text]
    const parts = children.split(LINK_RE);

    return (
        <span>
            {parts.map((part, i) => {
                switch (i % 3) {
                    case 0:
                        return part; // plain text
                    case 1:
                        return <InteractiveSegment key={i} text={part} link={parts[i + 1]} />;
                    default:
                        return null; // link, already consumed above
                }
            })}
        </span>
    );
}

export function InteractiveSegment({ text, link }: { text: string; link: string }) {
    const parsed = new URL(link, "https://example.com");
    // console.log(parsed.protocol, parsed.hostname, parsed.pathname);
    const handlers: Record<string, React.ComponentType<{ link: URL; children: string }>> = {
        "special:": SpecialHandler
    };

    const rendered = (
        <span className={cn(process.env.NODE_ENV === "development" && "bg-red-500/80")} data-link={link}>
            {text}
        </span>
    );
    if (!(parsed.protocol in handlers)) return rendered;

    const Handler = handlers[parsed.protocol];
    return <Handler link={parsed}>{text}</Handler>;
}

function SpecialHandler({ link, children }: { link: URL; children: string }) {
    const technique = link.hostname;

    const description: Record<string, TechniqueDescription> = {
        reverse: {
            en: "Reverse",
            ko: "Bandae",
            move: [
                "Reverse technique are performed with the opposite hand of the stance.",
                "For example, a reverse punch is performed with the left hand for a right-foot forward walking stance.",
                "Remember a left L-stance means the left foot is back, and the right foot is forwards."
            ]
        },
        "turn-around": {
            en: "Turn Around",
            ko: "Dwiro Dora",
            move: [
                "Move your front foot sidewards to the middle of your stance, pivot on the ball of your foot to face the opposite direction, and move the new front foot sidewards into the next stance."
            ]
        }
    };

    if (!(technique in description)) return children;
    return (
        <Popover>
            <PopoverTrigger className="underline">{children}</PopoverTrigger>
            <PopoverContent className="w-80 gap-1.5">
                <div className="flex flex-row gap-2 flex-wrap items-baseline">
                    <h3 className="m-0 text-lg font-semibold leading-none">{description[technique].en}</h3>
                    <h4 className="m-0 text-sm italic text-muted-foreground leading-snug">
                        {description[technique].ko}
                    </h4>
                </div>
                {description[technique].move.map((item, index) => (
                    <span key={index}>{item}</span>
                ))}
            </PopoverContent>
        </Popover>
    );
}
