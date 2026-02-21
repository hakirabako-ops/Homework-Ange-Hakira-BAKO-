"use client";
import React from 'react';
import { 
  MapPinIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
  ClockIcon,
  GlobeAltIcon,
  BuildingOffice2Icon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

export default function ContactEcole() {
  const contactInfo = [
    {
      icon: MapPinIcon,
      title: "Adresse",
      content: "Rue de l'Institut, Ouagadougou, Burkina Faso",
      details: "BP 1234 Ouagadougou 01",
      bgColor: "bg-red-50",
      iconColor: "text-red-500"
    },
    {
      icon: PhoneIcon,
      title: "Téléphone",
      content: "+226 25 49 28 00",
      details: "Lun-Ven: 8h-18h",
      bgColor: "bg-green-50",
      iconColor: "text-green-500"
    },
    {
      icon: EnvelopeIcon,
      title: "Email",
      content: "contact@2ie-edu.org",
      details: "Réponse sous 24h",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-500"
    },
    {
      icon: GlobeAltIcon,
      title: "Site web",
      content: "www.2ie-edu.org",
      details: "Portail étudiant",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-500"
    }
  ];

  const horaires = [
    { jour: "Lundi - Vendredi", heures: "08:00 - 18:00", statut: "Ouvert" },
    { jour: "Samedi", heures: "09:00 - 13:00", statut: "Ouvert" },
    { jour: "Dimanche", heures: "Fermé", statut: "Fermé" },
  ];

  const services = [
    "Inscriptions et scolarité",
    "Orientation étudiante",
    "Services financiers",
    "Vie du campus",
    "Relations internationales",
    "Support technique"
  ];

  return (
    <div className="space-y-8">
      {/* Carte principale avec les informations de contact */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* En-tête avec carte */}
        <div className="relative h-48 bg-gradient-to-r from-blue-600 to-indigo-600">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
            <div className="bg-white rounded-2xl shadow-xl p-4">
              <BuildingOffice2Icon className="w-12 h-12 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Grille des contacts */}
        <div className="pt-16 pb-8 px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} 
                     className="group relative bg-white rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-gray-100">
                  <div className={`${item.bgColor} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${item.iconColor}`} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-1">{item.content}</p>
                  <p className="text-xs text-gray-400">{item.details}</p>
                  
                  {/* Lien de contact rapide */}
                  {item.title === "Email" && (
                    <a href={`mailto:${item.content}`} 
                       className="absolute inset-0 w-full h-full opacity-0">
                      <span className="sr-only">Contacter par email</span>
                    </a>
                  )}
                  {item.title === "Téléphone" && (
                    <a href={`tel:${item.content.replace(/\s/g, '')}`} 
                       className="absolute inset-0 w-full h-full opacity-0">
                      <span className="sr-only">Appeler</span>
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Section des horaires et services */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Horaires d'ouverture */}
        <div className="md:col-span-1 bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-amber-50 p-3 rounded-lg">
              <ClockIcon className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Horaires</h3>
          </div>
          
          <div className="space-y-4">
            {horaires.map((horaire, index) => (
              <div key={index} className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-0">
                <div>
                  <p className="font-medium text-gray-800">{horaire.jour}</p>
                  <p className="text-sm text-gray-500">{horaire.heures}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  horaire.statut === 'Ouvert' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {horaire.statut}
                </span>
              </div>
            ))}
          </div>

          {/* Note spéciale */}
          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <p className="text-sm text-blue-800">
              <span className="font-bold">Fermeture exceptionnelle :</span><br />
              Jours fériés : consulter le calendrier académique
            </p>
          </div>
        </div>

        {/* Services disponibles */}
        <div className="md:col-span-2 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-white/10 p-3 rounded-lg">
              <BuildingOffice2Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Services disponibles</h3>
              <p className="text-sm text-gray-300">Tous les services administratifs</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {services.map((service, index) => (
              <div key={index} 
                   className="flex items-center gap-2 group cursor-pointer"
                   onClick={() => window.location.href = `mailto:${service.toLowerCase().replace(/\s+/g, '.')}@2ie-edu.org`}>
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                  <ChevronRightIcon className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                  {service}
                </span>
              </div>
            ))}
          </div>

          {/* Badge de réponse rapide */}
          <div className="mt-6 flex items-center gap-3 bg-white/5 rounded-lg p-4">
            <div className="relative">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">24h</span>
              </div>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></span>
            </div>
            <div>
              <p className="font-medium">Réponse rapide garantie</p>
              <p className="text-xs text-gray-400">Nous répondons à tous vos emails sous 24h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mini carte de localisation */}
      <div className="bg-white rounded-2xl shadow-lg p-4">
        <div className="flex items-center gap-4">
          <div className="bg-red-50 p-3 rounded-lg">
            <MapPinIcon className="w-6 h-6 text-red-500" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-gray-900">Comment nous trouver ?</p>
            <p className="text-sm text-gray-600">
              Campus principal - Bâtiment A, 1er étage
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            Itinéraire
          </button>
        </div>
        {/* Ligne de métro/bus imaginaire */}
        <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
          <span className="px-2 py-1 bg-gray-100 rounded">Bus Ligne 1</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Bus Ligne 5</span>
          <span className="px-2 py-1 bg-gray-100 rounded">Navette campus</span>
        </div>
      </div>
    </div>
  );
}