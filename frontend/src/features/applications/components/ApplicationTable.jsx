import { formatDate } from '../../../shared/utils/formatDate'
import { platformLabels } from '../utils/platform'
import ApplicationActions from './ApplicationActions'
import StatusSelect from './StatusSelect'

function PlatformCell({ application }) {
  const { label, detail } = platformLabels(application)
  return (
    <>
      {label}
      {detail && <span className="sub">{detail}</span>}
    </>
  )
}

export default function ApplicationTable({ applications, onStatusChange, onEdit, onDelete }) {
  return (
    <div className="card table-wrap">
      <table>
        <thead>
          <tr>
            <th>Company / Position</th>
            <th>Platform</th>
            <th>Applied date</th>
            <th>Status</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <tr key={application.id}>
              <td>
                <strong>{application.companyName}</strong>
                <span className="sub">{application.jobTitle}</span>
              </td>
              <td>
                <PlatformCell application={application} />
              </td>
              <td className="nowrap">{formatDate(application.appliedDate)}</td>
              <td>
                <StatusSelect
                  application={application}
                  onChange={(status) => onStatusChange(application, status)}
                />
              </td>
              <td>{application.location || '—'}</td>
              <td>
                <ApplicationActions
                  application={application}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
