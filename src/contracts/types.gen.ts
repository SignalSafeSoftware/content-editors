// Generated lesson model closure. Run yarn lesson-editor:contracts; do not edit.
type ApiPhilosophySharedTypeShape58 = {
    /**
     * Marginbottom
     */
    marginBottom?: number | string | null;
    /**
     * Marginend
     */
    marginEnd?: number | string | null;
    /**
     * Marginlg
     */
    marginLg?: string | null;
    /**
     * Marginmd
     */
    marginMd?: string | null;
    /**
     * Marginsm
     */
    marginSm?: string | null;
    /**
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Marginxl
     */
    marginXl?: string | null;
    /**
     * Marginxxl
     */
    marginXxl?: string | null;
    /**
     * Maxheight
     */
    maxHeight?: string | null;
    /**
     * Maxwidth
     */
    maxWidth?: string | null;
    /**
     * Minheight
     */
    minHeight?: string | null;
    /**
     * Minwidth
     */
    minWidth?: string | null;
};

type ApiPhilosophySharedTypeShape59 = {
    /**
     * Overflow
     */
    overflow?: 'visible' | 'hidden' | 'auto' | 'scroll' | null;
    /**
     * Overflowx
     */
    overflowX?: 'visible' | 'hidden' | 'auto' | 'scroll' | null;
    /**
     * Overflowy
     */
    overflowY?: 'visible' | 'hidden' | 'auto' | 'scroll' | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddinglg
     */
    paddingLg?: string | null;
    /**
     * Paddingmd
     */
    paddingMd?: string | null;
    /**
     * Paddingsm
     */
    paddingSm?: string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Paddingxl
     */
    paddingXl?: string | null;
    /**
     * Paddingxxl
     */
    paddingXxl?: string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
};

type ApiPhilosophySharedTypeShape60 = {
    /**
     * Background
     */
    background?:
        | 'primary'
        | 'secondary'
        | 'success'
        | 'info'
        | 'warning'
        | 'danger'
        | 'light'
        | 'dark'
        | 'body'
        | 'transparent'
        | null;
    /**
     * Border
     */
    border?: 'all' | 'top' | 'bottom' | 'start' | 'end' | 'none' | null;
    /**
     * Bordercolor
     */
    borderColor?:
        | 'primary'
        | 'secondary'
        | 'success'
        | 'info'
        | 'warning'
        | 'danger'
        | 'light'
        | 'dark'
        | null;
    /**
     * Borderwidth
     */
    borderWidth?: number | null;
};

type ApiPhilosophySharedTypeShape61 = {
    /**
     * Flexgrow
     */
    flexGrow?: boolean | null;
    /**
     * Flexshrink
     */
    flexShrink?: boolean | null;
    /**
     * Fontsize
     */
    fontSize?: number | null;
    /**
     * Fontweight
     */
    fontWeight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | null;
};

type ApiPhilosophySharedTypeShape62 = {
    /**
     * Alignself
     */
    alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
    /**
     * Arialabel
     */
    ariaLabel?: string | null;
};

type ApiPhilosophySharedTypeObject0<ApiPhilosophySharedTypeInput0> = {
    [ApiPhilosophySharedTypeKey0 in keyof ApiPhilosophySharedTypeInput0]: ApiPhilosophySharedTypeInput0[ApiPhilosophySharedTypeKey0];
};

type ApiPhilosophySharedTypeShape0 = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Lineheight
         */
        lineHeight?: '1' | 'sm' | 'base' | 'lg' | null;
    } & ApiPhilosophySharedTypeShape58 & {
            /**
             * Objectposition
             */
            objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
            /**
             * Opacity
             */
            opacity?: number | null;
        } & ApiPhilosophySharedTypeShape59
>;

type ApiPhilosophySharedTypeShape1 = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Objectposition
         */
        objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
        /**
         * Opacity
         */
        opacity?: number | null;
    } & ApiPhilosophySharedTypeShape59
>;

type ApiPhilosophySharedTypeShape2 = {
    /**
     * Display
     */
    display?: 'none' | 'block' | 'inline' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | null;
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Displaylg
     */
    displayLg?:
        | 'none'
        | 'block'
        | 'inline'
        | 'inline-block'
        | 'flex'
        | 'inline-flex'
        | 'grid'
        | null;
    /**
     * Displaymd
     */
    displayMd?:
        | 'none'
        | 'block'
        | 'inline'
        | 'inline-block'
        | 'flex'
        | 'inline-flex'
        | 'grid'
        | null;
    /**
     * Displaysm
     */
    displaySm?:
        | 'none'
        | 'block'
        | 'inline'
        | 'inline-block'
        | 'flex'
        | 'inline-flex'
        | 'grid'
        | null;
    /**
     * Displayxl
     */
    displayXl?:
        | 'none'
        | 'block'
        | 'inline'
        | 'inline-block'
        | 'flex'
        | 'inline-flex'
        | 'grid'
        | null;
    /**
     * Displayxxl
     */
    displayXxl?:
        | 'none'
        | 'block'
        | 'inline'
        | 'inline-block'
        | 'flex'
        | 'inline-flex'
        | 'grid'
        | null;
};

type ApiPhilosophySharedTypeShape3 = ApiPhilosophySharedTypeObject0<ApiPhilosophySharedTypeShape59>;

type ApiPhilosophySharedTypeShape4 = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Lineheight
         */
        lineHeight?: '1' | 'sm' | 'base' | 'lg' | null;
    } & ApiPhilosophySharedTypeShape58 & {
            /**
             * Objectposition
             */
            objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
            /**
             * Opacity
             */
            opacity?: number | null;
        }
>;

type ApiPhilosophySharedTypeShape5 = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Lineheight
         */
        lineHeight?: '1' | 'sm' | 'base' | 'lg' | null;
    } & ApiPhilosophySharedTypeShape58
>;

type ApiPhilosophySharedTypeShape7 = ApiPhilosophySharedTypeObject0<ApiPhilosophySharedTypeShape58>;

type ApiPhilosophySharedTypeShape8 = {
    /**
     * Lineheight
     */
    lineHeight?: '1' | 'sm' | 'base' | 'lg' | null;
    /**
     * Marginbottom
     */
    marginBottom?: number | string | null;
    /**
     * Marginend
     */
    marginEnd?: number | string | null;
    /**
     * Marginlg
     */
    marginLg?: string | null;
    /**
     * Marginmd
     */
    marginMd?: string | null;
    /**
     * Marginsm
     */
    marginSm?: string | null;
    /**
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Marginxl
     */
    marginXl?: string | null;
    /**
     * Marginxxl
     */
    marginXxl?: string | null;
};

