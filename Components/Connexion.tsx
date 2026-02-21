// import React from "react";
// import L from "next/link";
// const Seconnecter = () => {
//     return (
//         <div>
//             <L href="/Connexion" className="btn bg-white text-black border-[#e5e5e5] inline-flex items-center gap-2 px-4 py-2 rounded border text-decoration-none">
//                 <svg aria-label="Email icon" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="black"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></g></svg>
//                 Se connecter
//             </L>
//         </div>
//     );
// }

// export default Seconnecter;

"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Titre from '@/Components/Titre';
import Inscription from '@/Components/inscription';

export default function Connexion() {
  // Déclaration des variables
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')

  // Fonction de soumission
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Création du JSON des données
    const loginData = {
      email,
      password,
      remember
    }

    console.log('Données saisies :', JSON.stringify(loginData, null, 2))
alert ( JSON.stringify( loginData ) ) 


    // Ici tu peux appeler ton API pour envoyer loginData
    // Exemple : fetch('/api/login', { method: 'POST', body: JSON.stringify(loginData) })
  }

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-blue-50/30 to-white px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-10">
        <div>
          <Titre Titre="Connexion" />
        </div>
        
        <p className="text-center text-gray-600 mb-8">
          Connectez-vous pour accéder à votre espace étudiant
        </p>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Email */}
          <div className="relative">
            {/* <EnvelopeIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" /> */}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            {/* <LockClosedIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" /> */}
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-gray-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
              />
              Se souvenir de moi
            </label>
            <Link href="/mot-de-passe-oublie" className="text-blue-600 hover:underline text-sm">
              Mot de passe oublié ?
            </Link>
          </div>

          {/* Submit */}
          <Link href='/Home'><button
            type="submit"
            className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            Se connecter
          </button></Link>

          {error && <p className="text-red-500 text-center mt-2">{error}</p>}

        </form>

        {/* Footer */}
        <div className="mt-6 text-center text-gray-600">
          Pas encore de compte ?{" "}
          
            <div>
                <Inscription/>
            </div>
         
        </div>

      </div>
    </section>
  );
}