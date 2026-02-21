
// 'use client';
// import React from 'react'
// import Etudiants from '@/data/Etudiants.json';

// export default function ListeEtudiants() {
//   return (
//     <div className="container mx-auto p-20">
//       <h1 className="text-3xl font-bold text-center mb-8">Liste des Étudiants</h1>
      
//       <div className="overflow-x-auto">
//         <table className="table table-zebra">
//           <thead>
//             <tr>
//               <th>
//                 <label>
//                   <input type="checkbox" className="checkbox" />
//                 </label>
//               </th>
//               <th>Nom et Prénom</th>
//               <th>Filière</th>
//               <th>Spécialité</th>
//               <th>Couleur préférée</th>
//               <th></th>
//             </tr>
//           </thead>
          
//           <tbody>
//             {Etudiants.map((etudiant) => (
//               <tr key={etudiant.id}>
//                 <th>
//                   <label>
//                     <input type="checkbox" className="checkbox" />
//                   </label>
//                 </th>
//                 <td>
//                   <div className="flex items-center gap-3">
//                     <div className="avatar">
//                       <div className="mask mask-squircle h-12 w-12">
//                         <img
//                           src={etudiant.photo}
//                           alt={`Avatar de ${etudiant.nom}`}
//                         />
//                       </div>
//                     </div>
//                     <div>
//                       <div className="font-bold">{etudiant.nom}</div>
//                       <div className="text-sm opacity-50">{etudiant.pays}</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td>
//                   {etudiant.filiere}
//                   <br />
//                   <span className="badge badge-ghost badge-sm">{etudiant.specialite}</span>
//                 </td>
//                 <td>{etudiant.specialite}</td>
//                 <td>{etudiant.couleur}</td>
//                 <th>
//                   <button className="btn btn-ghost btn-xs">détails</button>
//                 </th>
//               </tr>
//             ))}
//           </tbody>
          
//           <tfoot>
//             <tr>
//               <th></th>
//               <th>Nom et Prénom</th>
//               <th>Filière</th>
//               <th>Spécialité</th>
//               <th>Couleur préférée</th>
//               <th></th>
//             </tr>
//           </tfoot>
//         </table>
//       </div>
      
//       <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
//         <div>Total: {Etudiants.length} étudiants</div>
//         <div className="badge badge-outline">Liste mise à jour 2025</div>
//       </div>
//     </div>
//   )
// }

'use client';
import React, { useState } from 'react'
import Etudiants from '@/data/Etudiants.json';

// Définir le type pour un étudiant
interface Etudiant {
  id: number;
  nom: string;
  pays: string;
  filiere: string;
  specialite: string;
  couleur: string;
  photo: string;
}

