import { Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { listApplications, updateApplication } from '../api/applications'
import ApplicationBoard from '../components/applications/ApplicationBoard'
import ApplicationFormDialog from '../components/applications/ApplicationFormDialog'
import ApplicationTable from '../components/applications/ApplicationTable'
import DeleteApplicationDialog from '../components/applications/DeleteApplicationDialog'

// `board` shows the Kanban board instead of the table.
export default function ApplicationsPage({ board = false }) {
  const View = board ? ApplicationBoard : ApplicationTable
  const { showToast } = useOutletContext()
  const [applications, setApplications] = useState(null)
  const [loadFailed, setLoadFailed] = useState(false)
  const [form, setForm] = useState(null) // null | { application? }
  const [deleting, setDeleting] = useState(null)

  // Reload after each change so the order always comes from the API.
  function load() {
    return listApplications().then(
      (records) => {
        setApplications(records)
        setLoadFailed(false)
      },
      () => setLoadFailed(true),
    )
  }

  useEffect(() => {
    load()
  }, [])

  function finish(message) {
    setForm(null)
    setDeleting(null)
    showToast(message)
    load()
  }

  async function changeStatus(application, status) {
    // Move it on screen straight away; a failed save reloads the real data.
    setApplications((current) =>
      current.map((record) => (record.id === application.id ? { ...record, status } : record)),
    )
    try {
      await updateApplication(application.id, { status })
      finish('Application status updated.')
    } catch {
      showToast('We could not update the status. Please try again.')
      load()
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">Your career workspace</p>
          <h1>{board ? 'Kanban board' : 'Application tracker'}</h1>
          <p className="subtitle">
            {board
              ? 'Drag a card to another column to change its status.'
              : "One clear view of every opportunity you're pursuing."}
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setForm({})}>
          <Plus size={18} aria-hidden="true" />
          Add application
        </button>
      </div>

      {loadFailed ? (
        <div className="card state" role="alert">
          <h2>We could not load your applications</h2>
          <button type="button" className="btn btn-secondary" onClick={load}>
            Try again
          </button>
        </div>
      ) : applications === null ? (
        <p className="card state">Loading…</p>
      ) : applications.length === 0 ? (
        <div className="card state">
          <h2>No applications yet</h2>
          <p>Start by adding the first opportunity you&apos;re pursuing.</p>
          <button type="button" className="btn btn-primary" onClick={() => setForm({})}>
            Add your first application
          </button>
        </div>
      ) : (
        <View
          applications={applications}
          onStatusChange={changeStatus}
          onEdit={(application) => setForm({ application })}
          onDelete={setDeleting}
        />
      )}

      {form && (
        <ApplicationFormDialog
          application={form.application}
          onClose={() => setForm(null)}
          onSaved={() => finish(form.application ? 'Application updated.' : 'Application created.')}
        />
      )}
      {deleting && (
        <DeleteApplicationDialog
          application={deleting}
          onClose={() => setDeleting(null)}
          onDeleted={() => finish('Application deleted.')}
        />
      )}
    </>
  )
}
