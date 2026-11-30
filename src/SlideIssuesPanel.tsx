import { ListGroup } from 'react-bootstrap';
import { EditorIssuesPanel } from '@signalsafe/content-editor-react/EditorIssuesPanel';
export type SlideIssue = Readonly<{ id: string; title: string; message: string; severity: 'danger' | 'warning'; onSelect: () => void }>;
/** Generic issue navigation. The host maps schema paths and domain diagnostics. */
export function SlideIssuesPanel({ issues }: Readonly<{ issues: readonly SlideIssue[] }>) {
    return <EditorIssuesPanel count={issues.length}><ListGroup variant="flush" as="ul" className="list-unstyled" aria-live="polite">
        {issues.map(issue => <li key={issue.id}><ListGroup.Item as="button" action type="button" variant={issue.severity} onClick={issue.onSelect}>
            <strong className="d-block">{issue.title}</strong>{issue.message}
        </ListGroup.Item></li>)}
        {!issues.length && <ListGroup.Item as="li"><em className="text-muted">No issues</em></ListGroup.Item>}
    </ListGroup></EditorIssuesPanel>;
}