export default function ListeEtudiants() {
  const [etudiants, setEtudiants] = useState<Etudiant[]>(Etudiants)
  const [selectedEtudiant, setSelectedEtudiant] = useState<Etudiant | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'add'>('view') // Typage plus précis

  // Fonctions CRUD
  const handleView = (etudiant: Etudiant) => {
    setSelectedEtudiant(etudiant)
    setModalMode('view')
    setShowModal(true)
  }

  const handleEdit = (etudiant: Etudiant) => {
    setSelectedEtudiant(etudiant)
    setModalMode('edit')
    setShowModal(true)
  }

  const handleDelete = (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) {
      setEtudiants(etudiants.filter(etudiant => etudiant.id !== id))
    }
  }

  const handleAdd = () => {
    setSelectedEtudiant({
      id: etudiants.length + 1,
      nom: '',
      pays: '',
      filiere: '',
      specialite: '',
      couleur: '',
      photo: 'https://img.daisyui.com/images/profile/demo/2@94.webp'
    })
    setModalMode('add')
    setShowModal(true)
  }

  const handleSave = (etudiant: Etudiant) => {
    if (modalMode === 'add') {
      setEtudiants([...etudiants, { ...etudiant, id: etudiants.length + 1 }])
    } else if (modalMode === 'edit') {
      setEtudiants(etudiants.map(e => e.id === etudiant.id ? etudiant : e))
    }
    setShowModal(false)
  }

  return (
    <div className="container mx-auto p-20">
      {/* En-tête avec bouton Ajouter */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Liste des Étudiants</h1>
        <button 
          onClick={handleAdd}
          className="btn btn-primary gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Ajouter un étudiant
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>
                <label>
                  <input type="checkbox" className="checkbox" />
                </label>
              </th>
              <th>Nom et Prénom</th>
              <th>Filière</th>
              <th>Spécialité</th>
              <th>Couleur préférée</th>
              <th>Actions</th>
            </tr>
          </thead>
          
          <tbody>
            {etudiants.map((etudiant) => (
              <tr key={etudiant.id}>
                <th>
                  <label>
                    <input type="checkbox" className="checkbox" />
                  </label>
                </th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img src={etudiant.photo} alt={etudiant.nom} />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{etudiant.nom}</div>
                      <div className="text-sm opacity-50">{etudiant.pays}</div>
                    </div>
                  </div>
                </td>
                <td>{etudiant.filiere}</td>
                <td>{etudiant.specialite}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-4 h-4 rounded-full" 
                      style={{ backgroundColor: etudiant.couleur.toLowerCase() }}
                    ></div>
                    {etudiant.couleur}
                  </div>
                </td>
                <td>
                  <div className="flex gap-2">
                    {/* Bouton Voir */}
                    <button 
                      onClick={() => handleView(etudiant)}
                      className="btn btn-ghost btn-sm"
                      title="Voir détails"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>

                    {/* Bouton Modifier */}
                    <button 
                      onClick={() => handleEdit(etudiant)}
                      className="btn btn-ghost btn-sm text-blue-600"
                      title="Modifier"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                      </svg>
                    </button>

                    {/* Bouton Supprimer */}
                    <button 
                      onClick={() => handleDelete(etudiant.id)}
                      className="btn btn-ghost btn-sm text-red-600"
                      title="Supprimer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          
          <tfoot>
            <tr>
              <th></th>
              <th>Nom et Prénom</th>
              <th>Filière</th>
              <th>Spécialité</th>
              <th>Couleur préférée</th>
              <th>Actions</th>
            </tr>
          </tfoot>
        </table>
      </div>
      
      <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
        <div>Total: {etudiants.length} étudiants</div>
        <div className="badge badge-outline">Liste mise à jour 2025</div>
      </div>

      {/* Modal pour voir/modifier/ajouter */}
      {showModal && selectedEtudiant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* En-tête du modal */}
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                  {modalMode === 'view' && 'Détails de l\'étudiant'}
                  {modalMode === 'edit' && 'Modifier l\'étudiant'}
                  {modalMode === 'add' && 'Ajouter un étudiant'}
                </h2>
                <button 
                  onClick={() => setShowModal(false)}
                  className="btn btn-sm btn-circle btn-ghost"
                >
                  ✕
                </button>
              </div>

              {/* Formulaire */}
              <form onSubmit={(e) => {
                e.preventDefault()
                handleSave(selectedEtudiant)
              }}>
                <div className="space-y-4">
                  {/* Photo */}
                  <div className="flex justify-center">
                    <div className="avatar">
                      <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                        <img src={selectedEtudiant.photo} alt={selectedEtudiant.nom} />
                      </div>
                    </div>
                  </div>

                  {/* Champs du formulaire */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Nom complet</span>
                      </label>
                      <input
                        type="text"
                        value={selectedEtudiant.nom}
                        onChange={(e) => setSelectedEtudiant({...selectedEtudiant, nom: e.target.value})}
                        className="input input-bordered w-full"
                        disabled={modalMode === 'view'}
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Pays</span>
                      </label>
                      <input
                        type="text"
                        value={selectedEtudiant.pays}
                        onChange={(e) => setSelectedEtudiant({...selectedEtudiant, pays: e.target.value})}
                        className="input input-bordered w-full"
                        disabled={modalMode === 'view'}
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Filière</span>
                      </label>
                      <input
                        type="text"
                        value={selectedEtudiant.filiere}
                        onChange={(e) => setSelectedEtudiant({...selectedEtudiant, filiere: e.target.value})}
                        className="input input-bordered w-full"
                        disabled={modalMode === 'view'}
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Spécialité</span>
                      </label>
                      <input
                        type="text"
                        value={selectedEtudiant.specialite}
                        onChange={(e) => setSelectedEtudiant({...selectedEtudiant, specialite: e.target.value})}
                        className="input input-bordered w-full"
                        disabled={modalMode === 'view'}
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">Couleur préférée</span>
                      </label>
                      <input
                        type="text"
                        value={selectedEtudiant.couleur}
                        onChange={(e) => setSelectedEtudiant({...selectedEtudiant, couleur: e.target.value})}
                        className="input input-bordered w-full"
                        disabled={modalMode === 'view'}
                        required
                      />
                    </div>

                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">URL Photo</span>
                      </label>
                      <input
                        type="text"
                        value={selectedEtudiant.photo}
                        onChange={(e) => setSelectedEtudiant({...selectedEtudiant, photo: e.target.value})}
                        className="input input-bordered w-full"
                        disabled={modalMode === 'view'}
                        required
                      />
                    </div>
                  </div>

                  {/* Boutons d'action du modal */}
                  {modalMode !== 'view' && (
                    <div className="flex gap-4 mt-6">
                      <button type="submit" className="btn btn-primary flex-1">
                        {modalMode === 'add' ? 'Ajouter' : 'Enregistrer'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setShowModal(false)}
                        className="btn btn-outline flex-1"
                      >
                        Annuler
                      </button>
                    </div>
                  )}

                  {modalMode === 'view' && (
                    <div className="flex justify-end mt-6">
                      <button 
                        type="button" 
                        onClick={() => setShowModal(false)}
                        className="btn btn-primary"
                      >
                        Fermer
                      </button>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}