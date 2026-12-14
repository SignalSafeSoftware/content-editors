import { afterEach, expect, it, vi } from 'vitest';
const root = vi.hoisted(() => ({ render: vi.fn(), create: vi.fn() }));
vi.mock('react-dom/client', () => ({ createRoot: root.create }));
vi.mock('../showcase/src/App', () => ({ App: () => <p>Gallery application</p> }));
afterEach(() => { document.body.replaceChildren(); vi.resetModules(); vi.clearAllMocks(); });
it('mounts the portable application into its declared root', async () => {
    const container = document.createElement('div');
    container.id = 'root';
    document.body.append(container);
    root.create.mockReturnValue({ render: root.render });
    await import('../showcase/src/main');
    expect(root.create).toHaveBeenCalledWith(container);
    expect(root.render).toHaveBeenCalledOnce();
});
it('rejects an HTML document without the required mounting root', async () => {
    await expect(import('../showcase/src/main')).rejects.toThrow('Missing slide demo root');
    expect(root.create).not.toHaveBeenCalled();
});
