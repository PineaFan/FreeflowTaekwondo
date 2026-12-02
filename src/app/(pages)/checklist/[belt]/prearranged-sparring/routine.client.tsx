"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
    FloatingPanel,
    FloatingPanelBody,
    FloatingPanelCloseTrigger,
    FloatingPanelContent,
    FloatingPanelControl,
    FloatingPanelHeader,
    FloatingPanelTitle,
    FloatingPanelTrigger
} from "@/components/ui/floating-panel";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Message, MessageAvatar, MessageContent, MessageGroup, MessageHeader } from "@/components/ui/message";
import {
    videoAttribution,
    type prearrangedSparring,
    type SparringKey,
    type SparringMove,
    type SparringRoutine
} from "@/lib/data/prearranged-sparring";
import { MoveElements } from "@/lib/moves";
import { cn } from "cn";
import { CircleFadingPlayIcon, GripIcon, ShieldIcon, SwordsIcon, XIcon } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useRef, useState } from "react";

export function SparringRoutine({ routine }: { routine: (typeof prearrangedSparring)[SparringKey] }) {
    const [videoTime, setVideoTime] = useState(0);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playingRange, setPlayingRange] = useState<{ start: number; end: number } | null>(null);
    const [videoOpen, setVideoOpen] = useState(false);
    const handleVideoOpenChange = useCallback((open: boolean) => setVideoOpen(open), []);

    if (routine.type === "one-step") return "TODO: 1 step";

    const moves = routine.sequence;
    const moveGroups = moves.reduce<Array<{ person: "attack" | "defence"; moves: SparringMove[] }>>((groups, move) => {
        const person = move.type === "counter" ? "defence" : move.type;
        const previousType = groups[groups.length - 1] as
            | { person: "attack" | "defence"; moves: SparringMove[] }
            | undefined;
        if (previousType?.person === person) {
            previousType.moves.push(move);
        } else {
            groups.push({ person, moves: [move] });
        }
        return groups;
    }, []);

    const hasVideo = "video" in routine && routine.video;
    const playRange = (range: { start: number; end: number }) => {
        const video = videoRef.current;
        if (!video) return;
        setPlayingRange(range);
        setVideoTime(range.start);
        video.currentTime = range.start;
        void video.play();
    };

    return (
        <div className="flex flex-col gap-2">
            {hasVideo && (
                <RoutineVideo
                    videoRef={videoRef}
                    videoUrl={routine.video}
                    videoTime={videoTime}
                    onVideoOpenChange={handleVideoOpenChange}
                    onTimeUpdate={(time) => {
                        setVideoTime(time);
                        if (playingRange && time >= playingRange.end) {
                            videoRef.current!.pause();
                            videoRef.current!.currentTime = playingRange.end;
                            setPlayingRange(null);
                        }
                    }}
                    attribution={routine.source}
                />
            )}
            <UserMessage person="defence" withLabel>
                <MoveElements>Wait in [ready position](stance://ready-position).</MoveElements>
            </UserMessage>
            <UserMessage person="attack" withLabel>
                <span>
                    <b>Measure:</b> {routine.measure}
                </span>
                <MoveElements>{routine.start}</MoveElements>
            </UserMessage>
            <Marker variant="separator">
                <MarkerContent className="inline-flex items-center gap-2">Both confirm ready</MarkerContent>
            </Marker>
            {moveGroups.map((group, index) => {
                const interactions = group.moves.map((move) => {
                    const range = getMoveTimeRange(move);
                    if (!range) return null;
                    return {
                        onSelect: videoOpen ? () => playRange(range) : null,
                        active: videoTime >= range.start && videoTime <= range.end
                    };
                });

                return (
                    <UserMessage key={index} person={group.person} interactions={interactions}>
                        {group.moves.map((move, moveIndex) => (
                            <MoveElements key={moveIndex}>{move.move}</MoveElements>
                        ))}
                    </UserMessage>
                );
            })}
            <Marker variant="separator">
                <MarkerContent className="inline-flex items-center gap-2">
                    <MoveElements>Both return to [ready position](stance://ready-position).</MoveElements>
                </MarkerContent>
            </Marker>
        </div>
    );
}

function getMoveTimeRange(move: SparringMove): { start: number; end: number } | null {
    const record = move as unknown as Record<string, unknown>;
    const parseTime = (value: unknown): number | null => {
        if (typeof value === "number" && Number.isFinite(value)) return value;
        if (typeof value !== "string") return null;
        const numeric = Number(value);
        if (Number.isFinite(numeric)) return numeric;
        const parts = value.split(":").map(Number);
        if (parts.length > 1 && parts.every(Number.isFinite)) {
            return parts.reduce((seconds, part) => seconds * 60 + part, 0);
        }
        return null;
    };

    for (const key of ["timeRange", "timestamp", "videoTimestamp", "videoTime"]) {
        const value = record[key];
        if (Array.isArray(value) && value.length >= 2) {
            const start = parseTime(value[0]);
            const end = parseTime(value[1]);
            if (start !== null && end !== null && end > start) return { start, end };
        }
        if (value && typeof value === "object") {
            const range = value as Record<string, unknown>;
            const start = parseTime(range.start ?? range.from);
            const end = parseTime(range.end ?? range.to);
            if (start !== null && end !== null && end > start) return { start, end };
        }
    }

    const start = parseTime(record.startTime ?? record.videoStart ?? record.timestampStart);
    const end = parseTime(record.endTime ?? record.videoEnd ?? record.timestampEnd);
    return start !== null && end !== null && end > start ? { start, end } : null;
}

function UserMessage({
    children,
    person,
    withLabel,
    interactions
}: {
    children: ReactNode[] | ReactNode;
    person: "attack" | "defence";
    withLabel?: boolean;
    interactions?: Array<{ onSelect: (() => void) | null; active: boolean } | null>;
}) {
    const childrenArray = Array.isArray(children) ? children : [children];
    const mappedChildren = childrenArray.map((child, index) => {
        const interaction = interactions?.[index];
        const canSelect = interaction?.onSelect !== null && interaction?.onSelect !== undefined;
        return (
            <Bubble
                key={index}
                variant={person === "attack" ? "secondary" : "default"}
                {...(canSelect && {
                    role: "button",
                    tabIndex: 0,
                    "aria-pressed": interaction.active,
                    onClick: () => interaction.onSelect?.(),
                    onKeyDown: (event: KeyboardEvent) => {
                        if (event.target !== event.currentTarget) return;
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            interaction.onSelect?.();
                        }
                    }
                })}
                data-active={interaction?.active}
                className={cn(
                    interaction && [
                        canSelect && "cursor-pointer",
                        "ring-2 ring-transparent ring-offset-2 ring-offset-background transition-[box-shadow,filter,transform] duration-150",
                        canSelect && "hover:ring-primary/40 hover:brightness-95 dark:hover:brightness-110 rounded-xl",
                        "focus-visible:ring-primary",
                        "border-2 border-transparent data-[active=true]:border-green-600 data-[active=true]:bg-green-500/10 data-[active=true]:ring-green-600 data-[active=true]:shadow-sm",
                        "dark:data-[active=true]:border-green-400 dark:data-[active=true]:bg-green-400/10 dark:data-[active=true]:ring-green-400",
                        "motion-safe:active:scale-[0.99]"
                    ]
                )}
            >
                <BubbleContent>{child}</BubbleContent>
            </Bubble>
        );
    });
    return (
        <Message align={person === "attack" ? "start" : "end"}>
            <MessageAvatar>
                <Avatar>
                    <AvatarFallback className={cn(person === "defence" && "bg-blue-500 text-white")}>
                        {person === "attack" ? <SwordsIcon size={16} /> : <ShieldIcon size={16} />}
                    </AvatarFallback>
                </Avatar>
            </MessageAvatar>
            <MessageContent>
                {withLabel && <MessageHeader>{person === "attack" ? "Attacker" : "Defender"}</MessageHeader>}
                {childrenArray.length > 1 ? <MessageGroup>{mappedChildren}</MessageGroup> : mappedChildren}
            </MessageContent>
        </Message>
    );
}

