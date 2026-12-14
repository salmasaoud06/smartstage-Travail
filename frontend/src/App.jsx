import { useEffect, useState } from 'react'
import Header from './components/Header'
import StageCard from './components/StageCard'
import StageDetails from './components/StageDetails'
import StageForm from './components/StageForm'
import ConfirmModal from './components/ConfirmModal'
import { getStages, getStageById, createStage, updateStage, deleteStage } from './services/stageService'

const champ = 'rounded-full border border-stone-300 bg-white px-4 py-2 focus:outline-2 focus:outline-teal-700'

export default function App() {
  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [recherche, setRecherche] = useState('')
  const [ville, setVille] = useState('')
  const [selected, setSelected] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null) // null = ajout
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [toDelete, setToDelete] = useState(null) // offre à supprimer
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  const refresh = async () => setStages(await getStages())

  useEffect(() => {
    getStages()
      .then(setStages)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const villes = [...new Set(stages.map((s) => s.ville))].sort()
  const filtres = stages.filter(
    (s) =>
      s.titre.toLowerCase().includes(recherche.trim().toLowerCase()) &&
      (ville === '' || s.ville === ville)
  )

  const handleDetails = async (id) => {
    setError('')
    try {
      setSelected(await getStageById(id))
    } catch (e) {
      setError(e.message)
    }
  }

  const openForm = (stage) => {
    setEditing(stage)
    setFormError('')
    setFormOpen(true)
  }

  const handleSave = async (data) => {
    setSaving(true)
    setFormError('')
    try {
      if (editing) await updateStage(editing.id, data)
      else await createStage(data)
      await refresh()
      setFormOpen(false)
    } catch (e) {
      setFormError(e.message)
    } finally {
      setSaving(false)
    }
  }

  const askDelete = (stage) => {
    setDeleteError('')
    setToDelete(stage)
  }

  const confirmDelete = async () => {
    setDeleting(true)
    setDeleteError('')
    try {
      await deleteStage(toDelete.id)
      await refresh()
      setToDelete(null)
    } catch (e) {
      setDeleteError(e.message)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input value={recherche} onChange={(e) => setRecherche(e.target.value)}
            placeholder="Rechercher par titre..." className={`${champ} sm:flex-1`} />
          <select value={ville} onChange={(e) => setVille(e.target.value)} className={champ}>
            <option value="">Toutes les villes</option>
            {villes.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
          <button onClick={() => { setRecherche(''); setVille('') }} className={champ}>
            Réinitialiser
          </button>
          <button onClick={() => openForm(null)}
            className="rounded-full bg-amber-400 px-5 py-2 font-semibold text-teal-950 hover:bg-amber-300">
            Ajouter une offre
          </button>
        </div>

        {error && <p className="mt-4 rounded-xl bg-red-100 px-4 py-3 text-red-800">{error}</p>}

        {loading ? (
          <p className="mt-8 text-center">Chargement des offres...</p>
        ) : (
          <>
            <p className="mt-4 text-sm text-stone-600">{filtres.length} résultat(s)</p>
            {filtres.length === 0 && !error && (
              <p className="mt-6 text-center">Aucune offre ne correspond à votre recherche.</p>
            )}
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtres.map((s) => (
                <StageCard key={s.id} stage={s} onDetails={handleDetails}
                  onEdit={openForm} onDelete={askDelete} />
              ))}
            </div>
          </>
        )}
      </main>

      {selected && <StageDetails stage={selected} onClose={() => setSelected(null)} />}
      {formOpen && (
        <StageForm key={editing?.id ?? 'new'} stage={editing} onSubmit={handleSave}
          onCancel={() => setFormOpen(false)} saving={saving} error={formError} />
      )}
      {toDelete && (
        <ConfirmModal stage={toDelete} onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)} deleting={deleting} error={deleteError} />
      )}
    </div>
  )
}