type ApiPhilosophySharedTypeShape9 = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape62 & ApiPhilosophySharedTypeShape60
>;

type ApiPhilosophySharedTypeShape10 = {
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddinglg
     */
    paddingLg?: string | null;
    /**
     * Paddingmd
     */
    paddingMd?: string | null;
    /**
     * Paddingsm
     */
    paddingSm?: string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Paddingxl
     */
    paddingXl?: string | null;
    /**
     * Paddingxxl
     */
    paddingXxl?: string | null;
};

type ApiPhilosophySharedTypeShape11 =
    ApiPhilosophySharedTypeObject0<ApiPhilosophySharedTypeShape60>;

type ApiPhilosophySharedTypeShape12 = {
    /**
     * Textcolor
     */
    textColor?:
        | 'primary'
        | 'secondary'
        | 'success'
        | 'danger'
        | 'warning'
        | 'info'
        | 'light'
        | 'dark'
        | 'body'
        | 'muted'
        | 'white'
        | null;
    /**
     * Textdecoration
     */
    textDecoration?: 'none' | 'underline' | 'line-through' | null;
    /**
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
};

type ApiPhilosophySharedTypeShape13 = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape61 & {
        /**
         * Heightvalue
         */
        heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    }
>;

type ApiPhilosophySharedTypeShape14 = {
    /**
     * Overflow
     */
    overflow?: 'visible' | 'hidden' | 'auto' | 'scroll' | null;
    /**
     * Overflowx
     */
    overflowX?: 'visible' | 'hidden' | 'auto' | 'scroll' | null;
    /**
     * Overflowy
     */
    overflowY?: 'visible' | 'hidden' | 'auto' | 'scroll' | null;
};

type ApiPhilosophySharedTypeShape15 =
    ApiPhilosophySharedTypeObject0<ApiPhilosophySharedTypeShape61>;

