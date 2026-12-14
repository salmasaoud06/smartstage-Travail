export default function ConfirmModal({ stage, onConfirm, onCancel, deleting, error }) {
  return (
    <div onKeyDown={(e) => e.key === 'Escape' && onCancel()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-teal-950/60 p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="titre-suppression"
        className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-2xl font-bold text-red-700">!</div>
        <h2 id="titre-suppression" className="mt-4 font-serif text-xl font-bold">Supprimer cette offre ?</h2>
        <p className="mt-2 text-sm text-stone-600">
          « {stage.titre} » chez {stage.entreprise} sera supprimée définitivement.
        </p>
        {error && <p className="mt-3 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-800">{error}</p>}
        <div className="mt-6 flex gap-3">
          <button autoFocus onClick={onCancel} disabled={deleting}
            className="flex-1 rounded-full border border-stone-300 py-2 hover:bg-stone-100">
            Annuler
          </button>
          <button onClick={onConfirm} disabled={deleting}
            className="flex-1 rounded-full bg-red-700 py-2 font-medium text-white hover:bg-red-800 disabled:opacity-50">
            {deleting ? 'Suppression...' : 'Supprimer'}
          </button>
        </div>
      </div>
    </div>
  )
}
