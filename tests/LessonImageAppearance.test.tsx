import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { IMAGE_DEFAULT_PROPS, LessonImage } from '../src/LessonImage';

it('applies the accessible figure label and image crop position to the rendered image', () => {
    render(<LessonImage {...IMAGE_DEFAULT_PROPS} src="/images/example.jpg" alt="Training illustration" ariaLabel="Example figure" objectPosition="top" aspectRatio="16x9" objectFit="cover" />);
    expect(screen.getByLabelText('Example figure').tagName).toBe('FIGURE');
    const image = screen.getByRole('img', { name: 'Training illustration' });
    expect(image.style.objectPosition).toBe('center top');
    expect(image.style.aspectRatio).toBe('16 / 9');
    expect(image.style.objectFit).toBe('cover');
});
