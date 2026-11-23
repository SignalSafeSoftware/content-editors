import { slideAppearance, spacingStyles } from './slideAppearance';
import { ImageAssetPicker } from './ImageAssetPicker';
import { useState } from 'react';
import type { SlideImageProps } from './contracts/types.gen';

export const IMAGE_DEFAULT_PROPS = {
    src: '',
    alt: '',
    caption: '',
    size: 'full',
    alignment: 'center',
} as const satisfies Omit<SlideImageProps, 'id' | 'parentId'>;
const IMAGE_WIDTHS = { small: '25%', medium: '50%', large: '75%', full: '100%' } as const;
const IMAGE_ALIGNMENT = { start: 'me-auto', center: 'mx-auto', end: 'ms-auto' } as const;

/** Sources remain editable text in draft JSON; only supported URLs reach an img. */
export function imageSource(value: string): string | null {
    if (!value || /[\\\s]/.test(value)) return null;
    if (!/^https?:\/\//i.test(value) && !/^\/[^/]/.test(value)) return null;
    try {
        const url = new URL(value, 'https://lesson.invalid');
        return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password
            ? value
            : null;
    } catch {
        return null;
    }
}

function imageFitClass(objectFit: SlideImageProps['objectFit']): string {
    return objectFit ? `object-fit-${objectFit}` : '';
}
function imagePlaceholder(src: string, source: string | null): string {
    if (!src) return 'Choose an image';
    if (source) return 'Image could not be loaded';
    return 'Enter an HTTP(S) URL or site-relative path';
}

/** Canvas and learner playback deliberately share this exact presentation. */
export function LessonImage({
    src,
    alt,
    caption,
    size,
    alignment,
    objectFit,
    aspectRatio,
    thumbnail,
    objectPosition,
    ...appearance
}: Readonly<Omit<SlideImageProps, 'id' | 'parentId'>>) {
    const [failedSource, setFailedSource] = useState<string | null>(null);
    const source = imageSource(src);
    return (
        <figure
            aria-label={appearance.ariaLabel ?? undefined}
            className={`lesson-image figure d-block ${IMAGE_ALIGNMENT[alignment]} ${slideAppearance(appearance)}`}
            style={{ width: IMAGE_WIDTHS[size], ...spacingStyles(appearance) }}
        >
            {source && failedSource !== src ? (
                <img
                    key={src}
                    className={`figure-img img-fluid w-100 ${thumbnail ? 'img-thumbnail' : ''} ${imageFitClass(objectFit)}`}
                    style={{ objectPosition: objectPosition ?? undefined, ...(aspectRatio ? { aspectRatio: aspectRatio.replace('x', ' / '), objectFit: objectFit ?? 'cover' } : {}) }}
                    src={source}
                    alt={alt}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    onError={() => setFailedSource(src)}
                />
            ) : (
                <div
                    className="lesson-image-placeholder bg-body-tertiary border rounded text-body-secondary p-3 text-center"
                    role="img"
                    aria-label={alt || 'Image placeholder'}
                >
                    <i className="bi bi-image d-block fs-2 mb-2" aria-hidden="true" />
                    <span>
                        {imagePlaceholder(src, source)}
                    </span>
                </div>
            )}
            {caption && <figcaption className="figure-caption">{caption}</figcaption>}
        </figure>
    );
}
export function ImageFields({
    props,
    onChange,
}: Readonly<{
    props: SlideImageProps;
    onChange: (name: string, value: string) => void;
}>) {
    const invalidSource = Boolean(props.src) && !imageSource(props.src);
    return (
        <>
            <ImageAssetPicker
                hasImage={Boolean(props.src)}
                onSelect={(url) => onChange('src', url)}
            />
            <label>
                Image URL{' '}
                <input
                    className={`form-control${invalidSource ? ' is-invalid' : ''}`}
                    type="text"
                    inputMode="url"
                    value={props.src}
                    maxLength={2048}
                    placeholder="https://example.com/image.jpg"
                    aria-invalid={invalidSource}
                    onChange={(event) => onChange('src', event.target.value)}
                />
                {invalidSource && (
                    <span className="invalid-feedback" role="alert">
                        Use an HTTP(S) URL or a site-relative path such as /images/photo.jpg.
                    </span>
                )}
            </label>
            <label>
                Alt text{' '}
                <input
                    className="form-control"
                    value={props.alt}
                    maxLength={1000}
                    onChange={(event) => onChange('alt', event.target.value)}
                />
                <small className="text-muted">
                    Describe the image; leave blank for a decorative image.
                </small>
            </label>
            <label>
                Caption{' '}
                <textarea
                    className="form-control"
                    rows={2}
                    value={props.caption}
                    maxLength={2000}
                    onChange={(event) => onChange('caption', event.target.value)}
                />
            </label>
            <label>
                Image size{' '}
                <select
                    className="form-select"
                    value={props.size}
                    onChange={(event) => onChange('size', event.target.value)}
                >
                    <option value="small">Small (25%)</option>
                    <option value="medium">Medium (50%)</option>
                    <option value="large">Large (75%)</option>
                    <option value="full">Full width</option>
                </select>
            </label>
            <label>
                Image alignment{' '}
                <select
                    className="form-select"
                    value={props.alignment}
                    onChange={(event) => onChange('alignment', event.target.value)}
                >
                    <option value="start">Start</option>
                    <option value="center">Center</option>
                    <option value="end">End</option>
                </select>
            </label>
        </>
    );
}
