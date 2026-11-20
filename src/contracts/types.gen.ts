// Generated lesson model closure. Run yarn lesson-editor:contracts; do not edit.
export type AccordionItemProps = {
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
    /**
     * Eventkey
     */
    eventKey: string;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type AccordionProps = {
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
     * Defaultactivekey
     */
    defaultActiveKey?: string;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type AlertProps = {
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
     * Dismissible
     */
    dismissible?: boolean;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type AudioProps = {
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
    /**
     * Autoplay
     */
    autoPlay?: boolean;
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
     * Loop
     */
    loop?: boolean;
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
    /**
     * Muted
     */
    muted?: boolean;
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    src?: string;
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
    /**
     * Element
     */
    element?: 'div' | 'span';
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type BreadcrumbItemProps = {
    /**
     * Active
     */
    active?: boolean;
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Href
     */
    href?: string | null;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    text?: string;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type BreadcrumbProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type ButtonGroupProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
};

export type ButtonProps = {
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Href
     */
    href?: string | null;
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

export type CardImageProps = {
    /**
     * Alignself
     */
    alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
    /**
     * Alignment
     */
    alignment?: 'start' | 'center' | 'end' | null;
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
    /**
     * Objectfit
     */
    objectFit?: 'contain' | 'cover' | 'fill' | 'scale-down' | 'none' | null;
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Element
     */
    element?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Element
     */
    element?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type CarouselItemProps = {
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
    caption?: string;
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
    /**
     * Eventkey
     */
    eventKey: string;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type CarouselProps = {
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
     * Controls
     */
    controls?: boolean;
    /**
     * Defaultactivekey
     */
    defaultActiveKey?: string;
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
    /**
     * Fade
     */
    fade?: boolean;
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
    /**
     * Ordered
     */
    ordered?: boolean;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type DropdownItemProps = {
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Href
     */
    href?: string | null;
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

export type DropdownProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    text?: string;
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

export type EmbedProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    src?: string;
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

export type GroupProps = {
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
    /**
     * Element
     */
    element?: 'div' | 'section' | 'article' | 'aside';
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Numbered
     */
    numbered?: boolean;
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type ModalProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type OffcanvasProps = {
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
    /**
     * Backdrop
     */
    backdrop?: boolean;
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
     * Closebutton
     */
    closeButton?: boolean;
    /**
     * Defaultopen
     */
    defaultOpen?: boolean;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Placement
     */
    placement?: 'start' | 'end' | 'top' | 'bottom';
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

export type PopoverProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Placement
     */
    placement?: 'top' | 'bottom' | 'start' | 'end';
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
    text?: string;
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

export type PracticeCheckProps = {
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
     * Defaultchecked
     */
    defaultChecked?: boolean;
    /**
     * Disabled
     */
    disabled?: boolean;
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Id
     */
    id: string;
    /**
     * Label
     */
    label?: string;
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
    /**
     * Name
     */
    name?: string;
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
};

export type PracticeInputProps = {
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
     * Defaultvalue
     */
    defaultValue?: string;
    /**
     * Disabled
     */
    disabled?: boolean;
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Id
     */
    id: string;
    /**
     * Label
     */
    label?: string;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Placeholder
     */
    placeholder?: string;
    /**
     * Required
     */
    required?: boolean;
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
};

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

export type PracticeRangeProps = {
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
     * Defaultvalue
     */
    defaultValue?: number;
    /**
     * Disabled
     */
    disabled?: boolean;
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Id
     */
    id: string;
    /**
     * Label
     */
    label?: string;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
     * Step
     */
    step?: number;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type PracticeSelectProps = {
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
     * Defaultvalue
     */
    defaultValue?: string;
    /**
     * Disabled
     */
    disabled?: boolean;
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Id
     */
    id: string;
    /**
     * Label
     */
    label?: string;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
    /**
     * Options
     */
    options?: Array<PracticeOption>;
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
    /**
     * Required
     */
    required?: boolean;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type ProgressProps = {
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
    /**
     * Id
     */
    id: string;
    /**
     * Label
     */
    label?: string;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Value
     */
    value?: number;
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

export type RatioProps = {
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
    /**
     * Aspectratio
     */
    aspectRatio?: '1x1' | '4x3' | '16x9' | '21x9';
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type RevealProps = {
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
     * Defaultopen
     */
    defaultOpen?: boolean;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type RichTextProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Element
     */
    element: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span' | 'lead';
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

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

export type SlideCalloutProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type SlideColumnProps = {
    /**
     * Alignself
     */
    alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
    /**
     * Arialabel
     */
    ariaLabel?: string | null;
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
    /**
     * Heightvalue
     */
    heightValue?: 'auto' | '25' | '50' | '75' | '100' | null;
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

export type SlideHeadingProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
     * Alignself
     */
    alignSelf?: 'auto' | 'start' | 'end' | 'center' | 'baseline' | 'stretch' | null;
    /**
     * Alignment
     */
    alignment: 'start' | 'center' | 'end';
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
    /**
     * Objectfit
     */
    objectFit?: 'contain' | 'cover' | 'fill' | 'scale-down' | 'none' | null;
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type SlideRowProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type SlideTextProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type StackProps = {
    /**
     * Align
     */
    align?: 'start' | 'center' | 'end' | 'stretch';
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type TabProps = {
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
    /**
     * Eventkey
     */
    eventKey: string;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type TableCellProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type TabsProps = {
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
     * Defaultactivekey
     */
    defaultActiveKey?: string;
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
    /**
     * Fill
     */
    fill?: boolean;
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
    justify?: boolean;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
};

export type ToastProps = {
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
    /**
     * Autohide
     */
    autohide?: boolean;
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
     * Defaultopen
     */
    defaultOpen?: boolean;
    /**
     * Delay
     */
    delay?: number;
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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

export type TooltipProps = {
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
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Placement
     */
    placement?: 'top' | 'bottom' | 'start' | 'end';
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
    text?: string;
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
    /**
     * Verticalalign
     */
    verticalAlign?: 'baseline' | 'top' | 'middle' | 'bottom' | null;
    /**
     * Widthvalue
     */
    widthValue?: 'auto' | '25' | '50' | '75' | '100' | null;
};

export type VideoProps = {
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
    /**
     * Autoplay
     */
    autoPlay?: boolean;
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
     * Loop
     */
    loop?: boolean;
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
    /**
     * Muted
     */
    muted?: boolean;
    /**
     * Objectposition
     */
    objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | null;
    /**
     * Opacity
     */
    opacity?: number | null;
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
    /**
     * Poster
     */
    poster?: string;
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
    src?: string;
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
