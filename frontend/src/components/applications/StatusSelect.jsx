import { ChevronDown } from 'lucide-react'
import { STATUSES } from '../../constants'

export default function StatusSelect({ application, onChange }) {
  return (
    <span className="pill status-select" data-status={application.status}>
      <select
        aria-label={`Status of ${application.companyName} — ${application.jobTitle}`}
        value={application.status}
        onChange={(event) => onChange(event.target.value)}
      >
        {STATUSES.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <ChevronDown size={14} aria-hidden="true" />
    </span>
  )
}
