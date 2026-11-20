// Generated lesson model closure. Run yarn lesson-editor:contracts; do not edit.
export type AlertProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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

export type BadgeProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Element
     */
    element?: 'div' | 'span';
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
    /**
     * Pill
     */
    pill?: boolean;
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
    /**
     * Text
     */
    text: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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

export type BootstrapProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type CardImageProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
    /**
     * Alt
     */
    alt: string;
    /**
     * Aspectratio
     */
    aspectRatio?: '1x1' | '4x3' | '16x9' | '21x9' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Objectfit
     */
    objectFit?: 'contain' | 'cover' | 'fill' | 'scale-down' | 'none' | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
    /**
     * Position
     */
    position?: 'top' | 'bottom';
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
    /**
     * Src
     */
    src: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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

export type CardLinkProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Href
     */
    href: string;
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
    /**
     * Text
     */
    text: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type CardSubtitleProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Element
     */
    element?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    /**
     * Fontsize
     */
    fontSize?: number | null;
    /**
     * Fontweight
     */
    fontWeight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | null;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
    /**
     * Text
     */
    text: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type CardTitleProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Element
     */
    element?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    /**
     * Fontsize
     */
    fontSize?: number | null;
    /**
     * Fontweight
     */
    fontWeight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | null;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
    /**
     * Text
     */
    text: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type ContainerProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Fluid
     */
    fluid?: boolean;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Padding
     */
    padding?: number;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type ContentListProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
    /**
     * Inline
     */
    inline?: boolean;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Ordered
     */
    ordered?: boolean;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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
};

export type DividerProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Direction
     */
    direction?: 'horizontal' | 'vertical';
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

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

export type LessonSimulatorStaffReleaseSource = {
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
    template_id: WireIntIdOutput;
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

export type ListGroupItemProps = {
    /**
     * Active
     */
    active?: boolean;
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Disabled
     */
    disabled?: boolean;
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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

export type ListGroupProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Flush
     */
    flush?: boolean;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Numbered
     */
    numbered?: boolean;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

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
    >;
    root: PuckRootInput;
};

export type RichTextProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Fontsize
     */
    fontSize?: number | null;
    /**
     * Fontweight
     */
    fontWeight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | null;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
    /**
     * Text
     */
    text: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type SemanticTextProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Element
     */
    element: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span' | 'lead';
    /**
     * Fontsize
     */
    fontSize?: number | null;
    /**
     * Fontweight
     */
    fontWeight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | null;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
    /**
     * Text
     */
    text: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type SlideAlert = {
    props: AlertProps;
    /**
     * Type
     */
    type: 'Alert';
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

export type SlideCallout = {
    props: SlideCalloutProps;
    /**
     * Type
     */
    type: 'Callout';
};

export type SlideCalloutProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Hideafterseconds
     */
    hideAfterSeconds: number;
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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
};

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

export type SlideColumnProps = {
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Extralargewidth
     */
    extraLargeWidth?: number | null;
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
    /**
     * Id
     */
    id: string;
    /**
     * Largewidth
     */
    largeWidth?: number | null;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Mediumwidth
     */
    mediumWidth?: number | null;
    /**
     * Mobilewidth
     */
    mobileWidth: number;
    /**
     * Offset
     */
    offset?: number | null;
    /**
     * Order
     */
    order?: number | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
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
     * Smallwidth
     */
    smallWidth?: number | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Width
     */
    width: number;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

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

export type SlideHeading = {
    props: SlideHeadingProps;
    /**
     * Type
     */
    type: 'Heading';
};

export type SlideHeadingProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
    /**
     * Level
     */
    level?: 1 | 2 | 3 | 4 | 5 | 6 | null;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
    /**
     * Text
     */
    text: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type SlideImage = {
    props: SlideImageProps;
    /**
     * Type
     */
    type: 'Image';
};

export type SlideImageProps = {
    /**
     * Alignment
     */
    alignment: 'start' | 'center' | 'end';
    /**
     * Alt
     */
    alt: string;
    /**
     * Aspectratio
     */
    aspectRatio?: '1x1' | '4x3' | '16x9' | '21x9' | null;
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
    /**
     * Caption
     */
    caption: string;
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Objectfit
     */
    objectFit?: 'contain' | 'cover' | 'fill' | 'scale-down' | 'none' | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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

export type SlideParagraph = {
    props: SlideTextProps;
    /**
     * Type
     */
    type: 'Paragraph';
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
    fluid?: boolean;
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

export type SlideRowProps = {
    /**
     * Alignment
     */
    alignment: 'start' | 'center' | 'end' | 'stretch';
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Fontsize
     */
    fontSize?: number | null;
    /**
     * Fontweight
     */
    fontWeight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | null;
    /**
     * Gap
     */
    gap: number;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
    /**
     * Rounded
     */
    rounded?: '0' | '1' | '2' | '3' | '4' | '5' | 'circle' | 'pill' | null;
    /**
     * Shadow
     */
    shadow?: 'none' | 'sm' | 'normal' | 'lg' | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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
};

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

export type SlideText = {
    props: SemanticTextProps;
    /**
     * Type
     */
    type: 'Text';
};

export type SlideTextProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
    /**
     * Text
     */
    text: string;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type SlideTimelineEvent =
    | ({
          command: 'navigate';
      } & SlideNavigateEvent)
    | ({
          command: 'cursor';
      } & SlideCursorEvent);

export type StackProps = {
    /**
     * Align
     */
    align?: 'start' | 'center' | 'end' | 'stretch';
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Direction
     */
    direction?: 'horizontal' | 'vertical';
    /**
     * Displayheading
     */
    displayHeading?: number | null;
    /**
     * Fontsize
     */
    fontSize?: number | null;
    /**
     * Fontweight
     */
    fontWeight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | null;
    /**
     * Gap
     */
    gap?: number;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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
};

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

export type TableCellProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Colspan
     */
    colSpan?: number;
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type TableHeaderProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Colspan
     */
    colSpan?: number;
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type TableProps = {
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Displayheading
     */
    displayHeading?: number | null;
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
    /**
     * Hover
     */
    hover?: boolean;
    /**
     * Id
     */
    id: string;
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
     * Marginstart
     */
    marginStart?: number | string | null;
    /**
     * Margintop
     */
    marginTop?: number | string | null;
    /**
     * Paddingbottom
     */
    paddingBottom?: number | string | null;
    /**
     * Paddingend
     */
    paddingEnd?: number | string | null;
    /**
     * Paddingstart
     */
    paddingStart?: number | string | null;
    /**
     * Paddingtop
     */
    paddingTop?: number | string | null;
    /**
     * Parentid
     */
    parentId?: string | null;
    /**
     * Responsive
     */
    responsive?: boolean;
    /**
     * Responsivebreakpoint
     */
    responsiveBreakpoint?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | null;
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
    /**
     * Striped
     */
    striped?: boolean;
    /**
     * Stripedcolumns
     */
    stripedColumns?: boolean | null;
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
     * Texttransform
     */
    textTransform?: 'lowercase' | 'uppercase' | 'capitalize' | null;
    /**
     * Textwrap
     */
    textWrap?: 'wrap' | 'nowrap' | 'break' | null;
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

export type WireIntIdOutput = string;
