// Generated lesson model closure. Run yarn lesson-editor:contracts; do not edit.
import {
    componentSchema,
    patternCheck,
    finiteJsonSchema,
    missingConstraints,
    propertySchema,
    refineConstraints,
    structuralInputSchema,
} from '@signalsafe/api-philosophy/runtime';

import { schemas } from './semantics.gen';

import * as z from 'zod';

const createValidatorSchema27 = () =>
    z.iso
        .datetime({ offset: true, local: true })
        .min(20)
        .max(27)
        .check(
            patternCheck(String.raw`^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?Z(?![\s\S])`)
        );

const createValidatorSchema26 = () =>
    z
        .enum([
            'none',
            'link',
            'toggle',
            'show',
            'hide',
            'select-tab',
            'next-slide',
            'previous-slide',
        ])
        .optional()
        .default('none');

const createValidatorSchema25 = () =>
    z
        .enum([
            'primary',
            'secondary',
            'success',
            'info',
            'warning',
            'danger',
            'light',
            'dark',
            'body',
            'transparent',
        ])
        .nullish();

const createValidatorSchema24 = () =>
    z
        .array(
            z.union([
                zSlideHeading,
                zSlideParagraph,
                zSlideCallout,
                zSlideImage,
                zSlideRow,
                zSlideColumn,
                zBootstrapBlock,
                zInteractionBlock,
            ])
        )
        .max(100);

const createValidatorSchema17 = () =>
    z
        .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
        .nullish();

const createValidatorSchema16 = () =>
    z
        .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
        .optional()
        .default('primary');

const createValidatorSchema5 = () =>
    z
        .string()
        .refine((value) => Array.from(value).length <= 32)
        .check(patternCheck(String.raw`^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|%)(?![\s\S])`))
        .nullish();

const createValidatorSchema3 = () =>
    z
        .string()
        .check(
            patternCheck(
                String.raw`^(?:[1-9]\d{0,17}|[1-8]\d{18}|9[0-1]\d{17}|92[0-1]\d{16}|922[0-2]\d{15}|9223[0-2]\d{14}|92233[0-6]\d{13}|922337[0-1]\d{12}|92233720[0-2]\d{10}|922337203[0-5]\d{9}|9223372036[0-7]\d{8}|92233720368[0-4]\d{7}|922337203685[0-3]\d{6}|9223372036854[0-6]\d{5}|92233720368547[0-6]\d{4}|922337203685477[0-4]\d{3}|9223372036854775[0-7]\d{2}|922337203685477580[0-6]|9223372036854775807)(?![\s\S])`
            )
        );

const createValidatorSchema2 = () =>
    z
        .union([
            z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
            z
                .string()
                .refine((value) => Array.from(value).length <= 32)
                .check(patternCheck(String.raw`^(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em|%)(?![\s\S])`)),
        ])
        .nullish();

const createValidatorSchema1 = () =>
    z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
        .refine((value) => Array.from(value).length === 36)
        .check(
            patternCheck(
                String.raw`^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![\s\S])`
            )
        );

const createValidatorShape0 = () => ({
    lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
    marginBottom: createValidatorSchema2(),
    marginEnd: createValidatorSchema2(),
    marginLg: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginMd: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginSm: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginStart: createValidatorSchema2(),
    marginTop: createValidatorSchema2(),
    marginXl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginXxl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    maxHeight: createValidatorSchema5(),
    maxWidth: createValidatorSchema5(),
    minHeight: createValidatorSchema5(),
    minWidth: createValidatorSchema5(),
    objectPosition: z.enum(['center', 'top', 'bottom', 'left', 'right']).nullish(),
    opacity: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(0)
        .lte(100)
        .nullish(),
    overflow: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    overflowX: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    overflowY: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    paddingBottom: createValidatorSchema2(),
    paddingEnd: createValidatorSchema2(),
    paddingLg: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingMd: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingSm: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingStart: createValidatorSchema2(),
    paddingTop: createValidatorSchema2(),
    paddingXl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingXxl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    parentId: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100)
        .nullish(),
});

const createValidatorShape1 = () => ({
    marginBottom: createValidatorSchema2(),
    marginEnd: createValidatorSchema2(),
    marginLg: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginMd: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginSm: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginStart: createValidatorSchema2(),
    marginTop: createValidatorSchema2(),
    marginXl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginXxl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    maxHeight: createValidatorSchema5(),
    maxWidth: createValidatorSchema5(),
    minHeight: createValidatorSchema5(),
    minWidth: createValidatorSchema5(),
});

const createValidatorShape2 = () => ({
    objectPosition: z.enum(['center', 'top', 'bottom', 'left', 'right']).nullish(),
    opacity: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(0)
        .lte(100)
        .nullish(),
    overflow: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    overflowX: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    overflowY: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    paddingBottom: createValidatorSchema2(),
    paddingEnd: createValidatorSchema2(),
    paddingLg: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingMd: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingSm: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingStart: createValidatorSchema2(),
    paddingTop: createValidatorSchema2(),
    paddingXl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingXxl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    parentId: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100)
        .nullish(),
});

const createValidatorShape3 = () => ({
    overflow: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    overflowX: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    overflowY: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    paddingBottom: createValidatorSchema2(),
    paddingEnd: createValidatorSchema2(),
    paddingLg: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingMd: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingSm: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingStart: createValidatorSchema2(),
    paddingTop: createValidatorSchema2(),
    paddingXl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingXxl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    parentId: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100)
        .nullish(),
});

const createValidatorShape4 = () => ({
    lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
    marginBottom: createValidatorSchema2(),
    marginEnd: createValidatorSchema2(),
    marginLg: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginMd: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginSm: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginStart: createValidatorSchema2(),
    marginTop: createValidatorSchema2(),
    marginXl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    marginXxl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
});

const createValidatorShape5 = () => ({
    paddingBottom: createValidatorSchema2(),
    paddingEnd: createValidatorSchema2(),
    paddingLg: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingMd: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingSm: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingStart: createValidatorSchema2(),
    paddingTop: createValidatorSchema2(),
    paddingXl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
    paddingXxl: z
        .string()
        .refine((value) => Array.from(value).length <= 160)
        .nullish(),
});

const createValidatorShape6 = () => ({
    display: z
        .enum(['none', 'block', 'inline', 'inline-block', 'flex', 'inline-flex', 'grid'])
        .nullish(),
    displayHeading: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(6)
        .nullish(),
    displayLg: z
        .enum(['none', 'block', 'inline', 'inline-block', 'flex', 'inline-flex', 'grid'])
        .nullish(),
    displayMd: z
        .enum(['none', 'block', 'inline', 'inline-block', 'flex', 'inline-flex', 'grid'])
        .nullish(),
    displaySm: z
        .enum(['none', 'block', 'inline', 'inline-block', 'flex', 'inline-flex', 'grid'])
        .nullish(),
    displayXl: z
        .enum(['none', 'block', 'inline', 'inline-block', 'flex', 'inline-flex', 'grid'])
        .nullish(),
    displayXxl: z
        .enum(['none', 'block', 'inline', 'inline-block', 'flex', 'inline-flex', 'grid'])
        .nullish(),
});

