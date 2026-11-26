import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "cn";

const LINK_RE = /\[([^)]+)\]\(([^)]+)\)/g;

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

    const description: Record<string, string[]> = {
        reverse: [
            "Reverse technique are performed with the opposite hand of the stance.",
            "For example, a reverse punch is performed with the left hand for a right-foot forward walking stance.",
            "Remember a left L-stance means the left foot is back, and the right foot is forwards."
        ]
    };

    if (!(technique in description)) return children;
    return (
        <Popover>
            <PopoverTrigger className="underline">{children}</PopoverTrigger>
            <PopoverContent className="w-80 gap-1.5">
                {description[technique].map((item, index) => (
                    <span key={index}>{item}</span>
                ))}
            </PopoverContent>
        </Popover>
    );
}