type ApiPhilosophySharedTypeShape16 = {
    /**
     * Fontsize
     */
    fontSize?: number | null;
    /**
     * Fontweight
     */
    fontWeight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | null;
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

type ApiPhilosophySharedTypeShape17 =
    ApiPhilosophySharedTypeObject0<ApiPhilosophySharedTypeShape62>;

type ApiPhilosophySharedTypeShape18 = {
    /**
     * Rounded
     */
    rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
    /**
     * Shadow
     */
    shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
    /**
     * Spacing
     */
    spacing?: 'compact' | 'normal' | 'relaxed' | null;
};

type ApiPhilosophySharedTypeShape19 = {
    /**
     * Variant
     */
    variant?:
        | 'primary'
        | 'secondary'
        | 'success'
        | 'info'
        | 'warning'
        | 'danger'
        | 'light'
        | 'dark';
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

type ApiPhilosophySharedTypeShape20 = {
    /**
     * Title
     */
    title?: string;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

type ApiPhilosophySharedTypeShape26 = {
    /**
     * Rounded
     */
    rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
    /**
     * Shadow
     */
    shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
    /**
     * Size
     */
    size?: 'sm' | 'lg' | null;
    /**
     * Spacing
     */
    spacing?: 'compact' | 'normal' | 'relaxed' | null;
};

type ApiPhilosophySharedTypeShape30 = {
    /**
     * Format
     */
    format: 'plain' | 'html';
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Id
     */
    id: string;
};

type ApiPhilosophySharedTypeShape34 = {
    /**
     * Release Id
     */
    release_id: string;
    /**
     * Template Id
     */
    template_id: string;
    /**
     * Version
     */
    version: number;
};

type ApiPhilosophySharedTypeShape37 = {
    /**
     * Variant
     */
    variant?:
        | 'primary'
        | 'secondary'
        | 'success'
        | 'info'
        | 'warning'
        | 'danger'
        | 'light'
        | 'dark'
        | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

type ApiPhilosophySharedTypeShape41 = {
    /**
     * Max
     */
    max?: number;
    /**
     * Maxheight
     */
    maxHeight?: string | null;
    /**
     * Maxwidth
     */
    maxWidth?: string | null;
    /**
     * Min
     */
    min?: number;
    /**
     * Minheight
     */
    minHeight?: string | null;
    /**
     * Minwidth
     */
    minWidth?: string | null;
};

type ApiPhilosophySharedTypeShape43 = {
    /**
     * Newwindow
     */
    newWindow?: boolean;
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
    /**
     * Outline
     */
    outline?: boolean;
};

type ApiPhilosophySharedTypeShape44 = {
    /**
     * Thumbnail
     */
    thumbnail?: boolean | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

type ApiPhilosophySharedTypeShape45 = {
    /**
     * Captionslabel
     */
    captionsLabel?: string;
    /**
     * Captionslanguage
     */
    captionsLanguage?: string;
    /**
     * Captionssrc
     */
    captionsSrc?: string;
    /**
     * Controls
     */
    controls?: boolean;
};

type ApiPhilosophySharedTypeShape47 = {
    /**
     * Alt
     */
    alt: string;
    /**
     * Arialabel
     */
    ariaLabel?: string | null;
    /**
     * Aspectratio
     */
    aspectRatio?: '1x1' | '4x3' | '16x9' | '21x9' | null;
};

type ApiPhilosophySharedTypeShape51 = {
    /**
     * Flexgrow
     */
    flexGrow?: boolean | null;
    /**
     * Flexshrink
     */
    flexShrink?: boolean | null;
    /**
     * Flush
     */
    flush?: boolean;
};

type ApiPhilosophySharedTypeShape52 = {
    /**
     * Id
     */
    id: string;
    /**
     * Lineheight
     */
    lineHeight?: '1' | 'sm' | 'base' | 'lg' | null;
    /**
     * Loop
     */
    loop?: boolean;
};

type ApiPhilosophySharedTypeShape54 = {
    /**
     * Targetid
     */
    targetId?: string | null;
    /**
     * Targetkey
     */
    targetKey?: string | null;
    /**
     * Text
     */
    text?: string;
};

export type AccordionItemProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 & {
            /**
             * Eventkey
             */
            eventKey: string;
        } & ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape20
>;

export type AccordionProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Alignself
         */
        alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
        /**
         * Alignment
         */
        alignment?: 'start' | 'center' | 'end' | null;
        /**
         * Alwaysopen
         */
        alwaysOpen?: boolean;
        /**
         * Arialabel
         */
        ariaLabel?: string | null;
    } & ApiPhilosophySharedTypeShape11 & {
            /**
             * Defaultactivekey
             */
            defaultActiveKey?: string;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape51 &
        ApiPhilosophySharedTypeShape16 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type AlertProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Dismissible
         */
        dismissible?: boolean;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape19
>;

export type AudioProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape17 & {
        /**
         * Autoplay
         */
        autoPlay?: boolean;
    } & ApiPhilosophySharedTypeShape11 &
        ApiPhilosophySharedTypeShape45 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 &
        ApiPhilosophySharedTypeShape52 &
        ApiPhilosophySharedTypeShape7 & {
            /**
             * Muted
             */
            muted?: boolean;
        } & ApiPhilosophySharedTypeShape1 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Src
             */
            src?: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type BadgeProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 & {
            /**
             * Element
             */
            element?: 'div' | 'span';
        } & ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Pill
             */
            pill?: boolean;
        } & ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape19
>;

export type BootstrapBlock =
    | SlideStack
    | SlideDivider
    | SlideAlert
    | SlideContentList
    | SlideContentListItem
    | SlideDescriptionList
    | SlideDescriptionTerm
    | SlideDescriptionDetails
    | SlideContainer
    | SlideText
    | SlideFigure
    | SlideBlockquote
    | SlideFigcaption
    | SlideCite
    | SlideTable
    | SlideTableHead
    | SlideTableBody
    | SlideTableFoot
    | SlideTableRow
    | SlideTableHeader
    | SlideTableCell
    | SlideTableCaption
    | SlideIndicator
    | SlideBadge
    | SlideListGroup
    | SlideListGroupItem
    | SlideCard
    | SlideCardHeader
    | SlideCardBody
    | SlideCardFooter
    | SlideCardTitle
    | SlideCardSubtitle
    | SlideCardText
    | SlideCardLink
    | SlideCardImage
    | SlideCardImageOverlay
    | SlideCardGroup;

export type BootstrapProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type BreadcrumbItemProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Active
         */
        active?: boolean;
    } & ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Href
             */
            href?: string | null;
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text?: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type BreadcrumbProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type ButtonGroupProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape26 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Vertical
             */
            vertical?: boolean;
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type ButtonProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Action
         */
        action?:
            | 'none'
            | 'link'
            | 'toggle'
            | 'show'
            | 'hide'
            | 'select-tab'
            | 'next-slide'
            | 'previous-slide';
    } & ApiPhilosophySharedTypeShape9 & {
            /**
             * Disabled
             */
            disabled?: boolean;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Href
             */
            href?: string | null;
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape5 &
        ApiPhilosophySharedTypeShape43 &
        ApiPhilosophySharedTypeShape3 &
        ApiPhilosophySharedTypeShape26 &
        ApiPhilosophySharedTypeShape54 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape19
>;

export type CardImageProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Alignself
         */
        alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
        /**
         * Alignment
         */
        alignment?: 'start' | 'center' | 'end' | null;
    } & ApiPhilosophySharedTypeShape47 &
        ApiPhilosophySharedTypeShape11 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape5 & {
            /**
             * Objectfit
             */
            objectFit?: 'contain' | 'cover' | 'fill' | 'scale-down' | 'none' | null;
        } & ApiPhilosophySharedTypeShape1 & {
            /**
             * Position
             */
            position?: 'top' | 'bottom';
        } & ApiPhilosophySharedTypeShape18 & {
            /**
             * Src
             */
            src: string;
        } & ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape44
>;

export type CardLinkProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Href
             */
            href: string;
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type CardSubtitleProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 & {
            /**
             * Element
             */
            element?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
        } & ApiPhilosophySharedTypeShape15 &
        ApiPhilosophySharedTypeShape30 &
        ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type CardTitleProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 & {
            /**
             * Element
             */
            element?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
        } & ApiPhilosophySharedTypeShape15 &
        ApiPhilosophySharedTypeShape30 &
        ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type CarouselItemProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Caption
         */
        caption?: string;
    } & ApiPhilosophySharedTypeShape2 & {
            /**
             * Eventkey
             */
            eventKey: string;
        } & ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape20
>;

export type CarouselProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Controls
         */
        controls?: boolean;
        /**
         * Defaultactivekey
         */
        defaultActiveKey?: string;
    } & ApiPhilosophySharedTypeShape2 & {
            /**
             * Fade
             */
            fade?: boolean;
        } & ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Indicators
             */
            indicators?: boolean;
            /**
             * Interval
             */
            interval?: number;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type ContainerProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 & {
            /**
             * Flexgrow
             */
            flexGrow?: boolean | null;
            /**
             * Flexshrink
             */
            flexShrink?: boolean | null;
            /**
             * Fluid
             */
            fluid?: boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
        } & ApiPhilosophySharedTypeShape16 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape4 &
        ApiPhilosophySharedTypeShape14 & {
            /**
             * Padding
             */
            padding?: number;
        } & ApiPhilosophySharedTypeShape10 & {
            /**
             * Parentid
             */
            parentId?: string | null;
        } & ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type ContentListProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Inline
             */
            inline?: boolean;
        } & ApiPhilosophySharedTypeShape4 & {
            /**
             * Ordered
             */
            ordered?: boolean;
        } & ApiPhilosophySharedTypeShape3 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Unstyled
             */
            unstyled?: boolean;
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type DividerProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Direction
         */
        direction?: 'horizontal' | 'vertical';
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type DropdownItemProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Action
         */
        action?:
            | 'none'
            | 'link'
            | 'toggle'
            | 'show'
            | 'hide'
            | 'select-tab'
            | 'next-slide'
            | 'previous-slide';
    } & ApiPhilosophySharedTypeShape9 & {
            /**
             * Disabled
             */
            disabled?: boolean;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Href
             */
            href?: string | null;
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape5 &
        ApiPhilosophySharedTypeShape43 &
        ApiPhilosophySharedTypeShape3 &
        ApiPhilosophySharedTypeShape26 &
        ApiPhilosophySharedTypeShape54 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape19
>;

export type DropdownProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text?: string;
        } & ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape19
>;

export type EmbedProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Alignself
         */
        alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
        /**
         * Alignment
         */
        alignment?: 'start' | 'center' | 'end' | null;
        /**
         * Allowfullscreen
         */
        allowFullScreen?: boolean;
        /**
         * Arialabel
         */
        ariaLabel?: string | null;
    } & ApiPhilosophySharedTypeShape11 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Src
             */
            src?: string;
        } & ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape20
