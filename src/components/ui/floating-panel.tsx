"use client";

import { ark } from "@ark-ui/react/factory";
import { FloatingPanel as ArkFloatingPanel, useFloatingPanelContext } from "@ark-ui/react/floating-panel";
import { Portal } from "@ark-ui/react/portal";
import { ScrollArea as ArkScrollArea } from "@ark-ui/react/scroll-area";
import { Maximize, MaximizeIcon, MinimizeIcon, MinusIcon } from "lucide-react";
import type React from "react";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "@/components/ui/button";
import { usePreviewFrame, usePreviewPortal } from "@/lib/preview-frame";

const ScrollArea = (
    props: React.ComponentProps<typeof ArkScrollArea.Root> & {
        scrollFade?: boolean;
    }
) => {
    const { scrollFade = false, className, children, ...rest } = props;

    return (
        <ArkScrollArea.Root
            className={cn("relative size-full min-h-0 overflow-hidden [--fade-size:1.5rem]", className)}
            data-slot="scroll-area"
            {...rest}
        >
            <ArkScrollArea.Viewport
                className={cn(
                    "scrollbar-none h-full rounded-[inherit] outline-none",
                    scrollFade && [
                        "data-overflow-y:not-data-at-top:mask-t-from-[calc(100%-var(--fade-size))]",
                        "data-overflow-y:not-data-at-bottom:mask-b-from-[calc(100%-var(--fade-size))]",
                        "transition-shadow motion-reduce:transition-none!"
                    ]
                )}
                data-slot="scroll-area-viewport"
            >
                <ArkScrollArea.Content data-slot="scroll-area-content">{children}</ArkScrollArea.Content>
            </ArkScrollArea.Viewport>
            <ScrollAreaScrollbar orientation="vertical" />
            <ScrollAreaScrollbar orientation="horizontal" />
            <ArkScrollArea.Corner data-slot="scroll-area-corner" />
        </ArkScrollArea.Root>
    );
};

const ScrollAreaScrollbar = (props: React.ComponentProps<typeof ArkScrollArea.Scrollbar>) => {
    const { orientation, className, ...rest } = props;
    const vertical = orientation !== "horizontal";

    return (
        <ArkScrollArea.Scrollbar
            className={cn(
                "data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-s data-vertical:border-s-transparent group/scrollbar flex touch-none select-none bg-transparent",
                "opacity-0 transition-opacity delay-300",
                "data-hover:opacity-100 data-hover:delay-0 data-hover:duration-100",
                "data-scrolling:opacity-100 data-scrolling:delay-0 data-scrolling:duration-100",
                vertical
                    ? "w-2 flex-col data-[orientation=vertical]:in-[[data-slot=scroll-area]:not([data-overflow-y])]:hidden"
                    : "h-2 data-[orientation=horizontal]:in-[[data-slot=scroll-area]:not([data-overflow-x])]:hidden",
                "motion-reduce:transition-none!",
                className
            )}
            data-slot="scroll-area-scrollbar"
            orientation={orientation}
            {...rest}
        >
            <ArkScrollArea.Thumb
                className={cn(
                    "relative shrink-0 rounded-full bg-foreground/8",
                    "transition-[width,height,background-color] duration-150 ease-out",
                    "group-hover/scrollbar:bg-foreground/12 data-hover:bg-foreground/12",
                    vertical
                        ? "mx-auto my-0.5 w-1 group-hover/scrollbar:w-1.5 data-hover:w-1.5"
                        : "mx-0.5 my-auto h-1 group-hover/scrollbar:h-1.5 data-hover:h-1.5",
                    "motion-reduce:transition-none!"
                )}
                data-slot="scroll-area-thumb"
            />
        </ArkScrollArea.Scrollbar>
    );
};

export const useFloatingPanel = useFloatingPanelContext;

export const FloatingPanel = (props: React.ComponentProps<typeof ArkFloatingPanel.Root>) => {
    const { allowOverflow, getBoundaryEl, lazyMount = true, unmountOnExit = true, ...rest } = props;
    const inPreview = usePreviewFrame();
    const portalNode = usePreviewPortal();

    return (
        <ArkFloatingPanel.Root
            allowOverflow={allowOverflow ?? !inPreview}
            data-slot="floating-panel"
            getBoundaryEl={getBoundaryEl ?? (inPreview ? () => portalNode : undefined)}
            lazyMount={lazyMount}
            unmountOnExit={unmountOnExit}
            {...rest}
        />
    );
};

