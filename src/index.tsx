/// <reference types="Woby/dist/types/jsx/types" />

import { $, $$, useEffect, useMemo, CSSProperties, ObservableMaybe, type JSX } from 'woby'
import { customElement, defaults, ElementAttributes, HtmlBoolean, HtmlColor, HtmlLength, HtmlNumber, HtmlStyle } from 'woby'
import './input.css'

// export interface ProgressBarProps {
//     bgColor?: ObservableMaybe<string>
//     completed?: ObservableMaybe<string | number>
//     baseBgColor?: ObservableMaybe<string>
//     height?: ObservableMaybe<string>
//     width?: ObservableMaybe<string>
//     margin?: ObservableMaybe<string>
//     padding?: ObservableMaybe<string>
//     borderRadius?: ObservableMaybe<string>
//     labelAlignment?: ObservableMaybe<'left' | 'center' | 'right' | 'outside'>
//     labelColor?: ObservableMaybe<string>
//     labelSize?: ObservableMaybe<string>
//     isLabelVisible?: ObservableMaybe<boolean>
//     customLabelStyles?: ObservableMaybe<CSSProperties>
//     transitionDuration?: ObservableMaybe<string>
//     transitionTimingFunction?: ObservableMaybe<string>
//     className?: ObservableMaybe<string>
//     dir?: ObservableMaybe<'rtl' | 'ltr' | 'auto'>
//     ariaValuemin?: ObservableMaybe<number>
//     ariaValuemax?: ObservableMaybe<number>
//     ariaValuetext?: ObservableMaybe<string>
//     maxCompleted?: ObservableMaybe<number>
//     customLabel?: ObservableMaybe<string>
//     animateOnRender?: ObservableMaybe<boolean>
//     barContainerClassName?: ObservableMaybe<string>
//     completedClassName?: ObservableMaybe<string>
//     labelClassName?: ObservableMaybe<string>
//     initCompletedOnAnimation?: ObservableMaybe<string | number>
// }

// Define default props function for custom element
function def() {
    return {
        bgColor: $('#6a1b9a', HtmlColor) as ObservableMaybe<string> | undefined,
        completed: $(0, HtmlNumber) as ObservableMaybe<number> | undefined,
        baseBgColor: $('#e0e0de', HtmlColor) as ObservableMaybe<string> | undefined,
        height: $('20px', HtmlLength) as ObservableMaybe<string> | undefined,
        width: $('100%', HtmlLength) as ObservableMaybe<string> | undefined,
        margin: $('', HtmlLength) as ObservableMaybe<string> | undefined,
        padding: $('', HtmlLength) as ObservableMaybe<string> | undefined,
        borderRadius: $('50px', HtmlLength) as ObservableMaybe<string> | undefined,
        labelAlignment: $('right') as ObservableMaybe<string> | undefined,
        labelColor: $('#fff', HtmlColor) as ObservableMaybe<string> | undefined,
        labelSize: $('15px', HtmlLength) as ObservableMaybe<string> | undefined,
        isLabelVisible: $(true, HtmlBoolean) as ObservableMaybe<boolean> | undefined,
        customLabelStyles: $({}, HtmlStyle) as ObservableMaybe<JSX.Style> | undefined,
        transitionDuration: $('1s') as ObservableMaybe<string> | undefined,
        transitionTimingFunction: $('ease-in-out') as ObservableMaybe<string> | undefined,
        class: $('') as ObservableMaybe<string> | undefined,
        dir: $('ltr' as 'rtl' | 'ltr' | 'auto') as ObservableMaybe<string> | undefined,
        ariaValuemin: $(0, HtmlNumber) as ObservableMaybe<number> | undefined,
        ariaValuemax: $(100, HtmlNumber) as ObservableMaybe<number> | undefined,
        ariaValuetext: $(null as string | null) as ObservableMaybe<string> | undefined,
        maxCompleted: $(100, HtmlNumber) as ObservableMaybe<number> | undefined,
        customLabel: $('') as ObservableMaybe<string> | undefined,
        animateOnRender: $(false, HtmlBoolean) as ObservableMaybe<boolean> | undefined,
        barContainerClass: $('') as ObservableMaybe<string> | undefined,
        completedClass: $('') as ObservableMaybe<string> | undefined,
        labelClass: $('') as ObservableMaybe<string> | undefined,
        initCompletedOnAnimation: $(0, HtmlNumber) as ObservableMaybe<number> | undefined,
    }
}

export type ProgressBarProps = ReturnType<typeof def>

// Keep the existing is function
const is = (v: ObservableMaybe<boolean | string | undefined>) => HtmlLength.fromHtml($$(v) as any) ?? ''

