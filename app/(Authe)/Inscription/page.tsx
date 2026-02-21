"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/Components/Header';

const App = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    dateNaissance: '',
    pays: '',
    ville: '',
    password: '',
    confirmPassword: '',
    acceptConditions: false
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nom.trim()) newErrors.nom = "Le nom est requis";
    if (!formData.prenom.trim()) newErrors.prenom = "Le prénom est requis";
    
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "L'email n'est pas valide";
    }

    if (!formData.telephone.trim()) {
      newErrors.telephone = "Le téléphone est requis";
    } else if (!/^[0-9+\-\s]{8,}$/.test(formData.telephone)) {
      newErrors.telephone = "Numéro de téléphone invalide";
    }

    if (!formData.dateNaissance) newErrors.dateNaissance = "La date de naissance est requise";
    if (!formData.pays) newErrors.pays = "Le pays est requis";
    if (!formData.ville.trim()) newErrors.ville = "La ville est requise";

    if (!formData.password) {
      newErrors.password = "Le mot de passe est requis";
    } else if (formData.password.length < 8) {
      newErrors.password = "Le mot de passe doit contenir au moins 8 caractères";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = "Le mot de passe doit contenir une minuscule, une majuscule et un chiffre";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas";
    }

    if (!formData.acceptConditions) {
      newErrors.acceptConditions = "Vous devez accepter les conditions d'utilisation";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    
    try {
      // Simuler une requête d'inscription
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Inscription réussie:', {
        ...formData,
        password: '***'
      });
      
      // Rediriger vers la page de confirmation ou d'accueil
      router.push('/Home');
    } catch (error) {
      console.error("Erreur lors de l'inscription:", error);
      setErrors({
        general: "Une erreur est survenue. Veuillez réessayer."
      });
    } finally {
      setLoading(false);
    }
  };

  const paysList = [
    "Burkina Faso", "Bénin", "Côte d'Ivoire", "Mali", "Niger", 
    "Sénégal", "Togo", "Cameroun", "Gabon", "RDC", "Autre"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5">
      <Header title="Inscription" />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-3xl font-bold text-center mb-6">
                Créer un compte
              </h2>
              
              {errors.general && (
                <div className="alert alert-error shadow-lg mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{errors.general}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Nom */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Nom <span className="text-error">*</span></span>
                    </label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      className={`input input-bordered ${errors.nom ? 'input-error' : ''}`}
                      placeholder="Votre nom"
                    />
                    {errors.nom && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.nom}</span>
                      </label>
                    )}
                  </div>

                  {/* Prénom */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Prénom <span className="text-error">*</span></span>
                    </label>
                    <input
                      type="text"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      className={`input input-bordered ${errors.prenom ? 'input-error' : ''}`}
                      placeholder="Votre prénom"
                    />
                    {errors.prenom && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.prenom}</span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email <span className="text-error">*</span></span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`input input-bordered ${errors.email ? 'input-error' : ''}`}
                    placeholder="exemple@email.com"
                  />
                  {errors.email && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.email}</span>
                    </label>
                  )}
                </div>

                {/* Téléphone */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Téléphone <span className="text-error">*</span></span>
                  </label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className={`input input-bordered ${errors.telephone ? 'input-error' : ''}`}
                    placeholder="+226 XX XX XX XX"
                  />
                  {errors.telephone && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.telephone}</span>
                    </label>
                  )}
                </div>

                {/* Date de naissance */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Date de naissance <span className="text-error">*</span></span>
                  </label>
                  <input
                    type="date"
                    name="dateNaissance"
                    value={formData.dateNaissance}
                    onChange={handleChange}
                    className={`input input-bordered ${errors.dateNaissance ? 'input-error' : ''}`}
                  />
                  {errors.dateNaissance && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.dateNaissance}</span>
                    </label>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Pays */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Pays <span className="text-error">*</span></span>
                    </label>
                    <select
                      name="pays"
                      value={formData.pays}
                      onChange={handleChange}
                      className={`select select-bordered w-full ${errors.pays ? 'select-error' : ''}`}
                    >
                      <option value="">Sélectionnez un pays</option>
                      {paysList.map(pays => (
                        <option key={pays} value={pays}>{pays}</option>
                      ))}
                    </select>
                    {errors.pays && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.pays}</span>
                      </label>
                    )}
                  </div>

                  {/* Ville */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Ville <span className="text-error">*</span></span>
                    </label>
                    <input
                      type="text"
                      name="ville"
                      value={formData.ville}
                      onChange={handleChange}
                      className={`input input-bordered ${errors.ville ? 'input-error' : ''}`}
                      placeholder="Votre ville"
                    />
                    {errors.ville && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.ville}</span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Mot de passe */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Mot de passe <span className="text-error">*</span></span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`input input-bordered w-full pr-10 ${errors.password ? 'input-error' : ''}`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      )}
                    </button>
                  </div>
                  <label className="label">
                    <span className="label-text-alt text-gray-500">8 caractères min, 1 majuscule, 1 minuscule, 1 chiffre</span>
                  </label>
                  {errors.password && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.password}</span>
                    </label>
                  )}
                </div>

                {/* Confirmation mot de passe */}
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Confirmer le mot de passe <span className="text-error">*</span></span>
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`input input-bordered ${errors.confirmPassword ? 'input-error' : ''}`}
                    placeholder="••••••••"
                  />
                  {errors.confirmPassword && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.confirmPassword}</span>
                    </label>
                  )}
                </div>

                {/* Conditions d'utilisation */}
                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-2">
                    <input
                      type="checkbox"
                      name="acceptConditions"
                      checked={formData.acceptConditions}
                      onChange={handleChange}
                      className="checkbox checkbox-primary"
                    />
                    <span className="label-text">
                      J'accepte les <Link href="/conditions" className="link link-primary">conditions d'utilisation</Link> et la <Link href="/privacy" className="link link-primary">politique de confidentialité</Link>
                    </span>
                  </label>
                  {errors.acceptConditions && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.acceptConditions}</span>
                    </label>
                  )}
                </div>

                {/* Bouton d'inscription */}
                <button
                  type="submit"
                  className={`btn btn-primary w-full ${loading ? 'loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? 'Inscription en cours...' : "S'inscrire"}
                </button>

                {/* Lien vers connexion */}
                <div className="divider">OU</div>
                
                <div className="text-center">
                  <span className="text-gray-600">Déjà un compte ?</span>
                  <Link href="/Connexion" className="link link-primary ml-2">
                    Se connecter
                  </Link>
                </div>
              </form>
            </div>
          </div>

          {/* Footer */}
          <footer className="text-center mt-8 text-gray-500 text-sm">
            Copyright © {new Date().getFullYear()} - All right reserved by 2iE
          </footer>
        </div>
      </div>
    </div>
  );
};

export default App;