import { useState } from 'react'
const CHAMPS = [
    { name: 'titre', label: 'Titre', max: 150 },
    { name: 'entreprise', label: 'Entreprise', max: 100 },
    { name: 'ville', label: 'Ville', max: 100 },
    { name: 'domaine', label: 'Domaine', max: 100 },
    { name: 'duree', label: 'Durée (ex : 3 mois)', max: 50 },
]
export default function StageForm({ stage, onSubmit, onCancel, saving, error }) {
    const [values, setValues] = useState({
        titre: stage?.titre ?? '',
        entreprise: stage?.entreprise ?? '',
        ville: stage?.ville ?? '',
        domaine: stage?.domaine ?? '',
        duree: stage?.duree ?? '',
        description: stage?.description ?? '',
    })
    const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value })
    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit(values) // seulement les 6 champs, jamais l'id
    }
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <form onSubmit={handleSubmit} className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                <h2 className="text-xl font-bold text-slate-900">
                    {stage ? 'Modifier l\'offre' : 'Ajouter une offre'}
                </h2>
                {error && <p className="mt-3 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-800">{error}</p>}
                <div className="mt-4 space-y-3">
                    {CHAMPS.map((c) => (
                        <label key={c.name} className="block text-sm font-medium text-slate-700">
                            {c.label}
                            <input
                                name={c.name}
                                value={values[c.name]}
                                onChange={handleChange}
                                maxLength={c.max}
                                required
                                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal" />
                        </label>
                    ))}
                    <label className="block text-sm font-medium text-slate-700">
                        Description
                        <textarea
                            name="description"
                            value={values.description}
                            onChange={handleChange}
                            rows={4}
                            required
                            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal"
                        />
                    </label>
                </div>
                <div className="mt-5 flex justify-end gap-2">
                    <button type="button" onClick={onCancel}
                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100">
                        Annuler
                    </button>
                    <button type="submit" disabled={saving}
                        className="rounded-full bg-teal-800 px-4 py-2 text-sm font-medium text-white hover:bg-teal-900 disabled:opacity-50">
                        {saving ? 'Enregistrement...' : 'Enregistrer'}
                    </button>
                </div>
            </form>
        </div>
    )
}