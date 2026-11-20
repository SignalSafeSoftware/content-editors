// Generated lesson model closure. Run yarn lesson-editor:contracts; do not edit.
import {
    finiteJsonSchema,
    missingConstraints,
    propertySchema,
    refineConstraints,
    structuralInputSchema,
} from '@signalsafe/api-philosophy/runtime';

import { schemas } from './semantics.gen';

import * as z from 'zod';

export const zAlertProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        variant: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .optional()
            .default('info'),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zBadgeProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        element: z.enum(['div', 'span']).optional().default('span'),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        pill: z.boolean().optional().default(false),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 2000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        variant: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .optional()
            .default('primary'),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zBootstrapProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zCardImageProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
        alt: z.string().refine((value) => Array.from(value).length <= 1000),
        aspectRatio: z.enum(['1x1', '4x3', '16x9', '21x9']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        objectFit: z.enum(['contain', 'cover', 'fill', 'scale-down', 'none']).nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        position: z.enum(['top', 'bottom']).optional().default('top'),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        src: z.string().refine((value) => Array.from(value).length <= 2048),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        thumbnail: z.boolean().nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zCardLinkProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        href: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 2048),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 2000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zCardSubtitleProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        element: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']).optional().default('h6'),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        format: z.enum(['plain', 'html']),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zCardTitleProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        element: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']).optional().default('h5'),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        format: z.enum(['plain', 'html']),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zContainerProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fluid: z.boolean().optional().default(false),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        padding: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .optional()
            .default(3),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zContentListProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        inline: z.boolean().optional().default(false),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        ordered: z.boolean().optional().default(false),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        unstyled: z.boolean().optional().default(false),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zDividerProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        direction: z.enum(['horizontal', 'vertical']).optional().default('horizontal'),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zJsonValueInput = finiteJsonSchema;

export const zJsonObjectInput = z.record(z.string(), zJsonValueInput);

export const zLessonSimulatorStaffDraftSource = z
    .object({
        draft_id: z
            .string()
            .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
            .refine((value) => Array.from(value).length === 36)
            .regex(
                new RegExp(
                    '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![\\s\\S])',
                    'u'
                )
            ),
        kind: z.literal('staff-draft'),
        name: z.string().refine((value) => Array.from(value).length <= 200),
        template_id: z
            .string()
            .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
            .refine((value) => Array.from(value).length === 36)
            .regex(
                new RegExp(
                    '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![\\s\\S])',
                    'u'
                )
            ),
        updated_at: z.iso
            .datetime({ offset: true, local: true })
            .min(20)
            .max(27)
            .regex(
                new RegExp(
                    '^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:\\.[0-9]{1,6})?Z(?![\\s\\S])',
                    'u'
                )
            ),
    })
    .strict();

export const zLessonSimulatorStaffReleaseSource = z
    .object({
        digest: z
            .string()
            .refine((value) => Array.from(value).length === 64)
            .regex(new RegExp('^[0-9a-f]{64}(?![\\s\\S])', 'u')),
        kind: z.literal('staff-release'),
        name: z.string().refine((value) => Array.from(value).length <= 200),
        release_id: z
            .string()
            .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
            .refine((value) => Array.from(value).length === 36)
            .regex(
                new RegExp(
                    '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![\\s\\S])',
                    'u'
                )
            ),
        template_id: z
            .string()
            .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
            .refine((value) => Array.from(value).length === 36)
            .regex(
                new RegExp(
                    '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![\\s\\S])',
                    'u'
                )
            ),
        version: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(2147483647),
    })
    .strict();