>;

export type GroupProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 & {
            /**
             * Element
             */
            element?: 'div' | 'section' | 'article' | 'aside';
        } & ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type InteractionBlock =
    | SlideGroup
    | SlideRatio
    | SlideAccordion
    | SlideAccordionItem
    | SlideTabs
    | SlideTab
    | SlideButton
    | SlideButtonGroup
    | SlideReveal
    | SlideTooltip
    | SlidePopover
    | SlideCarousel
    | SlideCarouselItem
    | SlideProgress
    | SlideModal
    | SlideOffcanvas
    | SlideDropdown
    | SlideToast
    | SlidePracticeInput
    | SlidePracticeSelect
    | SlidePracticeCheck
    | SlidePracticeRange
    | SlideBreadcrumb
    | SlideBreadcrumbItem
    | SlideVideo
    | SlideAudio
    | SlideEmbed
    | SlideDropdownItem;

export type JsonObjectInput = {
    [key: string]: JsonValueInput;
};

export type JsonValueInput =
    | string
    | number
    | boolean
    | Array<JsonValueInput>
    | {
          [key: string]: JsonValueInput;
      }
    | null;

export type LessonSimulatorSource =
    | ({
          kind: 'staff-release';
      } & LessonSimulatorStaffReleaseSource)
    | ({
          kind: 'staff-draft';
      } & LessonSimulatorStaffDraftSource)
    | ({
          kind: 'workspace-template';
      } & LessonSimulatorWorkspaceTemplateSource);

export type LessonSimulatorStaffDraftSource = {
    /**
     * Draft Id
     */
    draft_id: string;
    /**
     * Kind
     */
    kind: 'staff-draft';
    /**
     * Name
     */
    name: string;
    /**
     * Template Id
     */
    template_id: string;
    /**
     * Updated At
     */
    updated_at: string;
};

export type LessonSimulatorStaffReleaseSource = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Digest
         */
        digest: string;
        /**
         * Kind
         */
        kind: 'staff-release';
        /**
         * Name
         */
        name: string;
    } & ApiPhilosophySharedTypeShape34
>;

export type LessonSimulatorWorkspaceTemplateSource = {
    /**
     * Key
     */
    key: string;
    /**
     * Kind
     */
    kind: 'workspace-template';
    /**
     * Name
     */
    name: string;
    template_id: string;
    /**
     * Tenant Id
     */
    tenant_id: string;
    /**
     * Updated On
     */
    updated_on: string;
};

export type LessonSlide = {
    /**
     * Body
     */
    body: string;
    /**
     * Durationms
     */
    durationMs: number;
    /**
     * Events
     */
    events: Array<SlideTimelineEvent>;
    /**
     * Id
     */
    id: string;
    /**
     * Note
     */
    note: string;
    /**
     * Title
     */
    title: string;
    /**
     * Transition
     */
    transition: 'none' | 'fade' | 'slide' | 'zoom';
};

export type LessonSlideDocumentInput = {
    /**
     * Content
     */
    content: {
        [key: string]: PuckSlideContentInput;
    };
    lesson: SlideLesson;
    narration: SlideNarration;
    simulator: JsonObjectInput;
    simulator_content?: JsonObjectInput | null;
    simulator_source?: LessonSimulatorSource | null;
    /**
     * Version
     */
    version: 3;
};

export type ListGroupItemProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Active
         */
        active?: boolean;
    } & ApiPhilosophySharedTypeShape9 & {
            /**
             * Disabled
             */
            disabled?: boolean;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape37
>;

export type ListGroupProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape51 &
        ApiPhilosophySharedTypeShape16 & {
            /**
             * Horizontal
             */
            horizontal?: boolean;
            /**
             * Horizontalbreakpoint
             */
            horizontalBreakpoint?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | null;
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape5 & {
            /**
             * Numbered
             */
            numbered?: boolean;
        } & ApiPhilosophySharedTypeShape1 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type ModalProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Centered
         */
        centered?: boolean;
        /**
         * Closebutton
         */
        closeButton?: boolean;
        /**
         * Defaultopen
         */
        defaultOpen?: boolean;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Rounded
             */
            rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
            /**
             * Scrollable
             */
            scrollable?: boolean;
            /**
             * Shadow
             */
            shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
            /**
             * Size
             */
            size?: 'sm' | 'lg' | 'xl' | 'fullscreen';
            /**
             * Spacing
             */
            spacing?: 'compact' | 'normal' | 'relaxed' | null;
        } & ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape20
>;

export type OffcanvasProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape17 & {
        /**
         * Backdrop
         */
        backdrop?: boolean;
    } & ApiPhilosophySharedTypeShape11 & {
            /**
             * Closebutton
             */
            closeButton?: boolean;
            /**
             * Defaultopen
             */
            defaultOpen?: boolean;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Placement
             */
            placement?: 'start' | 'end' | 'top' | 'bottom';
        } & ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape20
>;

export type PopoverProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Placement
             */
            placement?: 'top' | 'bottom' | 'start' | 'end';
        } & ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text?: string;
        } & ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape20
>;

export type PracticeCheckProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Defaultchecked
         */
        defaultChecked?: boolean;
        /**
         * Disabled
         */
        disabled?: boolean;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Label
             */
            label?: string;
        } & ApiPhilosophySharedTypeShape5 & {
            /**
             * Name
             */
            name?: string;
        } & ApiPhilosophySharedTypeShape1 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Type
             */
            type?: 'checkbox' | 'switch' | 'radio';
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type PracticeInputProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Defaultvalue
         */
        defaultValue?: string;
        /**
         * Disabled
         */
        disabled?: boolean;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Label
             */
            label?: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Placeholder
             */
            placeholder?: string;
            /**
             * Required
             */
            required?: boolean;
        } & ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Type
             */
            type?: 'text' | 'email' | 'number' | 'textarea';
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type PracticeOption = {
    /**
     * Disabled
     */
    disabled?: boolean;
    /**
     * Label
     */
    label: string;
    /**
     * Value
     */
    value: string;
};