function RoutineVideo({
    videoRef,
    videoUrl,
    videoTime,
    attribution,
    onVideoOpenChange,
    onTimeUpdate
}: {
    videoRef: React.RefObject<HTMLVideoElement | null>;
    videoUrl: string;
    videoTime: number;
    attribution: SparringRoutine["source"];
    onVideoOpenChange: (open: boolean) => void;
    onTimeUpdate: (time: number) => void;
}) {
    useEffect(() => {
        const video = videoRef.current;
        if (video && Math.abs(video.currentTime - videoTime) > 0.1) {
            video.currentTime = videoTime;
        }
    }, [videoRef, videoTime]);

    const [deviceWidth, setDeviceWidth] = useState<number | null>(null);
    useEffect(() => {
        const handleResize = () => {
            setDeviceWidth(window.innerWidth);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const [videoEl, setVideoEl] = useState<HTMLVideoElement | null>(null);
    const setVideoNode = useCallback(
        (node: HTMLVideoElement | null) => {
            videoRef.current = node;
            setVideoEl(node);
        },
        [videoRef]
    );

    // Feature-detect in an effect so server and client render the same markup (no hydration mismatch).
    const [pipSupported, setPipSupported] = useState(false);
    const [isPip, setIsPip] = useState(false);

    useEffect(() => {
        setPipSupported(typeof document !== "undefined" && document.pictureInPictureEnabled);
    }, []);

    useEffect(() => {
        if (!videoEl) return;
        const onEnter = () => {
            setIsPip(true);
            onVideoOpenChange(true);
        };
        const onLeave = () => {
            setIsPip(false);
            onVideoOpenChange(false);
        };
        videoEl.addEventListener("enterpictureinpicture", onEnter);
        videoEl.addEventListener("leavepictureinpicture", onLeave);
        const isPipOpen = document.pictureInPictureElement === videoEl;
        setIsPip(isPipOpen);
        onVideoOpenChange(isPipOpen);
        return () => {
            videoEl.removeEventListener("enterpictureinpicture", onEnter);
            videoEl.removeEventListener("leavepictureinpicture", onLeave);
        };
    }, [videoEl, onVideoOpenChange]);

    // Must run inside a user gesture (click) or requestPictureInPicture() rejects.
    const togglePip = useCallback(async () => {
        if (!videoEl) return;
        try {
            if (document.pictureInPictureElement === videoEl) {
                await document.exitPictureInPicture();
            } else {
                await videoEl.requestPictureInPicture();
            }
        } catch (err) {
            console.error("Picture-in-Picture failed:", err);
        }
    }, [videoEl]);

    if (!attribution) return null;

    const standardAspect = 16 / 9;
    const defaultWidth = Math.min((deviceWidth ?? 540) - 40, 500);
    const defaultHeight = Math.round(defaultWidth / standardAspect) + 80;

    return (
        <>
            {pipSupported ? (
                <div className="relative w-full">
                    <Button variant="outline" aria-pressed={isPip} onClick={() => void togglePip()} className="w-full">
                        <CircleFadingPlayIcon aria-hidden />
                        {isPip ? "Video playing in Picture-in-Picture" : "Open video in Picture-in-Picture"}
                    </Button>
                    <video
                        ref={setVideoNode}
                        src={videoUrl}
                        preload="auto"
                        className="absolute top-0 left-0 h-full w-full opacity-0 pointer-events-none rounded-none"
                        onTimeUpdate={(e) => onTimeUpdate(e.currentTarget.currentTime)}
                    />
                </div>
            ) : (
                <FloatingPanel
                    key={`${defaultWidth}x${defaultHeight}`}
                    defaultSize={{ width: defaultWidth, height: defaultHeight }}
                    defaultPosition={{ x: 20, y: 20 }}
                    onOpenChange={(details) => onVideoOpenChange(details.open)}
                >
                    <FloatingPanelTrigger asChild>
                        <Button variant="outline">
                            <CircleFadingPlayIcon aria-hidden />
                            Video Sync with Routine
                        </Button>
                    </FloatingPanelTrigger>
                    <FloatingPanelContent className="overflow-hidden">
                        <FloatingPanelHeader>
                            <GripIcon aria-hidden />
                            <FloatingPanelTitle>Routine video</FloatingPanelTitle>
                            <FloatingPanelControl>
                                <FloatingPanelCloseTrigger asChild>
                                    <Button aria-label="Close video" size="icon-xs" variant="outline">
                                        <XIcon aria-hidden />
                                    </Button>
                                </FloatingPanelCloseTrigger>
                            </FloatingPanelControl>
                        </FloatingPanelHeader>
                        <FloatingPanelBody className="p-0">
                            <video
                                ref={setVideoNode}
                                src={videoUrl}
                                controls
                                className="w-full"
                                onTimeUpdate={(e) => onTimeUpdate(e.currentTarget.currentTime)}
                            />
                        </FloatingPanelBody>
                    </FloatingPanelContent>
                </FloatingPanel>
            )}
            <Button variant="outline">
                <a href={videoAttribution[attribution].url} target="_blank" rel="noopener noreferrer">
                    Video credits: {videoAttribution[attribution].name}
                </a>
            </Button>
        </>
    );
}
