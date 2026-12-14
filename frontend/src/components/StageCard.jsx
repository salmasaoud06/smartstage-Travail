export default function StageCard({ stage, onDetails, onEdit, onDelete }) {
  const action = (fn, arg) => (e) => {
    e.stopPropagation()
    fn(arg)
  }
  return (
    <article onClick={() => onDetails(stage.id)}
      className="flex cursor-pointer flex-col rounded-2xl border-t-4 border-teal-700 bg-white p-5 hover:shadow-lg">
      <p className="text-sm font-medium text-teal-700">{stage.entreprise}</p>
      <h2 className="mt-1 font-serif text-xl font-bold">{stage.titre}</h2>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {[stage.ville, stage.domaine, stage.duree].map((v, i) => (
          <span key={i} className="rounded-full bg-stone-100 px-3 py-1">{v}</span>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-4 pt-5 text-sm">
        <button onClick={action(onDetails, stage.id)}
          className="rounded-full bg-teal-800 px-4 py-2 font-medium text-white hover:bg-teal-900">
          Voir les détails
        </button>
        <button onClick={action(onEdit, stage)} className="hover:underline">Modifier</button>
        <button onClick={action(onDelete, stage)} className="text-red-700 hover:underline">Supprimer</button>
      </div>
    </article>
  )
}