export type PracticeRangeProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Defaultvalue
         */
        defaultValue?: number;
        /**
         * Disabled
         */
        disabled?: boolean;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Label
             */
            label?: string;
        } & ApiPhilosophySharedTypeShape8 &
        ApiPhilosophySharedTypeShape41 &
        ApiPhilosophySharedTypeShape1 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Step
             */
            step?: number;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type PracticeSelectProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Defaultvalue
         */
        defaultValue?: string;
        /**
         * Disabled
         */
        disabled?: boolean;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Label
             */
            label?: string;
        } & ApiPhilosophySharedTypeShape4 & {
            /**
             * Options
             */
            options?: Array<PracticeOption>;
        } & ApiPhilosophySharedTypeShape3 & {
            /**
             * Required
             */
            required?: boolean;
        } & ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type ProgressProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Alignself
         */
        alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
        /**
         * Alignment
         */
        alignment?: 'start' | 'center' | 'end' | null;
        /**
         * Animated
         */
        animated?: boolean;
        /**
         * Arialabel
         */
        ariaLabel?: string | null;
    } & ApiPhilosophySharedTypeShape11 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Label
             */
            label?: string;
        } & ApiPhilosophySharedTypeShape8 &
        ApiPhilosophySharedTypeShape41 &
        ApiPhilosophySharedTypeShape1 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Striped
             */
            striped?: boolean;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Value
             */
            value?: number;
        } & ApiPhilosophySharedTypeShape19
>;

export type PuckRootInput = {
    props: PuckRootPropsInput;
};

export type PuckRootPropsInput = {
    container?: SlideRootContainer | null;
    simulator: SlideSimulatorLayoutInput;
    /**
     * Title
     */
    title: string;
};

export type PuckSlideContentInput = {
    /**
     * Content
     */
    content: Array<
        | SlideHeading
        | SlideParagraph
        | SlideCallout
        | SlideImage
        | SlideRow
        | SlideColumn
        | BootstrapBlock
        | InteractionBlock
    >;
    root: PuckRootInput;
};

export type RatioProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape17 & {
        /**
         * Aspectratio
         */
        aspectRatio?: '1x1' | '4x3' | '16x9' | '21x9';
    } & ApiPhilosophySharedTypeShape11 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type RevealProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Defaultopen
         */
        defaultOpen?: boolean;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type RichTextProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape15 &
        ApiPhilosophySharedTypeShape30 &
        ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type SemanticTextProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 & {
            /**
             * Element
             */
            element: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span' | 'lead';
        } & ApiPhilosophySharedTypeShape15 &
        ApiPhilosophySharedTypeShape30 &
        ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type SlideAccordion = {
    props: AccordionProps;
    /**
     * Type
     */
    type: 'Accordion';
};

export type SlideAccordionItem = {
    props: AccordionItemProps;
    /**
     * Type
     */
    type: 'AccordionItem';
};

export type SlideAlert = {
    props: AlertProps;
    /**
     * Type
     */
    type: 'Alert';
};

export type SlideAudio = {
    props: AudioProps;
    /**
     * Type
     */
    type: 'Audio';
};

export type SlideBadge = {
    props: BadgeProps;
    /**
     * Type
     */
    type: 'Badge';
};

export type SlideBlockquote = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'Blockquote';
};

export type SlideBreadcrumb = {
    props: BreadcrumbProps;
    /**
     * Type
     */
    type: 'Breadcrumb';
};

export type SlideBreadcrumbItem = {
    props: BreadcrumbItemProps;
    /**
     * Type
     */
    type: 'BreadcrumbItem';
};

export type SlideButton = {
    props: ButtonProps;
    /**
     * Type
     */
    type: 'Button';
};

export type SlideButtonGroup = {
    props: ButtonGroupProps;
    /**
     * Type
     */
    type: 'ButtonGroup';
};

export type SlideCallout = {
    props: SlideCalloutProps;
    /**
     * Type
     */
    type: 'Callout';
};

export type SlideCalloutProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Hideafterseconds
             */
            hideAfterSeconds: number;
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Rounded
             */
            rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
            /**
             * Shadow
             */
            shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
            /**
             * Showafterseconds
             */
            showAfterSeconds: number;
            /**
             * Spacing
             */
            spacing?: 'compact' | 'normal' | 'relaxed' | null;
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Variant
             */
            variant?: 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | null;
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type SlideCard = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'Card';
};

export type SlideCardBody = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'CardBody';
};

export type SlideCardFooter = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'CardFooter';
};

export type SlideCardGroup = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'CardGroup';
};

export type SlideCardHeader = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'CardHeader';
};

export type SlideCardImage = {
    props: CardImageProps;
    /**
     * Type
     */
    type: 'CardImage';
};

export type SlideCardImageOverlay = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'CardImageOverlay';
};

export type SlideCardLink = {
    props: CardLinkProps;
    /**
     * Type
     */
    type: 'CardLink';
};

export type SlideCardSubtitle = {
    props: CardSubtitleProps;
    /**
     * Type
     */
    type: 'CardSubtitle';
};

export type SlideCardText = {
    props: RichTextProps;
    /**
     * Type
     */
    type: 'CardText';
};

export type SlideCardTitle = {
    props: CardTitleProps;
    /**
     * Type
     */
    type: 'CardTitle';
};

export type SlideCarousel = {
    props: CarouselProps;
    /**
     * Type
     */
    type: 'Carousel';
};

export type SlideCarouselItem = {
    props: CarouselItemProps;
    /**
     * Type
     */
    type: 'CarouselItem';
};

export type SlideCite = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'Cite';
};

export type SlideColumn = {
    props: SlideColumnProps;
    /**
     * Type
     */
    type: 'Column';
};

