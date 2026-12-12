import { useState } from 'react'
import { STATUSES } from '../constants'
import { formatDate } from '../../../shared/utils/formatDate'
import { platformText } from '../utils/platform'
import ApplicationActions from './ApplicationActions'
import StatusSelect from './StatusSelect'

// One column per status. Drag a card to change its status; the dropdown on each card does
// the same for keyboard and touch users, where native drag and drop is not available.
export default function ApplicationBoard({ applications, onStatusChange, onEdit, onDelete }) {
  const [dropTarget, setDropTarget] = useState(null)

  function handleDrop(event, status) {
    event.preventDefault()
    setDropTarget(null)
    const id = event.dataTransfer.getData('text/plain')
    const application = applications.find((record) => String(record.id) === id)
    if (application && application.status !== status) onStatusChange(application, status)
  }

  return (
    <div className="board">
      {STATUSES.map(({ value, label }) => {
        const cards = applications.filter((application) => application.status === value)
        return (
          <section
            key={value}
            className="column"
            aria-label={label}
            data-over={dropTarget === value || undefined}
            onDragOver={(event) => {
              event.preventDefault()
              setDropTarget(value)
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setDropTarget(null)
            }}
            onDrop={(event) => handleDrop(event, value)}
          >
            <header className="column-head">
              <h2 className="pill" data-status={value}>
                {label}
              </h2>
              <span className="sub">{cards.length}</span>
            </header>
            {cards.map((application) => (
              <article
                key={application.id}
                className="board-card"
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.setData('text/plain', String(application.id))
                  event.dataTransfer.effectAllowed = 'move'
                }}
                onDragEnd={() => setDropTarget(null)}
              >
                <strong>{application.companyName}</strong>
                <p>{application.jobTitle}</p>
                <p className="sub">{platformText(application)}</p>
                <p className="sub">{formatDate(application.appliedDate)}</p>
                <StatusSelect
                  application={application}
                  onChange={(status) => onStatusChange(application, status)}
                />
                <ApplicationActions
                  application={application}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </article>
            ))}
            {cards.length === 0 && <p className="column-empty">No applications</p>}
          </section>
        )
      })}
    </div>
  )
}
