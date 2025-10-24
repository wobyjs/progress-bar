/// <reference types="Woby/dist/types/jsx/types" />

import { $, $$, useEffect, useMemo, CSSProperties, ObservableMaybe, type JSX } from 'woby'
import { customElement, defaults, ElementAttributes } from 'woby'
import { HtmlBoolean, HtmlColor, HtmlLength, HtmlNumber } from 'woby'
import './input.css'
import { HtmlStyle } from '../../soby/dist'

export interface ProgressBarProps {
    bgColor?: ObservableMaybe<string>
    completed?: ObservableMaybe<string | number>
    baseBgColor?: ObservableMaybe<string>
    height?: ObservableMaybe<string>
    width?: ObservableMaybe<string>
    margin?: ObservableMaybe<string>
    padding?: ObservableMaybe<string>
    borderRadius?: ObservableMaybe<string>
    labelAlignment?: ObservableMaybe<'left' | 'center' | 'right' | 'outside'>
    labelColor?: ObservableMaybe<string>
    labelSize?: ObservableMaybe<string>
    isLabelVisible?: ObservableMaybe<boolean>
    customLabelStyles?: ObservableMaybe<CSSProperties>
    transitionDuration?: ObservableMaybe<string>
    transitionTimingFunction?: ObservableMaybe<string>
    className?: ObservableMaybe<string>
    dir?: ObservableMaybe<'rtl' | 'ltr' | 'auto'>
    ariaValuemin?: ObservableMaybe<number>
    ariaValuemax?: ObservableMaybe<number>
    ariaValuetext?: ObservableMaybe<string>
    maxCompleted?: ObservableMaybe<number>
    customLabel?: ObservableMaybe<string>
    animateOnRender?: ObservableMaybe<boolean>
    barContainerClassName?: ObservableMaybe<string>
    completedClassName?: ObservableMaybe<string>
    labelClassName?: ObservableMaybe<string>
    initCompletedOnAnimation?: ObservableMaybe<string | number>
}

// Define default props function for custom element
function def() {
    return {
        bgColor: $('#6a1b9a', HtmlColor),
        completed: $(0, HtmlNumber),
        baseBgColor: $('#e0e0de', HtmlColor),
        height: $('20px', HtmlLength),
        width: $('100%', HtmlLength),
        margin: $('', HtmlLength),
        padding: $('', HtmlLength),
        borderRadius: $('50px', HtmlLength),
        labelAlignment: $('right'),
        labelColor: $('#fff', HtmlColor),
        labelSize: $('15px', HtmlLength),
        isLabelVisible: $(true, HtmlBoolean),
        customLabelStyles: $({}, HtmlStyle),
        transitionDuration: $('1s'),
        transitionTimingFunction: $('ease-in-out'),
        class: $(''),
        dir: $('ltr' as 'rtl' | 'ltr' | 'auto'),
        ariaValuemin: $(0, HtmlNumber),
        ariaValuemax: $(100, HtmlNumber),
        ariaValuetext: $(null as string | null),
        maxCompleted: $(100, HtmlNumber),
        customLabel: $(''),
        animateOnRender: $(false, HtmlBoolean),
        barContainerClass: $(''),
        completedClass: $(''),
        labelClass: $(''),
        initCompletedOnAnimation: $(0, HtmlNumber),
    }
}

// Keep the existing is function
const is = (v: ObservableMaybe<boolean | string | undefined>) => HtmlLength.fromHtml($$(v) as any)

export const ProgressBar = defaults(def, (props: ReturnType<typeof def>): JSX.Element => {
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
                const ratio = Number($$(completedValue) ?? 0) / $$(maxCompletedValue)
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

    useEffect(() => { console.log('labelSize', $$(labelSize)) })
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
        {() => $$(labelAlignment) === 'outside' && (
            <span style={labelStyles} class={labelClass}>
                {labelStr}
            </span>
        )}
    </div>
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