export const zListGroupItemProps = z
    .object({
        active: z.boolean().optional().default(false),
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        disabled: z.boolean().optional().default(false),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        variant: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zListGroupProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        numbered: z.boolean().optional().default(false),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zRichTextProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        format: z.enum(['plain', 'html']),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zSemanticTextProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        element: z.enum(['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'span', 'lead']),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        format: z.enum(['plain', 'html']),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zSlideAlert = z
    .object({
        props: zAlertProps,
        type: z.literal('Alert'),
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

export const zSlideCalloutProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        hideAfterSeconds: z.number().gte(0).lte(120),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        showAfterSeconds: z.number().gte(0).lte(120),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        variant: z.enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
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

export const zSlideCite = z
    .object({
        props: zBootstrapProps,
        type: z.literal('Cite'),
    })
    .strict();

export const zSlideColumnProps = z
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        extraLargeWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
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
        largeWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        mediumWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
        mobileWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12),
        offset: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(11)
            .nullish(),
        order: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        smallWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        width: z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(1).lte(12),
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
            .regex(new RegExp('^#[0-9a-fA-F]{6}(?![\\s\\S])', 'u')),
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

export const zSlideHeadingProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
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
        alignment: z.enum(['start', 'center', 'end']),
        alt: z.string().refine((value) => Array.from(value).length <= 1000),
        aspectRatio: z.enum(['1x1', '4x3', '16x9', '21x9']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        caption: z.string().refine((value) => Array.from(value).length <= 2000),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        objectFit: z.enum(['contain', 'cover', 'fill', 'scale-down', 'none']).nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        size: z.enum(['small', 'medium', 'large', 'full']),
        src: z.string().refine((value) => Array.from(value).length <= 2048),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        thumbnail: z.boolean().nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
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

export const zSlideNarration = z
    .object({
        enabled: z.boolean(),
        voice: z.string().refine((value) => Array.from(value).length <= 1000),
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
        fluid: z.boolean().optional().default(true),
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
        alignment: z.enum(['start', 'center', 'end', 'stretch']),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        gap: z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        verticalGap: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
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
    schemas['SlideSimulatorDestinationTarget'] ?? true,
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
                schemas['SlideSimulatorDestinationTarget'] ?? true,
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
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        text: z.string().refine((value) => Array.from(value).length <= 32000),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
    })
    .strict();

export const zSlideParagraph = z
    .object({
        props: zSlideTextProps,
        type: z.literal('Paragraph'),
    })
    .strict();

export const zSlideTimelineEvent = structuralInputSchema(
    schemas['SlideTimelineEvent'] ?? true,
    schemas
)
    .pipe(z.discriminatedUnion('command', [zSlideNavigateEvent, zSlideCursorEvent]))
    .superRefine((value, context) =>
        refineConstraints(
            missingConstraints(schemas['SlideTimelineEvent'] ?? true, value, schemas, []),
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
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        direction: z.enum(['horizontal', 'vertical']).optional().default('vertical'),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        gap: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(0)
            .lte(5)
            .optional()
            .default(3),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        justify: z
            .enum(['start', 'center', 'end', 'between', 'around', 'evenly'])
            .optional()
            .default('start'),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        wrap: z.boolean().optional().default(true),
    })
    .strict();

export const zSlideStack = z
    .object({
        props: zStackProps,
        type: z.literal('Stack'),
    })
    .strict();

export const zTableCellProps = z
    .object({
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        colSpan: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .optional()
            .default(1),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        rowSpan: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(100)
            .optional()
            .default(1),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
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
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        colSpan: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(12)
            .optional()
            .default(1),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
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
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        rowSpan: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(100)
            .optional()
            .default(1),
        scope: z.enum(['col', 'row', 'colgroup', 'rowgroup']).optional().default('col'),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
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
        alignment: z.enum(['start', 'center', 'end']).nullish(),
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
            .nullish(),
        border: z.enum(['all', 'top', 'bottom', 'start', 'end', 'none']).nullish(),
        borderColor: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        borderWidth: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(5)
            .nullish(),
        bordered: z.boolean().optional().default(false),
        borderless: z.boolean().nullish(),
        captionTop: z.boolean().nullish(),
        compact: z.boolean().nullish(),
        displayHeading: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontSize: z
            .number()
            .refine(Number.isInteger, { message: 'Expected integer' })
            .gte(1)
            .lte(6)
            .nullish(),
        fontWeight: z.enum(['light', 'normal', 'medium', 'semibold', 'bold']).nullish(),
        heightValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
        hover: z.boolean().optional().default(false),
        id: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100),
        lineHeight: z.enum(['1', 'sm', 'base', 'lg']).nullish(),
        marginBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        marginTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingBottom: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingEnd: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingStart: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        paddingTop: z
            .union([
                z.number().refine(Number.isInteger, { message: 'Expected integer' }).gte(0).lte(5),
                z
                    .string()
                    .refine((value) => Array.from(value).length <= 32)
                    .regex(
                        new RegExp(
                            '^(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)(?:px|rem|em|%)(?![\\s\\S])',
                            'u'
                        )
                    ),
            ])
            .nullish(),
        parentId: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 100)
            .nullish(),
        responsive: z.boolean().optional().default(true),
        responsiveBreakpoint: z.enum(['sm', 'md', 'lg', 'xl', 'xxl']).nullish(),
        rounded: z.enum(['0', '1', '2', '3', '4', '5', 'circle', 'pill']).nullish(),
        shadow: z.enum(['none', 'sm', 'normal', 'lg']).nullish(),
        spacing: z.enum(['compact', 'normal', 'relaxed']).nullish(),
        striped: z.boolean().optional().default(false),
        stripedColumns: z.boolean().nullish(),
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
        textTransform: z.enum(['lowercase', 'uppercase', 'capitalize']).nullish(),
        textWrap: z.enum(['wrap', 'nowrap', 'break']).nullish(),
        variant: z
            .enum(['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'light', 'dark'])
            .nullish(),
        verticalAlign: z.enum(['baseline', 'top', 'middle', 'bottom']).nullish(),
        widthValue: z.enum(['auto', '25', '50', '75', '100']).nullish(),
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

export const zWireIntIdOutput = z
    .string()
    .regex(
        new RegExp(
            '^(?:[1-9][0-9]{0,17}|[1-8][0-9]{18}|9[0-1][0-9]{17}|92[0-1][0-9]{16}|922[0-2][0-9]{15}|9223[0-2][0-9]{14}|92233[0-6][0-9]{13}|922337[0-1][0-9]{12}|92233720[0-2][0-9]{10}|922337203[0-5][0-9]{9}|9223372036[0-7][0-9]{8}|92233720368[0-4][0-9]{7}|922337203685[0-3][0-9]{6}|9223372036854[0-6][0-9]{5}|92233720368547[0-6][0-9]{4}|922337203685477[0-4][0-9]{3}|9223372036854775[0-7][0-9]{2}|922337203685477580[0-6]|9223372036854775807)(?![\\s\\S])',
            'u'
        )
    );

export const zLessonSimulatorWorkspaceTemplateSource = z
    .object({
        key: z
            .string()
            .refine((value) => Array.from(value).length >= 1)
            .refine((value) => Array.from(value).length <= 64),
        kind: z.literal('workspace-template'),
        name: z.string().refine((value) => Array.from(value).length <= 200),
        template_id: zWireIntIdOutput,
        tenant_id: z
            .string()
            .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
            .refine((value) => Array.from(value).length === 36)
            .regex(
                new RegExp(
                    '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![\\s\\S])',
                    'u'
                )
            ),
        updated_on: z.iso
            .datetime({ offset: true, local: true })
            .regex(
                new RegExp(
                    '^(?:[1-9][0-9]{3}|0[1-9][0-9]{2}|00[1-9][0-9]|000[1-9])-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])T(?:[01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]{1,6})?(Z|[+-](?:[01][0-9]|2[0-3]):[0-5][0-9])(?![\\s\\S])',
                    'u'
                )
            ),
    })
    .strict();

export const zLessonSimulatorSource = structuralInputSchema(
    schemas['LessonSimulatorSource'] ?? true,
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
            missingConstraints(schemas['LessonSimulatorSource'] ?? true, value, schemas, []),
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
            .pipe(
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
                        ])
                    )
                    .max(100)
            )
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