export const FloatingPanelTrigger = (props: React.ComponentProps<typeof ArkFloatingPanel.Trigger>) => (
    <ArkFloatingPanel.Trigger data-slot="floating-panel-trigger" {...props} />
);

interface FloatingPanelContentProps extends React.ComponentProps<typeof ArkFloatingPanel.Content> {
    /**
     * Enable resizable panel. When unset, it follows `resizable` on
     * `FloatingPanel`, since zag ignores the handles while that is `false`.
     *
     * @default true
     */
    resizable?: boolean;
}

export const FloatingPanelContent = (props: FloatingPanelContentProps) => {
    const { resizable, className, children, ...rest } = props;
    const { resizable: panelResizable } = useFloatingPanelContext();

    return (
        <Portal>
            <ArkFloatingPanel.Positioner className="inset-s-(--x) top-(--y) z-50" data-slot="floating-panel-positioner">
                <ArkFloatingPanel.Content
                    className={cn(
                        "[--space:--spacing(4)]",
                        "group/floating-panel",
                        "relative",
                        "flex flex-col",
                        "h-(--height) min-h-0 w-(--width)",
                        "bg-popover",
                        "text-popover-foreground",
                        "rounded-2xl border shadow-lg/5",
                        "transition-[scale,opacity,translate] duration-200 ease-in-out will-change-transform",
                        "data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[98%] data-[state=open]:animate-in",
                        "motion-reduce:animate-none! motion-reduce:transition-none!",
                        className
                    )}
                    data-slot="floating-panel-content"
                    {...rest}
                >
                    {children}

                    {(resizable ?? panelResizable) ? (
                        <>
                            <FloatingPanelResizeTrigger axis="n" />
                            <FloatingPanelResizeTrigger axis="e" />
                            <FloatingPanelResizeTrigger axis="w" />
                            <FloatingPanelResizeTrigger axis="s" />
                            <FloatingPanelResizeTrigger axis="ne" />
                            <FloatingPanelResizeTrigger axis="se" />
                            <FloatingPanelResizeTrigger axis="sw" />
                            <FloatingPanelResizeTrigger axis="nw" />
                        </>
                    ) : null}
                </ArkFloatingPanel.Content>
            </ArkFloatingPanel.Positioner>
        </Portal>
    );
};

export const FloatingPanelDragTrigger = (props: React.ComponentProps<typeof ArkFloatingPanel.DragTrigger>) => (
    <ArkFloatingPanel.DragTrigger data-slot="floating-panel-drag-trigger" {...props} />
);

export const FloatingPanelHeader = (props: React.ComponentProps<typeof ArkFloatingPanel.Header>) => {
    const { className, ...rest } = props;

    return (
        <FloatingPanelDragTrigger>
            <ArkFloatingPanel.Header
                className={cn(
                    "relative",
                    "min-w-0",
                    "px-(--space) py-[calc(var(--space)*0.5)]",
                    "flex flex-1 shrink-0 items-center gap-2",
                    "bg-muted/48",
                    "rounded-t-2xl border-b",
                    "overflow-hidden",
                    "[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
                    className
                )}
                {...rest}
            />
        </FloatingPanelDragTrigger>
    );
};

export const FloatingPanelControl = (props: React.ComponentProps<typeof ArkFloatingPanel.Control>) => {
    const { className, ...rest } = props;

    return (
        <ArkFloatingPanel.Control className={cn("ms-auto flex items-center gap-2 rtl:me-auto", className)} {...rest} />
    );
};

// zag ignores a stage trigger's click, and the header's double-click, while
// `resizable` on `FloatingPanel` is false, so the three buttons don't render then.
interface FloatingPanelStageTriggerProps
    extends
        Omit<React.ComponentProps<typeof ArkFloatingPanel.StageTrigger>, "stage">,
        Pick<ButtonProps, "size" | "variant"> {}

export const FloatingPanelMinimize = (props: FloatingPanelStageTriggerProps) => {
    const { size = "icon-xs", variant = "ghost", ...rest } = props;
    const { resizable } = useFloatingPanelContext();

    if (!resizable) {
        return null;
    }

    return (
        <ArkFloatingPanel.StageTrigger {...rest} stage="minimized" asChild>
            <Button aria-label="Minimize" size={size} variant={variant}>
                <MinusIcon />
            </Button>
        </ArkFloatingPanel.StageTrigger>
    );
};

