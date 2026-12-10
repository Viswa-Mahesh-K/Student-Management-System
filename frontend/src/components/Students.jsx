import { useCallback, useEffect, useState } from 'react'
import { Pencil, Plus, Trash2, UserRound, X } from 'lucide-react'
import { createStudent, deleteStudent, getStudents, updateStudent } from '../services/StudentApi'

const emptyForm = { name: '', email: '', department: '', age: '' }

function Students({ user }) {
  const [students, setStudents] = useState([])
  const [isLoading, setIsLoading] = useState(user.role === 'admin')
  const [isSaving, setIsSaving] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (user.role !== 'admin') return undefined

    let isMounted = true
    getStudents()
      .then((data) => {
        if (isMounted) setStudents(data)
      })
      .catch((requestError) => {
        if (isMounted) {
          setError(requestError.response?.data?.message || 'Unable to load students. Please try again.')
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false)
      })

    return () => {
      isMounted = false
    }
  }, [user.role])

  const loadStudents = useCallback(async () => {
    try {
      const data = await getStudents()
      setStudents(data)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to load students. Please try again.')
    }
  }, [])

  const startCreate = () => {
    setEditingId(null)
    setForm(emptyForm)
    setMessage('')
    setError('')
    setIsFormOpen(true)
  }

  const startEdit = (student) => {
    setEditingId(student._id)
    setForm({
      name: student.name,
      email: student.email,
      department: student.department,
      age: String(student.age),
    })
    setMessage('')
    setError('')
    setIsFormOpen(true)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSaving(true)
    setError('')
    setMessage('')

    try {
      if (editingId) {
        await updateStudent(editingId, form)
        setMessage('Student details updated.')
      } else {
        await createStudent(form)
        setMessage('Student added successfully.')
      }
      setForm(emptyForm)
      setEditingId(null)
      setIsFormOpen(false)
      await loadStudents()
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save student details. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (student) => {
    if (!window.confirm(`Delete ${student.name} from the student directory?`)) return

    setError('')
    setMessage('')
    try {
      await deleteStudent(student._id)
      setStudents((currentStudents) => currentStudents.filter((item) => item._id !== student._id))
      setMessage('Student removed from the directory.')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to delete this student. Please try again.')
    }
  }

  if (user.role !== 'admin') {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <p className="mb-1 text-sm font-medium text-teal-700">Student workspace</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">My profile</h1>
          <p className="mt-2 text-sm text-slate-500">Your registered student information.</p>
        </div>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <UserRound className="h-6 w-6" />
          </div>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              ['Full name', user.name],
              ['Email address', user.email],
              ['Department', user.department],
              ['Age', user.age],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-1 text-sm font-medium text-teal-700">Workspace</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Students</h1>
          <p className="mt-2 text-sm text-slate-500">Manage student records in your directory.</p>
        </div>
        <button
          type="button"
          onClick={isFormOpen ? () => setIsFormOpen(false) : startCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
        >
          {isFormOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {isFormOpen ? 'Close form' : 'Add student'}
        </button>
      </div>

      {(message || error) && (
        <p role="status" className={`rounded-xl px-4 py-3 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-teal-50 text-teal-800'}`}>
          {error || message}
        </p>
      )}

      {isFormOpen && (
        <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6">
          <h2 className="text-lg font-semibold text-slate-900 sm:col-span-2">
            {editingId ? 'Edit student' : 'Add a student'}
          </h2>
          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            Full name
            <input
              name="name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
              className="h-11 w-full rounded-xl border border-slate-200 px-3 font-normal outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-100"
            />
          </label>
          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            Email address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
              className="h-11 w-full rounded-xl border border-slate-200 px-3 font-normal outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-100"
            />
          </label>
          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            Department
            <input
              name="department"
              value={form.department}
              onChange={(event) => setForm({ ...form, department: event.target.value })}
              required
              className="h-11 w-full rounded-xl border border-slate-200 px-3 font-normal outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-100"
            />
          </label>
          <label className="space-y-1.5 text-sm font-medium text-slate-700">
            Age
            <input
              type="number"
              name="age"
              min="18"
              max="50"
              value={form.age}
              onChange={(event) => setForm({ ...form, age: event.target.value })}
              required
              className="h-11 w-full rounded-xl border border-slate-200 px-3 font-normal outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-100"
            />
          </label>
          <button
            type="submit"
            disabled={isSaving}
            className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
          >
            {isSaving ? 'Saving...' : editingId ? 'Save changes' : 'Add student'}
          </button>
        </form>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {isLoading ? (
          <p className="p-6 text-sm text-slate-500">Loading student directory...</p>
        ) : error && students.length === 0 ? null : students.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No students in the directory yet. Add the first student to get started.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Student</th>
                  <th className="px-5 py-3 font-semibold">Department</th>
                  <th className="px-5 py-3 font-semibold">Age</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((student) => (
                  <tr key={student._id}>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{student.name}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{student.email}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{student.department}</td>
                    <td className="px-5 py-4 text-slate-600">{student.age}</td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(student)}
                          aria-label={`Edit ${student.name}`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-teal-50 hover:text-teal-700"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(student)}
                          aria-label={`Delete ${student.name}`}
                          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default Students
