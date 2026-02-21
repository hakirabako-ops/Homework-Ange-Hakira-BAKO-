"use client";
import React from 'react';
import { EnvelopeIcon, PhoneIcon, BuildingOfficeIcon, ClockIcon } from '@heroicons/react/24/outline';

interface MembreCardProps {
  nom: string;
  prenom: string;
  role: string;
  email: string;
  telephone?: string;
  bureau?: string;
  photo: string;
  couleur: string;
  departement?: string;
  disponibilite?: string;
}

export default function MembreCard({
  nom,
  prenom,
  role,
  email,
  telephone,
  bureau,
  photo,
  couleur,
  departement,
  disponibilite
}: MembreCardProps) {
  return (
    <div className="group relative">
      {/* Carte principale */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
        
        {/* Bande de couleur supérieure */}
        <div className="h-2" style={{ backgroundColor: couleur }}></div>
        
        <div className="p-6">
          {/* Photo et en-tête */}
          <div className="flex items-start gap-4 mb-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-white shadow-lg" 
                   style={{ boxShadow: `0 4px 12px ${couleur}40` }}>
                {photo ? (
                  <img 
                    src={photo} 
                    alt={`${prenom} ${nom}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Image par défaut si la photo ne charge pas
                      (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=' + prenom + '+' + nom + '&background=' + couleur.replace('#', '') + '&color=fff&size=128';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold"
                       style={{ backgroundColor: couleur }}>
                    {prenom[0]}{nom[0]}
                  </div>
                )}
              </div>
              {/* Indicateur de disponibilité */}
              {disponibilite && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-900">
                {prenom} {nom}
              </h3>
              <p className="text-sm font-medium" style={{ color: couleur }}>
                {role}
              </p>
              {departement && (
                <p className="text-xs text-gray-500 mt-1">{departement}</p>
              )}
            </div>
          </div>

          {/* Informations de contact */}
          <div className="space-y-3 mt-4">
            {/* Email */}
            <a href={`mailto:${email}`} 
               className="flex items-center gap-3 text-sm text-gray-600 hover:text-blue-600 transition-colors group">
              <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-50 transition-colors">
                <EnvelopeIcon className="w-4 h-4" style={{ color: couleur }} />
              </div>
              <span className="flex-1 truncate">{email}</span>
            </a>

            {/* Téléphone */}
            {telephone && (
              <a href={`tel:${telephone}`} 
                 className="flex items-center gap-3 text-sm text-gray-600 hover:text-blue-600 transition-colors group">
                <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-blue-50 transition-colors">
                  <PhoneIcon className="w-4 h-4" style={{ color: couleur }} />
                </div>
                <span className="flex-1">{telephone}</span>
              </a>
            )}

            {/* Bureau */}
            {bureau && (
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <BuildingOfficeIcon className="w-4 h-4" style={{ color: couleur }} />
                </div>
                <span className="flex-1">{bureau}</span>
              </div>
            )}

            {/* Disponibilité */}
            {disponibilite && (
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <ClockIcon className="w-4 h-4" style={{ color: couleur }} />
                </div>
                <span className="flex-1">{disponibilite}</span>
              </div>
            )}
          </div>

          {/* Bouton de contact rapide */}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <button 
              onClick={() => window.location.href = `mailto:${email}`}
              className="w-full py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300"
              style={{ 
                backgroundColor: `${couleur}10`,
                color: couleur,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = couleur;
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = `${couleur}10`;
                e.currentTarget.style.color = couleur;
              }}
            >
              Envoyer un message
            </button>
          </div>
        </div>
      </div>

      {/* Effet de glow au survol */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-transparent to-transparent group-hover:via-opacity-10 rounded-2xl blur-xl transition-all duration-500"
           style={{ background: `radial-gradient(circle at 50% 50%, ${couleur}20, transparent 70%)` }}>
      </div>
    </div>
  );
}