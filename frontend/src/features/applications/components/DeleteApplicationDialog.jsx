import { useState } from 'react'
import { deleteApplication } from '../services/applicationService'
import Dialog from '../../../shared/components/ui/Dialog'

export default function DeleteApplicationDialog({ application, onClose, onDeleted }) {
  const [deleting, setDeleting] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleDelete() {
    setDeleting(true)
    setFailed(false)
    try {
      await deleteApplication(application.id)
      onDeleted()
    } catch {
      setFailed(true)
      setDeleting(false)
    }
  }

  return (
    <Dialog title="Delete application?" size="dialog-small" onClose={onClose}>
      <div className="dialog-body">
        {failed && (
          <p className="banner-error" role="alert">
            We could not delete this application. Please try again.
          </p>
        )}
        <p>
          You are about to permanently delete{' '}
          <strong>
            {application.companyName} — {application.jobTitle}
          </strong>
          . This action cannot be undone.
        </p>
      </div>
      <footer className="dialog-foot">
        <button type="button" className="btn btn-secondary" data-autofocus onClick={onClose}>
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-danger"
          disabled={deleting}
          onClick={handleDelete}
        >
          Delete application
        </button>
      </footer>
    </Dialog>
  )
}
