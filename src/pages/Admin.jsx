import { useState } from 'react'

// Admin user management: search, filter, block / unblock.
// Static website: the table shows sample rows kept on this page.
// TODO (next update): load users from the admin API (search + paging) and call block / unblock.
const SAMPLE_USERS = [
  { id: 1, firstName: 'Shop', lastName: 'Admin', email: 'admin@shopeasy.local', phone: '', status: 'ACTIVE', emailVerified: true, admin: true },
  { id: 2, firstName: 'Ravi', lastName: 'Kumar', email: 'ravi.kumar@example.com', phone: '9876543210', status: 'ACTIVE', emailVerified: true },
  { id: 3, firstName: 'Priya', lastName: 'Sharma', email: 'priya.sharma@example.com', phone: '9123456780', status: 'ACTIVE', emailVerified: false },
  { id: 4, firstName: 'Arjun', lastName: 'Reddy', email: 'arjun.reddy@example.com', phone: '8012345678', status: 'BLOCKED', emailVerified: true },
  { id: 5, firstName: 'Deleted', lastName: 'User', email: 'deleted-5@deleted.shopeasy.invalid', phone: '', status: 'DELETED', emailVerified: false },
]
const STATUSES = ['', 'ACTIVE', 'BLOCKED', 'DELETED']

export default function Admin() {
  const [users, setUsers] = useState(SAMPLE_USERS)
  const [q, setQ] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [note, setNote] = useState('')

  const text = search.trim().toLowerCase()
  const shown = users.filter((u) =>
    (!status || u.status === status) &&
    (!text || `${u.firstName} ${u.lastName} ${u.email} ${u.phone}`.toLowerCase().includes(text)))

  const act = (u, action) => {
    const verb = action === 'block' ? 'Block' : 'Unblock'
    if (!window.confirm(`${verb} ${u.email}?`)) return
    setUsers((old) => old.map((x) => (x.id === u.id ? { ...x, status: action === 'block' ? 'BLOCKED' : 'ACTIVE' } : x)))
    setNote(`${u.email} ${action === 'block' ? 'blocked' : 'unblocked'}`)
  }

  return (
    <section className="card">
      <h1>User management</h1>
      <form className="row wrap" onSubmit={(e) => { e.preventDefault(); setSearch(q) }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search email, name or mobile" style={{ flex: 1, minWidth: 220 }} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
          {STATUSES.map((s) => <option key={s} value={s}>{s ? s.charAt(0) + s.slice(1).toLowerCase() : 'All statuses'}</option>)}
        </select>
        <button>Search</button>
      </form>
      {note && <p className="muted">{note}</p>}
      <p className="muted">{shown.length} user(s)</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Mobile</th><th>Status</th><th>Verified</th><th /></tr></thead>
          <tbody>
            {shown.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.firstName} {u.lastName} {u.admin && <span className="pill info">Admin</span>}</td>
                <td>{u.email}</td>
                <td>{u.phone || '-'}</td>
                <td><span className={`pill ${u.status === 'ACTIVE' ? 'ok' : 'bad'}`}>{u.status}</span></td>
                <td>{u.emailVerified ? 'Yes' : 'No'}</td>
                <td>
                  {u.status === 'ACTIVE' && !u.admin && <button className="secondary" onClick={() => act(u, 'block')}>Block</button>}
                  {u.status === 'BLOCKED' && <button className="secondary" onClick={() => act(u, 'unblock')}>Unblock</button>}
                </td>
              </tr>
            ))}
            {shown.length === 0 && <tr><td colSpan="7" className="muted">No users found</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}