const createValidatorShape7 = () => ({
    alignSelf: z.enum(['auto', 'start', 'end', 'center', 'baseline', 'stretch']).nullish(),
    alignment: z.enum(['start', 'center', 'end']).nullish(),
    ariaLabel: z
        .string()
        .refine((value) => Array.from(value).length <= 1000)
        .nullish(),
    background: createValidatorSchema25(),
    border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
    borderColor: createValidatorSchema17(),
    borderWidth: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(5)
        .nullish(),
});

const createValidatorShape8 = () => ({
    background: createValidatorSchema25(),
    border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
    borderColor: createValidatorSchema17(),
    borderWidth: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(5)
        .nullish(),
});

const createValidatorShape9 = () => ({
    textColor: z
        .enum([
            'primary',
            'secondary',
            'success',
            'danger',
            'warning',
            'info',
            'light',
            'dark',
            'body',
            'muted',
            'white',
        ])
        .nullish(),
    textDecoration: z.enum(['none', 'underline', 'line-through']).nullish(),
    textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
    textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
});

const createValidatorShape10 = () => ({
    flexGrow: z.boolean().nullish(),
    flexShrink: z.boolean().nullish(),
    fontSize: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(6)
        .nullish(),
    fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
    heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    id: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100),
});

const createValidatorShape11 = () => ({
    fontSize: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(6)
        .nullish(),
    fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
    heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    id: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100),
});

const createValidatorShape12 = () => ({
    flexGrow: z.boolean().nullish(),
    flexShrink: z.boolean().nullish(),
    fontSize: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(6)
        .nullish(),
    fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
    heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
});

const createValidatorShape13 = () => ({
    maxHeight: createValidatorSchema5(),
    maxWidth: createValidatorSchema5(),
});

const createValidatorShape14 = () => ({
    minHeight: createValidatorSchema5(),
    minWidth: createValidatorSchema5(),
});

const createValidatorShape15 = () => ({
    overflow: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    overflowX: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
    overflowY: z.enum(['visible', 'hidden', 'auto', 'scroll']).nullish(),
});

const createValidatorShape16 = () => ({
    flexGrow: z.boolean().nullish(),
    flexShrink: z.boolean().nullish(),
    fontSize: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(6)
        .nullish(),
    fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
});

const createValidatorShape17 = () => ({
    alignSelf: z.enum(['auto', 'start', 'end', 'center', 'baseline', 'stretch']).nullish(),
    alignment: z.enum(['start', 'center', 'end']).nullish(),
    ariaLabel: z
        .string()
        .refine((value) => Array.from(value).length <= 1000)
        .nullish(),
});

const createValidatorShape18 = () => ({
    rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
    shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
    spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
});

const createValidatorShape19 = () => ({
    rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
    shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
});

const createValidatorShape20 = () => ({
    objectPosition: z.enum(['center', 'top', 'bottom', 'left', 'right']).nullish(),
    opacity: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(0)
        .lte(100)
        .nullish(),
});

const createValidatorShape21 = () => ({
    alignSelf: z.enum(['auto', 'start', 'end', 'center', 'baseline', 'stretch']).nullish(),
    alignment: z.enum(['start', 'center', 'end']).nullish(),
});

const createValidatorShape22 = () => ({
    verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
    widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
});

const createValidatorShape23 = () => ({
    heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    id: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100),
});

const createValidatorShape24 = () => ({
    id: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100),
    lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
});

const createValidatorShape25 = () => ({
    shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
    spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
});

const createValidatorShape34 = () => ({
    release_id: createValidatorSchema1(),
    template_id: createValidatorSchema1(),
    version: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(2147483647),
});

const createValidatorShape42 = () => ({
    label: z
        .string()
        .refine((value) => Array.from(value).length <= 2000)
        .optional()
        .default(''),
    lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
});

const createValidatorShape50 = () => ({
    size: z.enum(['sm', 'lg']).nullish(),
    spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
    targetId: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100)
        .nullish(),
    targetKey: z
        .string()
        .refine((value) => Array.from(value).length <= 200)
        .nullish(),
    text: z
        .string()
        .refine((value) => Array.from(value).length <= 2000)
        .optional()
        .default('Button'),
});

const createValidatorShape51 = () => ({
    captionsLabel: z
        .string()
        .refine((value) => Array.from(value).length <= 2000)
        .optional()
        .default('Captions'),
    captionsLanguage: z
        .string()
        .refine((value) => Array.from(value).length >= 1)
        .refine((value) => Array.from(value).length <= 100)
        .optional()
        .default('en'),
    captionsSrc: z
        .string()
        .refine((value) => Array.from(value).length <= 2048)
        .optional()
        .default(''),
    controls: z.boolean().optional().default(true),
});

const createValidatorShape60 = () => ({
    rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
    rowSpan: z
        .number()
        .refine(Number.isInteger, { message: 'Expected integer' })
        .gte(1)
        .lte(100)
        .optional()
        .default(1),
});

const createValidatorShape61 = () => ({
    alt: z.string().refine((value) => Array.from(value).length <= 1000),
    ariaLabel: z
        .string()
        .refine((value) => Array.from(value).length <= 1000)
        .nullish(),
    aspectRatio: z.enum(['1x1', '4x3', '16x9', '21x9']).nullish(),
});

const createValidatorShape67 = () => ({
    lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
    loop: z.boolean().optional().default(false),
});

export const zAccordionItemProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        eventKey: z.string().refine((value) => Array.from(value).length <= 200),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        title: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape22(),
    })
    .strict();