export const ProgressBar = defaults(def, (props): JSX.Element => {
    // Extract props with defaults
    const {
        bgColor,
        completed,
        baseBgColor,
        height,
        width,
        margin,
        padding,
        borderRadius,
        labelAlignment,
        labelColor,
        labelSize,
        isLabelVisible,
        customLabelStyles,
        transitionDuration,
        transitionTimingFunction,
        class: className,
        dir,
        ariaValuemin,
        ariaValuemax,
        ariaValuetext,
        maxCompleted,
        customLabel,
        animateOnRender,
        barContainerClass,
        completedClass,
        labelClass,
        initCompletedOnAnimation,
    } = props

    const getAlignment = (alignmentOption: typeof labelAlignment) => {
        return useMemo(() => {
            if ($$(alignmentOption) === 'left')
                return 'flex-start'
            else if ($$(alignmentOption) === 'center')
                return 'center'
            else if ($$(alignmentOption) === 'right')
                return 'flex-end'
            else
                return null
        })
    }

    const alignment = getAlignment(labelAlignment)

    const initCompletedOnAnimationStr = useMemo(() =>
        typeof $$(initCompletedOnAnimation) === 'number'
            ? `${$$(initCompletedOnAnimation)}%`
            : $$(initCompletedOnAnimation)
    )

    const getFillerWidth = (maxCompletedValue: typeof maxCompleted, completedValue: typeof completed) => {
        return useMemo(() => {
            if ($$(maxCompletedValue)) {
                const ratio = Number($$(completedValue) ?? 0) / ($$(maxCompletedValue) ?? 100)
                return ratio > 1 ? '100%' : `${ratio * 100}%`
            }
            return initCompletedOnAnimationStr()
        })
    }

    const fillerWidth = getFillerWidth(maxCompleted, completed)

    const initWidth = $($$(initCompletedOnAnimationStr))

    const containerStyles = {
        height: height,
        background: baseBgColor,
        borderRadius: borderRadius,
        padding: padding,
        width: width,
        margin: margin,
        overflow: 'hidden',
    }

    const fillerStyles = {
        height: height,
        width: () => $$(animateOnRender) ? $$(initWidth) : $$(fillerWidth),
        background: bgColor,
        transition: () => `width ${$$(transitionDuration)} ${$$(transitionTimingFunction)}`,
        borderRadius: 'inherit',
        display: 'flex',
        alignItems: 'center',
        justifyContent: () => $$(labelAlignment) !== 'outside' && $$(alignment) ? $$(alignment) : 'normal',
    }

    const labelStyles = useMemo(() => ({
        padding: $$(labelAlignment) === 'outside' ? '0 0 0 5px' : '5px',
        color: labelColor,
        fontWeight: 'bold',
        fontSize: $$(labelSize),
        display: !is($$(isLabelVisible)) ? 'none' : 'initial',
        ...$$(customLabelStyles) as object,
    }))

    const outsideStyles = {
        display: () => $$(labelAlignment) === 'outside' ? 'flex' : 'initial',
        alignItems: () => $$(labelAlignment) === 'outside' ? 'center' : 'initial',
    }

    const completedStr = useMemo(() => typeof $$(completed) === 'number' ? `${$$(completed)}%` : `${$$(completed)}`)

    const labelStr = useMemo(() => $$(customLabel) ? $$(customLabel) : completedStr)

    useEffect(() => {
        if ($$(animateOnRender)) {
            requestAnimationFrame(() => initWidth($$(fillerWidth)))
        }
    })

    return <div
        style={() => $$(className) ? undefined : $$(outsideStyles)}
        class={className}
        dir={() => $$(dir) as 'rtl' | 'ltr' | 'auto'}
        role="progressbar"
        aria-valuenow={() => parseFloat($$(labelStr) as string)}
        aria-valuemin={ariaValuemin}
        aria-valuemax={ariaValuemax}
        aria-valuetext={() => $$(ariaValuetext) === null ? $$(labelStr) : $$(ariaValuetext)}
    >
        <div style={() => $$(barContainerClass) ? undefined : $$(containerStyles)} class={barContainerClass}>
            <div style={() => $$(completedClass) ? undefined : $$(fillerStyles)} class={completedClass}>
                {() => $$(labelAlignment) !== 'outside' && (
                    <span style={labelStyles} class={labelClass} >
                        {labelStr}
                    </span>
                )}
            </div>
        </div>
        {
            () => $$(labelAlignment) === 'outside' && (
                <span style={labelStyles} class={labelClass}>
                    {labelStr}
                </span>
            )
        }
    </div >
})

// Register as a custom element
customElement('progress-bar', ProgressBar)

// Augment JSX namespace for better TypeScript support
declare module 'woby' {
    namespace JSX {
        interface IntrinsicElements {
            /**
             * Progress bar custom element
             * 
             * A customizable progress bar component that can be used in both JSX and HTML.
             * 
             * The ElementAttributes<typeof ProgressBar> type automatically includes:
             * - All HTML attributes
             * - Component-specific props from ProgressBarProps
             * - Style properties via the style-* pattern (style$font-size in HTML, style-font-size in JSX)
             * - Nested properties via the nested-* pattern (not applicable for this component)
             */
            'progress-bar': ElementAttributes<typeof ProgressBar>
        }
    }
}