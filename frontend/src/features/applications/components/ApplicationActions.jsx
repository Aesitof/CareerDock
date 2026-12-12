import { Eye, Pencil, Trash2 } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export default function ApplicationActions({ application, onEdit, onDelete }) {
  const { pathname } = useLocation()
  return (
    <div className="actions">
      <Link
        className="icon-btn"
        to={`/applications/${application.id}`}
        state={{ from: pathname }}
        aria-label={`View ${application.companyName}`}
        title="View details"
      >
        <Eye size={18} aria-hidden="true" />
      </Link>
      <button
        type="button"
        className="icon-btn"
        aria-label={`Edit ${application.companyName}`}
        title="Edit"
        onClick={() => onEdit(application)}
      >
        <Pencil size={18} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="icon-btn icon-btn-danger"
        aria-label={`Delete ${application.companyName}`}
        title="Delete"
        onClick={() => onDelete(application)}
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </div>
  )
}