export type SlideColumnProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Alignself
         */
        alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
        /**
         * Arialabel
         */
        ariaLabel?: string | null;
    } & ApiPhilosophySharedTypeShape11 &
        ApiPhilosophySharedTypeShape2 & {
            /**
             * Extraextralargeoffset
             */
            extraExtraLargeOffset?: number | null;
            /**
             * Extraextralargeorder
             */
            extraExtraLargeOrder?: number | null;
            /**
             * Extraextralargewidth
             */
            extraExtraLargeWidth?: number | null;
            /**
             * Extraextralargewidthmode
             */
            extraExtraLargeWidthMode?: 'fixed' | 'equal' | 'auto' | null;
            /**
             * Extralargeoffset
             */
            extraLargeOffset?: number | null;
            /**
             * Extralargeorder
             */
            extraLargeOrder?: number | null;
            /**
             * Extralargewidth
             */
            extraLargeWidth?: number | null;
            /**
             * Extralargewidthmode
             */
            extraLargeWidthMode?: 'fixed' | 'equal' | 'auto' | null;
        } & ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Largeoffset
             */
            largeOffset?: number | null;
            /**
             * Largeorder
             */
            largeOrder?: number | null;
            /**
             * Largewidth
             */
            largeWidth?: number | null;
            /**
             * Largewidthmode
             */
            largeWidthMode?: 'fixed' | 'equal' | 'auto' | null;
        } & ApiPhilosophySharedTypeShape8 & {
            /**
             * Maxheight
             */
            maxHeight?: string | null;
            /**
             * Maxwidth
             */
            maxWidth?: string | null;
            /**
             * Mediumoffset
             */
            mediumOffset?: number | null;
            /**
             * Mediumorder
             */
            mediumOrder?: number | null;
            /**
             * Mediumwidth
             */
            mediumWidth?: number | null;
            /**
             * Mediumwidthmode
             */
            mediumWidthMode?: 'fixed' | 'equal' | 'auto' | null;
            /**
             * Minheight
             */
            minHeight?: string | null;
            /**
             * Minwidth
             */
            minWidth?: string | null;
            /**
             * Mobilewidth
             */
            mobileWidth: number;
            /**
             * Mobilewidthmode
             */
            mobileWidthMode?: 'fixed' | 'equal' | 'auto' | null;
            /**
             * Objectposition
             */
            objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
            /**
             * Offset
             */
            offset?: number | null;
            /**
             * Opacity
             */
            opacity?: number | null;
            /**
             * Order
             */
            order?: number | null;
        } & ApiPhilosophySharedTypeShape14 &
        ApiPhilosophySharedTypeShape10 & {
            /**
             * Parentid
             */
            parentId: string;
            /**
             * Rounded
             */
            rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
            /**
             * Shadow
             */
            shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
            /**
             * Smalloffset
             */
            smallOffset?: number | null;
            /**
             * Smallorder
             */
            smallOrder?: number | null;
            /**
             * Smallwidth
             */
            smallWidth?: number | null;
            /**
             * Smallwidthmode
             */
            smallWidthMode?: 'fixed' | 'equal' | 'auto' | null;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Width
             */
            width: number;
            /**
             * Widthmode
             */
            widthMode?: 'fixed' | 'equal' | 'auto' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type SlideContainer = {
    props: ContainerProps;
    /**
     * Type
     */
    type: 'Container';
};

export type SlideContentList = {
    props: ContentListProps;
    /**
     * Type
     */
    type: 'ContentList';
};

export type SlideContentListItem = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'ContentListItem';
};

export type SlideCursorAnchor =
    | SlideCursorComponentAnchor
    | SlideCursorScreenAnchor
    | SlideCursorRecordAnchor;

export type SlideCursorComponentAnchor = {
    /**
     * Componentid
     */
    componentId: string;
    /**
     * Kind
     */
    kind: 'component';
};

export type SlideCursorEvent = {
    /**
     * Atms
     */
    atMs: number;
    /**
     * Click
     */
    click: boolean;
    /**
     * Color
     */
    color: string;
    /**
     * Command
     */
    command: 'cursor';
    /**
     * Durationms
     */
    durationMs: number;
    from: SlideCursorAnchor;
    /**
     * Id
     */
    id: string;
    /**
     * Rotationdegrees
     */
    rotationDegrees: number;
    to: SlideCursorAnchor;
};

export type SlideCursorRecordAnchor = {
    /**
     * Anchor
     */
    anchor:
        | 'email-row'
        | 'email-body'
        | 'conversation-row'
        | 'conversation-body'
        | 'contact-row'
        | 'contact-detail'
        | 'browser-page';
    /**
     * Kind
     */
    kind: 'simulator';
    /**
     * Recordid
     */
    recordId: string;
};

export type SlideCursorScreenAnchor = {
    /**
     * Anchor
     */
    anchor: 'screen' | 'home-control';
    /**
     * Kind
     */
    kind: 'simulator';
};

export type SlideDescriptionDetails = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'DescriptionDetails';
};

export type SlideDescriptionList = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'DescriptionList';
};

export type SlideDescriptionTerm = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'DescriptionTerm';
};

export type SlideDivider = {
    props: DividerProps;
    /**
     * Type
     */
    type: 'Divider';
};

export type SlideDropdown = {
    props: DropdownProps;
    /**
     * Type
     */
    type: 'Dropdown';
};

export type SlideDropdownItem = {
    props: DropdownItemProps;
    /**
     * Type
     */
    type: 'DropdownItem';
};

export type SlideEmbed = {
    props: EmbedProps;
    /**
     * Type
     */
    type: 'Embed';
};

export type SlideFigcaption = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'Figcaption';
};

export type SlideFigure = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'Figure';
};

export type SlideGroup = {
    props: GroupProps;
    /**
     * Type
     */
    type: 'Group';
};

export type SlideHeading = {
    props: SlideHeadingProps;
    /**
     * Type
     */
    type: 'Heading';
};

export type SlideHeadingProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Level
             */
            level?: 1 | 2 | 3 | 4 | 5 | 6 | null;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type SlideImage = {
    props: SlideImageProps;
    /**
     * Type
     */
    type: 'Image';
};