export const zAccordionProps = z
    .object({
        ...createValidatorShape21(),
        alwaysOpen: z.boolean().optional().default(false),
        ariaLabel: z
            .string()
            .refine((value) => Array.from(value).length <= 1000)
            .nullish(),
        ...createValidatorShape8(),
        defaultActiveKey: z
            .string()
            .refine((value) => Array.from(value).length <= 200)
            .optional()
            .default(''),
        ...createValidatorShape6(),
        flexGrow: z.boolean().nullish(),
        flexShrink: z.boolean().nullish(),
        flush: z.boolean().optional().default(false),
        ...createValidatorShape11(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zAlertProps = z
    .object({
        ...createValidatorShape7(),
        dismissible: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        variant: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .optional()
            .default('info'),
        ...createValidatorShape22(),
    })
    .strict();

export const zAudioProps = z
    .object({
        ...createValidatorShape17(),
        autoPlay: z.boolean().optional().default(false),
        ...createValidatorShape8(),
        ...createValidatorShape51(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape67(),
        ...createValidatorShape1(),
        muted: z.boolean().optional().default(false),
        ...createValidatorShape2(),
        ...createValidatorShape18(),
        src: z
            .string()
            .refine((value) => Array.from(value).length <= 2048)
            .optional()
            .default(''),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zBadgeProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        element: z.enum(['div', 'span']).optional().default('span'),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        pill: z.boolean().optional().default(false),
        ...createValidatorShape18(),
        text: z.string().refine((value) => Array.from(value).length <= 2000),
        ...createValidatorShape9(),
        variant: createValidatorSchema16(),
        ...createValidatorShape22(),
    })
    .strict();

export const zBootstrapProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zBreadcrumbItemProps = z
    .object({
        active: z.boolean().optional().default(false),
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape12(),
        href: z
            .string()
            .refine((value) => Array.from(value).length <= 2048)
            .nullish(),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zBreadcrumbProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zButtonGroupProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape19(),
        size: z.enum(['sm', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        ...createValidatorShape9(),
        vertical: z.boolean().optional().default(false),
        ...createValidatorShape22(),
    })
    .strict();

export const zButtonProps = z
    .object({
        action: createValidatorSchema26(),
        ...createValidatorShape7(),
        disabled: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape12(),
        href: z
            .string()
            .refine((value) => Array.from(value).length <= 2048)
            .nullish(),
        ...createValidatorShape24(),
        ...createValidatorShape1(),
        newWindow: z.boolean().optional().default(false),
        ...createValidatorShape20(),
        outline: z.boolean().optional().default(false),
        ...createValidatorShape3(),
        ...createValidatorShape19(),
        ...createValidatorShape50(),
        ...createValidatorShape9(),
        variant: createValidatorSchema16(),
        ...createValidatorShape22(),
    })
    .strict();

export const zCardImageProps = z
    .object({
        ...createValidatorShape21(),
        ...createValidatorShape61(),
        ...createValidatorShape8(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        ...createValidatorShape1(),
        objectFit: z.enum(['contain', 'cover', 'fill', 'scale-down', 'none']).nullish(),
        ...createValidatorShape2(),
        position: z.enum(['top', 'bottom']).optional().default('top'),
        ...createValidatorShape18(),
        src: z.string().refine((value) => Array.from(value).length <= 2048),
        ...createValidatorShape9(),
        thumbnail: z.boolean().nullish(),
        ...createValidatorShape22(),
    })
    .strict();

export const zCardLinkProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape12(),
        href: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 2048),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z.string().refine((value) => Array.from(value).length <= 2000),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zCardSubtitleProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        element: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']).optional().default('h6'),
        ...createValidatorShape16(),
        format: z.enum(['plain', 'html']),
        ...createValidatorShape23(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zCardTitleProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        element: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']).optional().default('h5'),
        ...createValidatorShape16(),
        format: z.enum(['plain', 'html']),
        ...createValidatorShape23(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zCarouselItemProps = z
    .object({
        ...createValidatorShape7(),
        caption: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape6(),
        eventKey: z.string().refine((value) => Array.from(value).length <= 200),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        title: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape22(),
    })
    .strict();

export const zCarouselProps = z
    .object({
        ...createValidatorShape7(),
        controls: z.boolean().optional().default(true),
        defaultActiveKey: z
            .string()
            .refine((value) => Array.from(value).length <= 200)
            .optional()
            .default(''),
        ...createValidatorShape6(),
        fade: z.boolean().optional().default(false),
        ...createValidatorShape10(),
        indicators: z.boolean().optional().default(true),
        interval: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(120000)
            .optional()
            .default(0),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zContainerProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        flexGrow: z.boolean().nullish(),
        flexShrink: z.boolean().nullish(),
        fluid: z
            .union([z.boolean(), z.enum(['sm', 'md', 'lg', 'xl', 'xxl'])])
            .optional()
            .default(false),
        ...createValidatorShape11(),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        ...createValidatorShape1(),
        ...createValidatorShape20(),
        ...createValidatorShape15(),
        padding: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .optional()
            .default(3),
        ...createValidatorShape5(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zContentListProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        inline: z.boolean().optional().default(false),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        ...createValidatorShape1(),
        ...createValidatorShape20(),
        ordered: z.boolean().optional().default(false),
        ...createValidatorShape3(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        unstyled: z.boolean().optional().default(false),
        ...createValidatorShape22(),
    })
    .strict();

export const zDividerProps = z
    .object({
        ...createValidatorShape7(),
        direction: z.enum(['horizontal', 'vertical']).optional().default('horizontal'),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zDropdownItemProps = z
    .object({
        action: createValidatorSchema26(),
        ...createValidatorShape7(),
        disabled: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape12(),
        href: z
            .string()
            .refine((value) => Array.from(value).length <= 2048)
            .nullish(),
        ...createValidatorShape24(),
        ...createValidatorShape1(),
        newWindow: z.boolean().optional().default(false),
        ...createValidatorShape20(),
        outline: z.boolean().optional().default(false),
        ...createValidatorShape3(),
        ...createValidatorShape19(),
        ...createValidatorShape50(),
        ...createValidatorShape9(),
        variant: createValidatorSchema16(),
        ...createValidatorShape22(),
    })
    .strict();

export const zDropdownProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default('Options'),
        ...createValidatorShape9(),
        variant: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .optional()
            .default('secondary'),
        ...createValidatorShape22(),
    })
    .strict();

export const zEmbedProps = z
    .object({
        ...createValidatorShape21(),
        allowFullScreen: z.boolean().optional().default(true),
        ariaLabel: z
            .string()
            .refine((value) => Array.from(value).length <= 1000)
            .nullish(),
        ...createValidatorShape8(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        src: z
            .string()
            .refine((value) => Array.from(value).length <= 2048)
            .optional()
            .default(''),
        ...createValidatorShape9(),
        title: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape22(),
    })
    .strict();

export const zGroupProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        element: z.enum(['div', 'section', 'article', 'aside']).optional().default('div'),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zJsonValueInput = finiteJsonSchema;

export const zJsonObjectInput = z.record(z.string(), zJsonValueInput);

export const zLessonSimulatorStaffDraftSource = z
    .object({
        draft_id: createValidatorSchema1(),
        kind: z.literal('staff-draft'),
        name: z.string().refine((value) => Array.from(value).length <= 200),
        template_id: createValidatorSchema1(),
        updated_at: createValidatorSchema27(),
    })
    .strict();

export const zLessonSimulatorStaffReleaseSource = z
    .object({
        digest: z
            .string()
            .refine((value) => Array.from(value).length === 64)
            .check(patternCheck(String.raw`^[0-9a-f]{64}(?![\s\S])`)),
        kind: z.literal('staff-release'),
        name: z.string().refine((value) => Array.from(value).length <= 200),
        ...createValidatorShape34(),
    })
    .strict();

export const zListGroupItemProps = z
    .object({
        active: z.boolean().optional().default(false),
        ...createValidatorShape7(),
        disabled: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        variant: createValidatorSchema17(),
        ...createValidatorShape22(),
    })
    .strict();

export const zListGroupProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        flexGrow: z.boolean().nullish(),
        flexShrink: z.boolean().nullish(),
        flush: z.boolean().optional().default(false),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        horizontal: z.boolean().optional().default(false),
        horizontalBreakpoint: z.enum(['sm', 'md', 'lg', 'xl', 'xxl']).nullish(),
        ...createValidatorShape24(),
        ...createValidatorShape1(),
        numbered: z.boolean().optional().default(false),
        ...createValidatorShape2(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zModalProps = z
    .object({
        ...createValidatorShape7(),
        centered: z.boolean().optional().default(true),
        closeButton: z.boolean().optional().default(true),
        defaultOpen: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        scrollable: z.boolean().optional().default(true),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        size: z.enum(['sm', 'lg', 'xl', 'fullscreen']).optional().default('lg'),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        ...createValidatorShape9(),
        title: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape22(),
    })
    .strict();

export const zOffcanvasProps = z
    .object({
        ...createValidatorShape17(),
        backdrop: z.boolean().optional().default(true),
        ...createValidatorShape8(),
        closeButton: z.boolean().optional().default(true),
        defaultOpen: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        placement: z.enum(['start', 'end', 'top', 'bottom']).optional().default('end'),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        title: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape22(),
    })
    .strict();

export const zPopoverProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        placement: z.enum(['top', 'bottom', 'start', 'end']).optional().default('end'),
        ...createValidatorShape18(),
        text: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape9(),
        title: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape22(),
    })
    .strict();

export const zPracticeCheckProps = z
    .object({
        ...createValidatorShape7(),
        defaultChecked: z.boolean().optional().default(false),
        disabled: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape42(),
        ...createValidatorShape1(),
        name: z
            .string()
            .refine((value) => Array.from(value).length <= 200)
            .optional()
            .default(''),
        ...createValidatorShape2(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        type: z.enum(['checkbox', 'switch', 'radio']).optional().default('checkbox'),
        ...createValidatorShape22(),
    })
    .strict();

export const zPracticeInputProps = z
    .object({
        ...createValidatorShape7(),
        defaultValue: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        disabled: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        label: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape0(),
        placeholder: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        required: z.boolean().optional().default(false),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        type: z.enum(['text', 'email', 'number', 'textarea']).optional().default('text'),
        ...createValidatorShape22(),
    })
    .strict();

export const zPracticeOption = z
    .object({
        disabled: z.boolean().optional().default(false),
        label: z.string().refine((value) => Array.from(value).length <= 2000),
        value: z.string().refine((value) => Array.from(value).length <= 200),
    })
    .strict();

export const zPracticeRangeProps = z
    .object({
        ...createValidatorShape7(),
        defaultValue: z.number().optional().default(50),
        disabled: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        label: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape4(),
        max: z.number().optional().default(100),
        ...createValidatorShape13(),
        min: z.number().optional().default(0),
        ...createValidatorShape14(),
        ...createValidatorShape2(),
        ...createValidatorShape18(),
        step: z.number().gt(0).optional().default(1),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zPracticeSelectProps = z
    .object({
        ...createValidatorShape7(),
        defaultValue: z
            .string()
            .refine((value) => Array.from(value).length <= 200)
            .optional()
            .default(''),
        disabled: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape42(),
        ...createValidatorShape1(),
        ...createValidatorShape20(),
        options: z.array(zPracticeOption).max(50).optional(),
        ...createValidatorShape3(),
        required: z.boolean().optional().default(false),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zProgressProps = z
    .object({
        ...createValidatorShape21(),
        animated: z.boolean().optional().default(false),
        ariaLabel: z
            .string()
            .refine((value) => Array.from(value).length <= 1000)
            .nullish(),
        ...createValidatorShape8(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        label: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape4(),
        max: z.number().optional().default(100),
        ...createValidatorShape13(),
        min: z.number().optional().default(0),
        ...createValidatorShape14(),
        ...createValidatorShape2(),
        ...createValidatorShape18(),
        striped: z.boolean().optional().default(false),
        ...createValidatorShape9(),
        value: z.number().optional().default(0),
        variant: createValidatorSchema16(),
        ...createValidatorShape22(),
    })
    .strict();

export const zRatioProps = z
    .object({
        ...createValidatorShape17(),
        aspectRatio: z.enum(['1x1', '4x3', '16x9', '21x9']).optional().default('16x9'),
        ...createValidatorShape8(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zRevealProps = z
    .object({
        ...createValidatorShape7(),
        defaultOpen: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zRichTextProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape16(),
        format: z.enum(['plain', 'html']),
        ...createValidatorShape23(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSemanticTextProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        element: z.enum(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'span', 'lead']),
        ...createValidatorShape16(),
        format: z.enum(['plain', 'html']),
        ...createValidatorShape23(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideAccordion = z
    .object({
        props: zAccordionProps,
        type: z.literal('Accordion'),
    })
    .strict();

export const zSlideAccordionItem = z
    .object({
        props: zAccordionItemProps,
        type: z.literal('AccordionItem'),
    })
    .strict();

export const zSlideAlert = z
    .object({
        props: zAlertProps,
        type: z.literal('Alert'),
    })
    .strict();

export const zSlideAudio = z
    .object({
        props: zAudioProps,
        type: z.literal('Audio'),
    })
    .strict();

export const zSlideBadge = z
    .object({
        props: zBadgeProps,
        type: z.literal('Badge'),
    })
    .strict();

export const zSlideBlockquote = z
    .object({
        props: zBootstrapProps,
        type: z.literal('Blockquote'),
    })
    .strict();

export const zSlideBreadcrumb = z
    .object({
        props: zBreadcrumbProps,
        type: z.literal('Breadcrumb'),
    })
    .strict();

export const zSlideBreadcrumbItem = z
    .object({
        props: zBreadcrumbItemProps,
        type: z.literal('BreadcrumbItem'),
    })
    .strict();

export const zSlideButton = z
    .object({
        props: zButtonProps,
        type: z.literal('Button'),
    })
    .strict();

export const zSlideButtonGroup = z
    .object({
        props: zButtonGroupProps,
        type: z.literal('ButtonGroup'),
    })
    .strict();

export const zSlideCalloutProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape12(),
        hideAfterSeconds: z.number().gte(0).lte(120),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        ...createValidatorShape0(),
        ...createValidatorShape19(),
        showAfterSeconds: z.number().gte(0).lte(120),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
        ...createValidatorShape9(),
        variant: z.enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger']).nullish(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideCallout = z
    .object({
        props: zSlideCalloutProps,
        type: z.literal('Callout'),
    })
    .strict();

export const zSlideCard = z
    .object({
        props: zBootstrapProps,
        type: z.literal('Card'),
    })
    .strict();

export const zSlideCardBody = z
    .object({
        props: zBootstrapProps,
        type: z.literal('CardBody'),
    })
    .strict();

export const zSlideCardFooter = z
    .object({
        props: zBootstrapProps,
        type: z.literal('CardFooter'),
    })
    .strict();

export const zSlideCardGroup = z
    .object({
        props: zBootstrapProps,
        type: z.literal('CardGroup'),
    })
    .strict();

export const zSlideCardHeader = z
    .object({
        props: zBootstrapProps,
        type: z.literal('CardHeader'),
    })
    .strict();

export const zSlideCardImage = z
    .object({
        props: zCardImageProps,
        type: z.literal('CardImage'),
    })
    .strict();

export const zSlideCardImageOverlay = z
    .object({
        props: zBootstrapProps,
        type: z.literal('CardImageOverlay'),
    })
    .strict();

export const zSlideCardLink = z
    .object({
        props: zCardLinkProps,
        type: z.literal('CardLink'),
    })
    .strict();

export const zSlideCardSubtitle = z
    .object({
        props: zCardSubtitleProps,
        type: z.literal('CardSubtitle'),
    })
    .strict();

export const zSlideCardText = z
    .object({
        props: zRichTextProps,
        type: z.literal('CardText'),
    })
    .strict();

export const zSlideCardTitle = z
    .object({
        props: zCardTitleProps,
        type: z.literal('CardTitle'),
    })
    .strict();

export const zSlideCarousel = z
    .object({
        props: zCarouselProps,
        type: z.literal('Carousel'),
    })
    .strict();

export const zSlideCarouselItem = z
    .object({
        props: zCarouselItemProps,
        type: z.literal('CarouselItem'),
    })
    .strict();

export const zSlideCite = z
    .object({
        props: zBootstrapProps,
        type: z.literal('Cite'),
    })
    .strict();

export const zSlideColumnProps = z
    .object({
        alignSelf: z.enum(['auto', 'start', 'end', 'center', 'baseline', 'stretch']).nullish(),
        ariaLabel: z
            .string()
            .refine((value) => Array.from(value).length <= 1000)
            .nullish(),
        ...createValidatorShape8(),
        ...createValidatorShape6(),
        extraExtraLargeOffset: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(11)
            .nullish(),
        extraExtraLargeOrder: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        extraExtraLargeWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
        extraExtraLargeWidthMode: z.enum(['fixed', 'equal', 'auto']).nullish(),
        extraLargeOffset: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(11)
            .nullish(),
        extraLargeOrder: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        extraLargeWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
        extraLargeWidthMode: z.enum(['fixed', 'equal', 'auto']).nullish(),
        ...createValidatorShape10(),
        largeOffset: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(11)
            .nullish(),
        largeOrder: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        largeWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
        largeWidthMode: z.enum(['fixed', 'equal', 'auto']).nullish(),
        ...createValidatorShape4(),
        ...createValidatorShape13(),
        mediumOffset: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(11)
            .nullish(),
        mediumOrder: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        mediumWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
        mediumWidthMode: z.enum(['fixed', 'equal', 'auto']).nullish(),
        ...createValidatorShape14(),
        mobileWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12),
        mobileWidthMode: z.enum(['fixed', 'equal', 'auto']).nullish(),
        objectPosition: z.enum(['center', 'top', 'bottom', 'left', 'right']).nullish(),
        offset: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(11)
            .nullish(),
        opacity: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(100)
            .nullish(),
        order: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        ...createValidatorShape15(),
        ...createValidatorShape5(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        ...createValidatorShape19(),
        smallOffset: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(11)
            .nullish(),
        smallOrder: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        smallWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
        smallWidthMode: z.enum(['fixed', 'equal', 'auto']).nullish(),
        ...createValidatorShape9(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        width: z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(1).lte(12),
        widthMode: z.enum(['fixed', 'equal', 'auto']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zSlideColumn = z
    .object({
        props: zSlideColumnProps,
        type: z.literal('Column'),
    })
    .strict();

export const zSlideContainer = z
    .object({
        props: zContainerProps,
        type: z.literal('Container'),
    })
    .strict();

export const zSlideContentList = z
    .object({
        props: zContentListProps,
        type: z.literal('ContentList'),
    })
    .strict();

export const zSlideContentListItem = z
    .object({
        props: zBootstrapProps,
        type: z.literal('ContentListItem'),
    })
    .strict();

export const zSlideCursorComponentAnchor = z
    .object({
        componentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        kind: z.literal('component'),
    })
    .strict();

export const zSlideCursorRecordAnchor = z
    .object({
        anchor: z.enum([
            'email-row',
            'email-body',
            'conversation-row',
            'conversation-body',
            'contact-row',
            'contact-detail',
            'browser-page',
        ]),
        kind: z.literal('simulator'),
        recordId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 1000),
    })
    .strict();

export const zSlideCursorScreenAnchor = z
    .object({
        anchor: z.enum(['screen', 'home-control']),
        kind: z.literal('simulator'),
    })
    .strict();

export const zSlideCursorAnchor = z.union([
    zSlideCursorComponentAnchor,
    zSlideCursorScreenAnchor,
    zSlideCursorRecordAnchor,
]);

export const zSlideCursorEvent = z
    .object({
        atMs: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(120000),
        click: z.boolean(),
        color: z
            .string()
            .refine((value) => Array.from(value).length === 7)
            .check(patternCheck(String.raw`^#[0-9a-fA-F]{6}(?![\s\S])`)),
        command: z.literal('cursor'),
        durationMs: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(100)
            .lte(120000),
        from: zSlideCursorAnchor,
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        rotationDegrees: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(-180)
            .lte(180),
        to: zSlideCursorAnchor,
    })
    .strict();

export const zSlideDescriptionDetails = z
    .object({
        props: zBootstrapProps,
        type: z.literal('DescriptionDetails'),
    })
    .strict();

export const zSlideDescriptionList = z
    .object({
        props: zBootstrapProps,
        type: z.literal('DescriptionList'),
    })
    .strict();

export const zSlideDescriptionTerm = z
    .object({
        props: zBootstrapProps,
        type: z.literal('DescriptionTerm'),
    })
    .strict();

export const zSlideDivider = z
    .object({
        props: zDividerProps,
        type: z.literal('Divider'),
    })
    .strict();

export const zSlideDropdown = z
    .object({
        props: zDropdownProps,
        type: z.literal('Dropdown'),
    })
    .strict();

export const zSlideDropdownItem = z
    .object({
        props: zDropdownItemProps,
        type: z.literal('DropdownItem'),
    })
    .strict();

export const zSlideEmbed = z
    .object({
        props: zEmbedProps,
        type: z.literal('Embed'),
    })
    .strict();

export const zSlideFigcaption = z
    .object({
        props: zBootstrapProps,
        type: z.literal('Figcaption'),
    })
    .strict();

export const zSlideFigure = z
    .object({
        props: zBootstrapProps,
        type: z.literal('Figure'),
    })
    .strict();

export const zSlideGroup = z
    .object({
        props: zGroupProps,
        type: z.literal('Group'),
    })
    .strict();

export const zSlideHeadingProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        level: z
            .union([
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
            ])
            .nullish(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideHeading = z
    .object({
        props: zSlideHeadingProps,
        type: z.literal('Heading'),
    })
    .strict();

export const zSlideImageProps = z
    .object({
        alignSelf: z.enum(['auto', 'start', 'end', 'center', 'baseline', 'stretch']).nullish(),
        alignment: z.enum(['start', 'center', 'end']),
        ...createValidatorShape61(),
        ...createValidatorShape8(),
        caption: z.string().refine((value) => Array.from(value).length <= 2000),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        ...createValidatorShape1(),
        objectFit: z.enum(['contain', 'cover', 'fill', 'scale-down', 'none']).nullish(),
        ...createValidatorShape2(),
        ...createValidatorShape19(),
        size: z.enum(['small', 'medium', 'large', 'full']),
        src: z.string().refine((value) => Array.from(value).length <= 2048),
        ...createValidatorShape9(),
        thumbnail: z.boolean().nullish(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideImage = z
    .object({
        props: zSlideImageProps,
        type: z.literal('Image'),
    })
    .strict();

export const zSlideIndicator = z
    .object({
        props: zBadgeProps,
        type: z.literal('Indicator'),
    })
    .strict();

export const zSlideListGroup = z
    .object({
        props: zListGroupProps,
        type: z.literal('ListGroup'),
    })
    .strict();

export const zSlideListGroupItem = z
    .object({
        props: zListGroupItemProps,
        type: z.literal('ListGroupItem'),
    })
    .strict();

export const zSlideModal = z
    .object({
        props: zModalProps,
        type: z.literal('Modal'),
    })
    .strict();

export const zSlideNarration = z
    .object({
        enabled: z.boolean(),
        voice: z.string().refine((value) => Array.from(value).length <= 1000),
    })
    .strict();

export const zSlideOffcanvas = z
    .object({
        props: zOffcanvasProps,
        type: z.literal('Offcanvas'),
    })
    .strict();

export const zSlidePopover = z
    .object({
        props: zPopoverProps,
        type: z.literal('Popover'),
    })
    .strict();

export const zSlidePracticeCheck = z
    .object({
        props: zPracticeCheckProps,
        type: z.literal('PracticeCheck'),
    })
    .strict();

export const zSlidePracticeInput = z
    .object({
        props: zPracticeInputProps,
        type: z.literal('PracticeInput'),
    })
    .strict();

export const zSlidePracticeRange = z
    .object({
        props: zPracticeRangeProps,
        type: z.literal('PracticeRange'),
    })
    .strict();

export const zSlidePracticeSelect = z
    .object({
        props: zPracticeSelectProps,
        type: z.literal('PracticeSelect'),
    })
    .strict();

export const zSlideProgress = z
    .object({
        props: zProgressProps,
        type: z.literal('Progress'),
    })
    .strict();

export const zSlideRatio = z
    .object({
        props: zRatioProps,
        type: z.literal('Ratio'),
    })
    .strict();

export const zSlideReveal = z
    .object({
        props: zRevealProps,
        type: z.literal('Reveal'),
    })
    .strict();

export const zSlideRootContainer = z
    .object({
        background: z
            .enum([
                'primary',
                'secondary',
                'success',
                'info',
                'warning',
                'danger',
                'light',
                'dark',
                'body',
                'transparent',
            ])
            .optional()
            .default('transparent'),
        fluid: z
            .union([z.boolean(), z.enum(['sm', 'md', 'lg', 'xl', 'xxl'])])
            .optional()
            .default(true),
        padding: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .optional()
            .default(3),
    })
    .strict();

export const zSlideRowProps = z
    .object({
        alignSelf: z.enum(['auto', 'start', 'end', 'center', 'baseline', 'stretch']).nullish(),
        alignment: z.enum(['start', 'center', 'end', 'stretch']),
        ariaLabel: z
            .string()
            .refine((value) => Array.from(value).length <= 1000)
            .nullish(),
        ...createValidatorShape8(),
        columns: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        columnsLg: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        columnsMd: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        columnsSm: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        columnsXl: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        columnsXxl: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        ...createValidatorShape6(),
        ...createValidatorShape16(),
        gap: z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
        gutterXLg: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterXMd: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterXSm: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterXXl: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterXXxl: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterYLg: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterYMd: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterYSm: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterYXl: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gutterYXxl: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        horizontalGap: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        justify: z.enum(['start', 'center', 'end', 'between', 'around', 'evenly']).nullish(),
        ...createValidatorShape0(),
        ...createValidatorShape19(),
        ...createValidatorShape9(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        verticalGap: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        wrap: z.boolean().nullish(),
    })
    .strict();

export const zSlideRow = z
    .object({
        props: zSlideRowProps,
        type: z.literal('Row'),
    })
    .strict();

export const zSlideSimulatorRecordTarget = z
    .object({
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 1000),
        kind: z.enum(['conversation', 'email', 'contact', 'call', 'photo', 'vault-entry']),
    })
    .strict();

export const zSlideSimulatorVaultFolderTarget = z
    .object({
        folder: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 1000)
            .nullable(),
        kind: z.literal('vault-folder'),
    })
    .strict();

export const zSlideSimulatorDestinationTarget = structuralInputSchema(
    componentSchema(schemas, 'SlideSimulatorDestinationTarget'),
    schemas
)
    .pipe(
        z.discriminatedUnion('kind', [
            zSlideSimulatorRecordTarget.safeExtend({ kind: z.literal('call') }),
            zSlideSimulatorRecordTarget.safeExtend({ kind: z.literal('contact') }),
            zSlideSimulatorRecordTarget.safeExtend({ kind: z.literal('conversation') }),
            zSlideSimulatorRecordTarget.safeExtend({ kind: z.literal('email') }),
            zSlideSimulatorRecordTarget.safeExtend({ kind: z.literal('photo') }),
            zSlideSimulatorRecordTarget.safeExtend({ kind: z.literal('vault-entry') }),
            zSlideSimulatorVaultFolderTarget,
        ])
    )
    .superRefine((value, context) =>
        refineConstraints(
            missingConstraints(
                componentSchema(schemas, 'SlideSimulatorDestinationTarget'),
                value,
                schemas,
                []
            ),
            context
        )
    );

export const zSlideSimulatorDestination = z
    .object({
        app: z.enum(['home', 'phone', 'messages', 'email', 'internet']),
        screen: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 1000),
        target: zSlideSimulatorDestinationTarget.optional(),
    })
    .strict();

export const zSlideNavigateEvent = z
    .object({
        atMs: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(120000),
        command: z.literal('navigate'),
        destination: zSlideSimulatorDestination,
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
    })
    .strict();

export const zSlideTableBody = z
    .object({
        props: zBootstrapProps,
        type: z.literal('TableBody'),
    })
    .strict();

export const zSlideTableCaption = z
    .object({
        props: zBootstrapProps,
        type: z.literal('TableCaption'),
    })
    .strict();

export const zSlideTableFoot = z
    .object({
        props: zBootstrapProps,
        type: z.literal('TableFoot'),
    })
    .strict();

export const zSlideTableHead = z
    .object({
        props: zBootstrapProps,
        type: z.literal('TableHead'),
    })
    .strict();

export const zSlideTableRow = z
    .object({
        props: zBootstrapProps,
        type: z.literal('TableRow'),
    })
    .strict();

export const zSlideText = z
    .object({
        props: zSemanticTextProps,
        type: z.literal('Text'),
    })
    .strict();

export const zSlideTextProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideParagraph = z
    .object({
        props: zSlideTextProps,
        type: z.literal('Paragraph'),
    })
    .strict();

export const zSlideTimelineEvent = structuralInputSchema(
    componentSchema(schemas, 'SlideTimelineEvent'),
    schemas
)
    .pipe(z.discriminatedUnion('command', [zSlideNavigateEvent, zSlideCursorEvent]))
    .superRefine((value, context) =>
        refineConstraints(
            missingConstraints(componentSchema(schemas, 'SlideTimelineEvent'), value, schemas, []),
            context
        )
    );

export const zLessonSlide = z
    .object({
        body: z.string().refine((value) => Array.from(value).length <= 32000),
        durationMs: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1000)
            .lte(120000),
        events: z.array(zSlideTimelineEvent).max(30),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        note: z.string().refine((value) => Array.from(value).length <= 32000),
        title: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 200),
        transition: z.enum(['none', 'fade', 'slide', 'zoom']),
    })
    .strict();

export const zSlideLesson = z
    .object({
        format: z.literal('deliveryplus-slides-v3'),
        slides: z.array(zLessonSlide).min(1).max(100),
    })
    .strict();

export const zStackProps = z
    .object({
        align: z.enum(['start', 'center', 'end', 'stretch']).optional().default('stretch'),
        ...createValidatorShape7(),
        direction: z.enum(['horizontal', 'vertical']).optional().default('vertical'),
        directionLg: z.enum(['horizontal', 'vertical']).nullish(),
        directionMd: z.enum(['horizontal', 'vertical']).nullish(),
        directionSm: z.enum(['horizontal', 'vertical']).nullish(),
        directionXl: z.enum(['horizontal', 'vertical']).nullish(),
        directionXxl: z.enum(['horizontal', 'vertical']).nullish(),
        ...createValidatorShape6(),
        ...createValidatorShape16(),
        gap: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .optional()
            .default(3),
        gapLg: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gapMd: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gapSm: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gapXl: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        gapXxl: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        ...createValidatorShape23(),
        justify: z
            .enum(['start', 'center', 'end', 'between', 'around', 'evenly'])
            .optional()
            .default('start'),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
        wrap: z.boolean().optional().default(true),
    })
    .strict();

export const zSlideStack = z
    .object({
        props: zStackProps,
        type: z.literal('Stack'),
    })
    .strict();

export const zTabProps = z
    .object({
        ...createValidatorShape7(),
        disabled: z.boolean().optional().default(false),
        ...createValidatorShape6(),
        eventKey: z.string().refine((value) => Array.from(value).length <= 200),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        title: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideTab = z
    .object({
        props: zTabProps,
        type: z.literal('Tab'),
    })
    .strict();

export const zTableCellProps = z
    .object({
        ...createValidatorShape7(),
        colSpan: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .optional()
            .default(1),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape60(),
        ...createValidatorShape25(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideTableCell = z
    .object({
        props: zTableCellProps,
        type: z.literal('TableCell'),
    })
    .strict();

export const zTableHeaderProps = z
    .object({
        ...createValidatorShape7(),
        colSpan: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .optional()
            .default(1),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape60(),
        scope: z.enum(['col', 'row', 'colgroup', 'rowgroup']).optional().default('col'),
        ...createValidatorShape25(),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideTableHeader = z
    .object({
        props: zTableHeaderProps,
        type: z.literal('TableHeader'),
    })
    .strict();

export const zTableProps = z
    .object({
        ...createValidatorShape7(),
        bordered: z.boolean().optional().default(false),
        borderless: z.boolean().nullish(),
        captionTop: z.boolean().nullish(),
        compact: z.boolean().nullish(),
        ...createValidatorShape6(),
        ...createValidatorShape12(),
        hover: z.boolean().optional().default(false),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        ...createValidatorShape0(),
        responsive: z.boolean().optional().default(true),
        responsiveBreakpoint: z.enum(['sm', 'md', 'lg', 'xl', 'xxl']).nullish(),
        ...createValidatorShape18(),
        striped: z.boolean().optional().default(false),
        stripedColumns: z.boolean().nullish(),
        ...createValidatorShape9(),
        variant: createValidatorSchema17(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideTable = z
    .object({
        props: zTableProps,
        type: z.literal('Table'),
    })
    .strict();

export const zBootstrapBlock = z.union([
    zSlideStack,
    zSlideDivider,
    zSlideAlert,
    zSlideContentList,
    zSlideContentListItem,
    zSlideDescriptionList,
    zSlideDescriptionTerm,
    zSlideDescriptionDetails,
    zSlideContainer,
    zSlideText,
    zSlideFigure,
    zSlideBlockquote,
    zSlideFigcaption,
    zSlideCite,
    zSlideTable,
    zSlideTableHead,
    zSlideTableBody,
    zSlideTableFoot,
    zSlideTableRow,
    zSlideTableHeader,
    zSlideTableCell,
    zSlideTableCaption,
    zSlideIndicator,
    zSlideBadge,
    zSlideListGroup,
    zSlideListGroupItem,
    zSlideCard,
    zSlideCardHeader,
    zSlideCardBody,
    zSlideCardFooter,
    zSlideCardTitle,
    zSlideCardSubtitle,
    zSlideCardText,
    zSlideCardLink,
    zSlideCardImage,
    zSlideCardImageOverlay,
    zSlideCardGroup,
]);

export const zTabsProps = z
    .object({
        ...createValidatorShape7(),
        defaultActiveKey: z
            .string()
            .refine((value) => Array.from(value).length <= 200)
            .optional()
            .default(''),
        ...createValidatorShape6(),
        fill: z.boolean().optional().default(false),
        ...createValidatorShape10(),
        justify: z.boolean().optional().default(false),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        variant: z.enum(['tabs', 'pills', 'underline']).optional().default('tabs'),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideTabs = z
    .object({
        props: zTabsProps,
        type: z.literal('Tabs'),
    })
    .strict();

export const zToastProps = z
    .object({
        ...createValidatorShape17(),
        autohide: z.boolean().optional().default(false),
        ...createValidatorShape8(),
        defaultOpen: z.boolean().optional().default(true),
        delay: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(120000)
            .optional()
            .default(5000),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        ...createValidatorShape18(),
        ...createValidatorShape9(),
        title: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideToast = z
    .object({
        props: zToastProps,
        type: z.literal('Toast'),
    })
    .strict();

export const zTooltipProps = z
    .object({
        ...createValidatorShape7(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape0(),
        placement: z.enum(['top', 'bottom', 'start', 'end']).optional().default('top'),
        ...createValidatorShape18(),
        text: z
            .string()
            .refine((value) => Array.from(value).length <= 2000)
            .optional()
            .default(''),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideTooltip = z
    .object({
        props: zTooltipProps,
        type: z.literal('Tooltip'),
    })
    .strict();

export const zVideoProps = z
    .object({
        ...createValidatorShape17(),
        autoPlay: z.boolean().optional().default(false),
        ...createValidatorShape8(),
        ...createValidatorShape51(),
        ...createValidatorShape6(),
        ...createValidatorShape10(),
        ...createValidatorShape67(),
        ...createValidatorShape1(),
        muted: z.boolean().optional().default(false),
        ...createValidatorShape2(),
        poster: z
            .string()
            .refine((value) => Array.from(value).length <= 2048)
            .optional()
            .default(''),
        ...createValidatorShape18(),
        src: z
            .string()
            .refine((value) => Array.from(value).length <= 2048)
            .optional()
            .default(''),
        ...createValidatorShape9(),
        ...createValidatorShape22(),
    })
    .strict();

export const zSlideVideo = z
    .object({
        props: zVideoProps,
        type: z.literal('Video'),
    })
    .strict();

export const zInteractionBlock = z.union([
    zSlideGroup,
    zSlideRatio,
    zSlideAccordion,
    zSlideAccordionItem,
    zSlideTabs,
    zSlideTab,
    zSlideButton,
    zSlideButtonGroup,
    zSlideReveal,
    zSlideTooltip,
    zSlidePopover,
    zSlideCarousel,
    zSlideCarouselItem,
    zSlideProgress,
    zSlideModal,
    zSlideOffcanvas,
    zSlideDropdown,
    zSlideToast,
    zSlidePracticeInput,
    zSlidePracticeSelect,
    zSlidePracticeCheck,
    zSlidePracticeRange,
    zSlideBreadcrumb,
    zSlideBreadcrumbItem,
    zSlideVideo,
    zSlideAudio,
    zSlideEmbed,
    zSlideDropdownItem,
]);

export const zWireIntIdOutput = createValidatorSchema3();

export const zLessonSimulatorWorkspaceTemplateSource = z
    .object({
        key: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 64),
        kind: z.literal('workspace-template'),
        name: z.string().refine((value) => Array.from(value).length <= 200),
        template_id: zWireIntIdOutput,
        tenant_id: createValidatorSchema1(),
        updated_on: z.iso
            .datetime({ offset: true, local: true })
            .check(
                patternCheck(
                    String.raw`^(?:[1-9]\d{3}|0[1-9]\d{2}|00[1-9]\d|000[1-9])-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,6})?(Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)(?![\s\S])`
                )
            ),
    })
    .strict();

export const zLessonSimulatorSource = structuralInputSchema(
    componentSchema(schemas, 'LessonSimulatorSource'),
    schemas
)
    .pipe(
        z.discriminatedUnion('kind', [
            zLessonSimulatorStaffReleaseSource,
            zLessonSimulatorStaffDraftSource,
            zLessonSimulatorWorkspaceTemplateSource,
        ])
    )
    .superRefine((value, context) =>
        refineConstraints(
            missingConstraints(
                componentSchema(schemas, 'LessonSimulatorSource'),
                value,
                schemas,
                []
            ),
            context
        )
    );

export const zSlideSimulatorSnapshotInput = z
    .object({
        simulator: zJsonObjectInput,
        simulator_content: zJsonObjectInput.nullish(),
        simulator_source: zLessonSimulatorSource.nullish(),
    })
    .strict();

export const zSlideSimulatorLayoutInput = z
    .object({
        position: z.enum(['left', 'right']),
        size: z.enum(['small', 'medium', 'large']),
        snapshot: zSlideSimulatorSnapshotInput.nullish(),
        visible: z.boolean(),
    })
    .strict();

export const zPuckRootPropsInput = z
    .object({
        container: zSlideRootContainer.nullish(),
        simulator: zSlideSimulatorLayoutInput,
        title: z.string().refine((value) => Array.from(value).length <= 200),
    })
    .strict();

export const zPuckRootInput = z
    .object({
        props: zPuckRootPropsInput,
    })
    .strict();

export const zPuckSlideContentInput = z
    .object({
        content: structuralInputSchema(
            propertySchema(schemas, 'PuckSlideContent-Input', 'content'),
            schemas
        )
            .pipe(createValidatorSchema24())
            .superRefine((value, context) =>
                refineConstraints(
                    missingConstraints(
                        propertySchema(schemas, 'PuckSlideContent-Input', 'content'),
                        value,
                        schemas,
                        []
                    ),
                    context
                )
            ),
        root: zPuckRootInput,
    })
    .strict();

export const zLessonSlideDocumentInput = z
    .object({
        content: structuralInputSchema(
            propertySchema(schemas, 'LessonSlideDocument-Input', 'content'),
            schemas
        )
            .pipe(z.record(z.string(), zPuckSlideContentInput))
            .superRefine((value, context) =>
                refineConstraints(
                    missingConstraints(
                        propertySchema(schemas, 'LessonSlideDocument-Input', 'content'),
                        value,
                        schemas,
                        []
                    ),
                    context
                )
            ),
        lesson: zSlideLesson,
        narration: zSlideNarration,
        simulator: zJsonObjectInput,
        simulator_content: zJsonObjectInput.nullish(),
        simulator_source: zLessonSimulatorSource.nullish(),
        version: z.literal(3),
    })
    .strict();
