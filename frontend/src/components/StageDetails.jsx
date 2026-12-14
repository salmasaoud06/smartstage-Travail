export default function StageDetails({ stage, onClose }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-2xl font-bold text-slate-900">{stage.titre}</h2>
                <p className="mt-1 font-medium text-blue-700">{stage.entreprise}</p>
                <ul className="mt-4 space-y-1 text-sm text-slate-700">
                    <li><b>Ville :</b> {stage.ville}</li>
                    <li><b>Domaine :</b> {stage.domaine}</li>
                    <li><b>Durée :</b> {stage.duree}</li>
                </ul>
                <p className="mt-4 text-slate-700">{stage.description}</p>
                <button
                    onClick={onClose}
                    className="mt-6 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-900"
                >
                    Fermer
                </button>
            </div>
        </div>
    )
}