export type SlideImageProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Alignself
         */
        alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
        /**
         * Alignment
         */
        alignment: 'start' | 'center' | 'end';
    } & ApiPhilosophySharedTypeShape47 &
        ApiPhilosophySharedTypeShape11 & {
            /**
             * Caption
             */
            caption: string;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape5 & {
            /**
             * Objectfit
             */
            objectFit?: 'contain' | 'cover' | 'fill' | 'scale-down' | 'none' | null;
        } & ApiPhilosophySharedTypeShape1 & {
            /**
             * Rounded
             */
            rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
            /**
             * Shadow
             */
            shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
            /**
             * Size
             */
            size: 'small' | 'medium' | 'large' | 'full';
            /**
             * Src
             */
            src: string;
        } & ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape44
>;

export type SlideIndicator = {
    props: BadgeProps;
    /**
     * Type
     */
    type: 'Indicator';
};

export type SlideLesson = {
    /**
     * Format
     */
    format: 'deliveryplus-slides-v3';
    /**
     * Slides
     */
    slides: Array<LessonSlide>;
};

export type SlideListGroup = {
    props: ListGroupProps;
    /**
     * Type
     */
    type: 'ListGroup';
};

export type SlideListGroupItem = {
    props: ListGroupItemProps;
    /**
     * Type
     */
    type: 'ListGroupItem';
};

export type SlideModal = {
    props: ModalProps;
    /**
     * Type
     */
    type: 'Modal';
};

export type SlideNarration = {
    /**
     * Enabled
     */
    enabled: boolean;
    /**
     * Voice
     */
    voice: string;
};

export type SlideNavigateEvent = {
    /**
     * Atms
     */
    atMs: number;
    /**
     * Command
     */
    command: 'navigate';
    destination: SlideSimulatorDestination;
    /**
     * Id
     */
    id: string;
};

export type SlideOffcanvas = {
    props: OffcanvasProps;
    /**
     * Type
     */
    type: 'Offcanvas';
};

export type SlideParagraph = {
    props: SlideTextProps;
    /**
     * Type
     */
    type: 'Paragraph';
};

export type SlidePopover = {
    props: PopoverProps;
    /**
     * Type
     */
    type: 'Popover';
};

export type SlidePracticeCheck = {
    props: PracticeCheckProps;
    /**
     * Type
     */
    type: 'PracticeCheck';
};

export type SlidePracticeInput = {
    props: PracticeInputProps;
    /**
     * Type
     */
    type: 'PracticeInput';
};

export type SlidePracticeRange = {
    props: PracticeRangeProps;
    /**
     * Type
     */
    type: 'PracticeRange';
};

export type SlidePracticeSelect = {
    props: PracticeSelectProps;
    /**
     * Type
     */
    type: 'PracticeSelect';
};

export type SlideProgress = {
    props: ProgressProps;
    /**
     * Type
     */
    type: 'Progress';
};

export type SlideRatio = {
    props: RatioProps;
    /**
     * Type
     */
    type: 'Ratio';
};

export type SlideReveal = {
    props: RevealProps;
    /**
     * Type
     */
    type: 'Reveal';
};

export type SlideRootContainer = {
    /**
     * Background
     */
    background?:
        | 'primary'
        | 'secondary'
        | 'success'
        | 'info'
        | 'warning'
        | 'danger'
        | 'light'
        | 'dark'
        | 'body'
        | 'transparent';
    /**
     * Fluid
     */
    fluid?: boolean | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
    /**
     * Padding
     */
    padding?: number;
};

export type SlideRow = {
    props: SlideRowProps;
    /**
     * Type
     */
    type: 'Row';
};

export type SlideRowProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Alignself
         */
        alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
        /**
         * Alignment
         */
        alignment: 'start' | 'center' | 'end' | 'stretch';
        /**
         * Arialabel
         */
        ariaLabel?: string | null;
    } & ApiPhilosophySharedTypeShape11 & {
            /**
             * Columns
             */
            columns?: number | null;
            /**
             * Columnslg
             */
            columnsLg?: number | null;
            /**
             * Columnsmd
             */
            columnsMd?: number | null;
            /**
             * Columnssm
             */
            columnsSm?: number | null;
            /**
             * Columnsxl
             */
            columnsXl?: number | null;
            /**
             * Columnsxxl
             */
            columnsXxl?: number | null;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape15 & {
            /**
             * Gap
             */
            gap: number;
            /**
             * Gutterxlg
             */
            gutterXLg?: number | null;
            /**
             * Gutterxmd
             */
            gutterXMd?: number | null;
            /**
             * Gutterxsm
             */
            gutterXSm?: number | null;
            /**
             * Gutterxxl
             */
            gutterXXl?: number | null;
            /**
             * Gutterxxxl
             */
            gutterXXxl?: number | null;
            /**
             * Gutterylg
             */
            gutterYLg?: number | null;
            /**
             * Gutterymd
             */
            gutterYMd?: number | null;
            /**
             * Gutterysm
             */
            gutterYSm?: number | null;
            /**
             * Gutteryxl
             */
            gutterYXl?: number | null;
            /**
             * Gutteryxxl
             */
            gutterYXxl?: number | null;
            /**
             * Heightvalue
             */
            heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
            /**
             * Horizontalgap
             */
            horizontalGap?: number | null;
            /**
             * Id
             */
            id: string;
            /**
             * Justify
             */
            justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly' | null;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Rounded
             */
            rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
            /**
             * Shadow
             */
            shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Verticalgap
             */
            verticalGap?: number | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
            /**
             * Wrap
             */
            wrap?: boolean | null;
        }
>;

export type SlideSimulatorDestination = {
    /**
     * App
     */
    app: 'home' | 'phone' | 'messages' | 'email' | 'internet';
    /**
     * Screen
     */
    screen: string;
    /**
     * Target
     */
    target?: SlideSimulatorDestinationTarget;
};

export type SlideSimulatorDestinationTarget =
    | ({
          kind: 'call' | 'contact' | 'conversation' | 'email' | 'photo' | 'vault-entry';
      } & SlideSimulatorRecordTarget)
    | ({
          kind: 'vault-folder';
      } & SlideSimulatorVaultFolderTarget);

export type SlideSimulatorLayoutInput = {
    /**
     * Position
     */
    position: 'left' | 'right';
    /**
     * Size
     */
    size: 'small' | 'medium' | 'large';
    snapshot?: SlideSimulatorSnapshotInput | null;
    /**
     * Visible
     */
    visible: boolean;
};

export type SlideSimulatorRecordTarget = {
    /**
     * Id
     */
    id: string;
    /**
     * Kind
     */
    kind: 'conversation' | 'email' | 'contact' | 'call' | 'photo' | 'vault-entry';
};

export type SlideSimulatorSnapshotInput = {
    simulator: JsonObjectInput;
    simulator_content?: JsonObjectInput | null;
    simulator_source?: LessonSimulatorSource | null;
};

export type SlideSimulatorVaultFolderTarget = {
    /**
     * Folder
     */
    folder: string | null;
    /**
     * Kind
     */
    kind: 'vault-folder';
};

export type SlideStack = {
    props: StackProps;
    /**
     * Type
     */
    type: 'Stack';
};

export type SlideTab = {
    props: TabProps;
    /**
     * Type
     */
    type: 'Tab';
};

export type SlideTable = {
    props: TableProps;
    /**
     * Type
     */
    type: 'Table';
};

export type SlideTableBody = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'TableBody';
};

export type SlideTableCaption = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'TableCaption';
};

export type SlideTableCell = {
    props: TableCellProps;
    /**
     * Type
     */
    type: 'TableCell';
};

export type SlideTableFoot = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'TableFoot';
};

export type SlideTableHead = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'TableHead';
};

export type SlideTableHeader = {
    props: TableHeaderProps;
    /**
     * Type
     */
    type: 'TableHeader';
};

export type SlideTableRow = {
    props: BootstrapProps;
    /**
     * Type
     */
    type: 'TableRow';
};

export type SlideTabs = {
    props: TabsProps;
    /**
     * Type
     */
    type: 'Tabs';
};

