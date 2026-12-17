import { useState } from 'react';
import { Ban, Search, ShieldCheck, Undo2 } from 'lucide-react';
import { setUserStatus, useStore } from '../../data/store';
import { Badge, EmptyState, PageHeader } from '../../components/ui';

export function UserManagement() {
  const { users } = useStore();
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'All' | 'Patient' | 'Doctor' | 'Admin'>('All');

  const filtered = users.filter(
    (u) =>
      (roleFilter === 'All' || u.role === roleFilter) &&
      (u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <>
      <PageHeader
        title="User Management"
        subtitle="Suspend or restore demo accounts. Changes live in memory only."
        action={
          <div className="flex gap-2">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search users..."
                className="input pl-9 sm:w-56"
                aria-label="Search users"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as typeof roleFilter)}
              className="input sm:w-36"
              aria-label="Filter by role"
            >
              {['All', 'Patient', 'Doctor', 'Admin'].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
        }
      />

      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState icon={<Search className="h-5 w-5" />} title="No users found" hint="Adjust your search or filter." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-slate-400 border-b border-slate-100 bg-slate-50/60">
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Role</th>
                  <th className="px-5 py-3 font-semibold hidden sm:table-cell">Joined</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-800">{u.name}</p>
                      <p className="text-xs text-slate-500">{u.email}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge tone={u.role === 'Doctor' ? 'info' : u.role === 'Admin' ? 'accent' : 'neutral'}>
                        {u.role}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 hidden sm:table-cell">{u.joined}</td>
                    <td className="px-5 py-3.5">
                      <Badge tone={u.status === 'Active' ? 'success' : 'error'}>{u.status}</Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {u.status === 'Active' ? (
                        <button
                          onClick={() => setUserStatus(u.id, 'Suspended')}
                          className="btn-danger text-xs px-3 py-1.5"
                        >
                          <Ban className="h-3.5 w-3.5" /> Suspend
                        </button>
                      ) : (
                        <button
                          onClick={() => setUserStatus(u.id, 'Active')}
                          className="btn-secondary text-xs px-3 py-1.5"
                        >
                          <Undo2 className="h-3.5 w-3.5" /> Restore
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
        <ShieldCheck className="h-3.5 w-3.5" />
        Fictional accounts in a demo prototype — no real personal data exists.
      </p>
    </>
  );
}