export const FloatingPanelMaximize = (props: FloatingPanelStageTriggerProps) => {
    const { size = "icon-xs", variant = "ghost", ...rest } = props;
    const { resizable } = useFloatingPanelContext();

    if (!resizable) {
        return null;
    }

    return (
        <ArkFloatingPanel.StageTrigger {...rest} stage="maximized" asChild>
            <Button aria-label="Maximize" size={size} variant={variant}>
                <Maximize />
            </Button>
        </ArkFloatingPanel.StageTrigger>
    );
};

export const FloatingPanelRestore = (props: FloatingPanelStageTriggerProps) => {
    const { size = "icon-xs", variant = "outline", ...rest } = props;
    const { resizable } = useFloatingPanelContext();

    if (!resizable) {
        return null;
    }

    return (
        <ArkFloatingPanel.StageTrigger {...rest} stage="default" asChild>
            <Button aria-label="Restore" size={size} variant={variant}>
                <MinimizeIcon className="hidden group-data-maximized/floating-panel:block" />
                <MaximizeIcon className="hidden group-data-minimized/floating-panel:block" />
            </Button>
        </ArkFloatingPanel.StageTrigger>
    );
};

export const FloatingPanelTitle = (props: React.ComponentProps<typeof ArkFloatingPanel.Title>) => {
    const { className, ...rest } = props;

    return (
        <ArkFloatingPanel.Title
            className={cn(
                "min-w-0 flex-1",
                "flex items-center gap-2",
                "truncate whitespace-nowrap font-medium text-sm leading-none",
                className
            )}
            data-slot="floating-panel-title"
            {...rest}
        />
    );
};

// zag places each handle on its edge or corner but gives it no thickness, so
// without these sizes a drag can't find it. A disabled handle (on a maximized
// or minimized panel) lets the pointer through to the panel.
const resizeTriggerSizes = {
    e: "w-1.5",
    n: "h-1.5",
    ne: "size-3",
    nw: "size-3",
    s: "h-1.5",
    se: "size-3",
    sw: "size-3",
    w: "w-1.5"
} as const;

export const FloatingPanelResizeTrigger = (props: React.ComponentProps<typeof ArkFloatingPanel.ResizeTrigger>) => {
    const { axis, className, ...rest } = props;

    return (
        <ArkFloatingPanel.ResizeTrigger
            axis={axis}
            className={cn(resizeTriggerSizes[axis], "data-disabled:pointer-events-none", className)}
            data-slot="floating-panel-resize-trigger"
            {...rest}
        />
    );
};

export const FloatingPanelStageTrigger = (props: React.ComponentProps<typeof ArkFloatingPanel.StageTrigger>) => (
    <ArkFloatingPanel.StageTrigger data-slot="floating-panel-stage-trigger" {...props} />
);

export const FloatingPanelCloseTrigger = (props: React.ComponentProps<typeof ArkFloatingPanel.CloseTrigger>) => (
    <ArkFloatingPanel.CloseTrigger data-slot="floating-panel-close-trigger" {...props} />
);

interface FloatingPanelBodyProps extends React.ComponentProps<typeof ArkFloatingPanel.Body> {
    /**
     * Add a fade effect to the scroll area
     *
     * @default false
     */
    scrollFade?: boolean;
}

export const FloatingPanelBody = (props: FloatingPanelBodyProps) => {
    const { scrollFade = false, className, children, ...rest } = props;

    return (
        <ScrollArea scrollFade={scrollFade}>
            <ArkFloatingPanel.Body
                className={cn(
                    "flex flex-col gap-4",
                    "p-(--space)",
                    "overflow-auto",
                    "in-[[data-slot=floating-panel-content]:has([data-slot=floating-panel-footer]:not(.border-t))]:pb-1",
                    className
                )}
                data-slot="floating-panel-body"
                {...rest}
            >
                {children}
            </ArkFloatingPanel.Body>
        </ScrollArea>
    );
};

export const FloatingPanelFooter = (props: React.ComponentProps<typeof ark.div>) => {
    const { className, ...rest } = props;

    return (
        <ark.div
            className={cn(
                "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
                "sm:rounded-b-[calc(var(--radius-2xl)-1px)]",
                "px-(--space) py-4",
                "bg-muted/48",
                "border-t",
                className
            )}
            data-slot="floating-panel-footer"
            {...rest}
        />
    );
};