export type SlideText = {
    props: SemanticTextProps;
    /**
     * Type
     */
    type: 'Text';
};

export type SlideTextProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type SlideTimelineEvent =
    | ({
          command: 'navigate';
      } & SlideNavigateEvent)
    | ({
          command: 'cursor';
      } & SlideCursorEvent);

export type SlideToast = {
    props: ToastProps;
    /**
     * Type
     */
    type: 'Toast';
};

export type SlideTooltip = {
    props: TooltipProps;
    /**
     * Type
     */
    type: 'Tooltip';
};

export type SlideVideo = {
    props: VideoProps;
    /**
     * Type
     */
    type: 'Video';
};

export type StackProps = ApiPhilosophySharedTypeObject0<
    {
        /**
         * Align
         */
        align?: 'start' | 'center' | 'end' | 'stretch';
    } & ApiPhilosophySharedTypeShape9 & {
            /**
             * Direction
             */
            direction?: 'horizontal' | 'vertical';
            /**
             * Directionlg
             */
            directionLg?: 'horizontal' | 'vertical' | null;
            /**
             * Directionmd
             */
            directionMd?: 'horizontal' | 'vertical' | null;
            /**
             * Directionsm
             */
            directionSm?: 'horizontal' | 'vertical' | null;
            /**
             * Directionxl
             */
            directionXl?: 'horizontal' | 'vertical' | null;
            /**
             * Directionxxl
             */
            directionXxl?: 'horizontal' | 'vertical' | null;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape15 & {
            /**
             * Gap
             */
            gap?: number;
            /**
             * Gaplg
             */
            gapLg?: number | null;
            /**
             * Gapmd
             */
            gapMd?: number | null;
            /**
             * Gapsm
             */
            gapSm?: number | null;
            /**
             * Gapxl
             */
            gapXl?: number | null;
            /**
             * Gapxxl
             */
            gapXxl?: number | null;
            /**
             * Heightvalue
             */
            heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
            /**
             * Id
             */
            id: string;
            /**
             * Justify
             */
            justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
            /**
             * Wrap
             */
            wrap?: boolean;
        }
>;

export type StaffImageAsset = {
    /**
     * Bytes
     */
    bytes: number;
    /**
     * Created At
     */
    created_at: string;
    /**
     * Height
     */
    height: number;
    /**
     * Id
     */
    id: string;
    /**
     * Name
     */
    name: string;
    /**
     * Url
     */
    url: string;
    /**
     * Width
     */
    width: number;
};

export type StaffImagePage = {
    /**
     * Items
     */
    items: Array<StaffImageAsset>;
    /**
     * Next Cursor
     */
    next_cursor: string | null;
};

export type TabProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Disabled
         */
        disabled?: boolean;
    } & ApiPhilosophySharedTypeShape2 & {
            /**
             * Eventkey
             */
            eventKey: string;
        } & ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape20
>;

export type TableCellProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Colspan
         */
        colSpan?: number;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Rounded
             */
            rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
            /**
             * Rowspan
             */
            rowSpan?: number;
            /**
             * Shadow
             */
            shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
            /**
             * Spacing
             */
            spacing?: 'compact' | 'normal' | 'relaxed' | null;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type TableHeaderProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Colspan
         */
        colSpan?: number;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Rounded
             */
            rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
            /**
             * Rowspan
             */
            rowSpan?: number;
            /**
             * Scope
             */
            scope?: 'col' | 'row' | 'colgroup' | 'rowgroup';
            /**
             * Shadow
             */
            shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
            /**
             * Spacing
             */
            spacing?: 'compact' | 'normal' | 'relaxed' | null;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type TableProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Bordered
         */
        bordered?: boolean;
        /**
         * Borderless
         */
        borderless?: boolean | null;
        /**
         * Captiontop
         */
        captionTop?: boolean | null;
        /**
         * Compact
         */
        compact?: boolean | null;
    } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Hover
             */
            hover?: boolean;
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Responsive
             */
            responsive?: boolean;
            /**
             * Responsivebreakpoint
             */
            responsiveBreakpoint?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | null;
        } & ApiPhilosophySharedTypeShape18 & {
            /**
             * Striped
             */
            striped?: boolean;
            /**
             * Stripedcolumns
             */
            stripedColumns?: boolean | null;
        } & ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape37
>;

export type TabsProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 & {
        /**
         * Defaultactivekey
         */
        defaultActiveKey?: string;
    } & ApiPhilosophySharedTypeShape2 & {
            /**
             * Fill
             */
            fill?: boolean;
        } & ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
            /**
             * Justify
             */
            justify?: boolean;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 & {
            /**
             * Variant
             */
            variant?: 'tabs' | 'pills' | 'underline';
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type ToastProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape17 & {
        /**
         * Autohide
         */
        autohide?: boolean;
    } & ApiPhilosophySharedTypeShape11 & {
            /**
             * Defaultopen
             */
            defaultOpen?: boolean;
            /**
             * Delay
             */
            delay?: number;
        } & ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 &
        ApiPhilosophySharedTypeShape18 &
        ApiPhilosophySharedTypeShape12 &
        ApiPhilosophySharedTypeShape20
>;

export type TooltipProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape9 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 & {
            /**
             * Id
             */
            id: string;
        } & ApiPhilosophySharedTypeShape0 & {
            /**
             * Placement
             */
            placement?: 'top' | 'bottom' | 'start' | 'end';
        } & ApiPhilosophySharedTypeShape18 & {
            /**
             * Text
             */
            text?: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;

export type VideoProps = ApiPhilosophySharedTypeObject0<
    ApiPhilosophySharedTypeShape17 & {
        /**
         * Autoplay
         */
        autoPlay?: boolean;
    } & ApiPhilosophySharedTypeShape11 &
        ApiPhilosophySharedTypeShape45 &
        ApiPhilosophySharedTypeShape2 &
        ApiPhilosophySharedTypeShape13 &
        ApiPhilosophySharedTypeShape52 &
        ApiPhilosophySharedTypeShape7 & {
            /**
             * Muted
             */
            muted?: boolean;
        } & ApiPhilosophySharedTypeShape1 & {
            /**
             * Poster
             */
            poster?: string;
        } & ApiPhilosophySharedTypeShape18 & {
            /**
             * Src
             */
            src?: string;
        } & ApiPhilosophySharedTypeShape12 & {
            /**
             * Verticalalign
             */
            verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
            /**
             * Widthvalue
             */
            widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
        }
>;
