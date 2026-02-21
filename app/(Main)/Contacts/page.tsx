"use client";
import React from "react";
import MembreCard from "@/Components/MembreCard";
import ContactEcole from "@/Components/ContactEcole";
import { 
  BuildingOffice2Icon, 
  EnvelopeIcon, 
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  UsersIcon,
  AcademicCapIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

// Données des membres de l'administration
const membres = [
  {
    nom: "SAVADOGO",
    prenom: "Harouna",
    role: "Directeur Général",
    email: "dg@2ie-edu.org",
    telephone: "+226 25 49 28 00", // Ajouté
    bureau: "Bâtiment A - Bureau 101",
    photo: "/images/admin/dg.jpg",
    couleur: "#1d4ed8",
    departement: "Direction Générale",
    disponibilite: "Sur rendez-vous",
  },
  {
    nom: "OUEDRAOGO",
    prenom: "Fatimata",
    role: "Directrice des Études",
    email: "detudes@2ie-edu.org",
    telephone: "+226 25 49 28 01",
    bureau: "Bâtiment B - Bureau 205",
    photo: "/images/admin/detudes.jpg",
    couleur: "#7c3aed",
    departement: "Direction des Études",
    disponibilite: "Lun-Ven 9h-17h",
  },
  {
    nom: "SOME",
    prenom: "Bertrand",
    role: "Directeur de la Recherche",
    email: "recherche@2ie-edu.org",
    telephone: "+226 25 49 28 02",
    bureau: "Bâtiment C - Bureau 310",
    photo: "/images/admin/recherche.jpg",
    couleur: "#059669",
    departement: "Direction de la Recherche",
    disponibilite: "Lun-Mer 10h-16h",
  },
  {
    nom: "KONE",
    prenom: "Aminata",
    role: "Responsable Scolarité",
    email: "scolarite@2ie-edu.org",
    telephone: "+226 25 49 28 03",
    bureau: "Bâtiment A - Bureau 115",
    photo: "/images/admin/scolarite.jpg",
    couleur: "#dc2626",
    departement: "Scolarité",
    disponibilite: "Lun-Ven 8h-18h",
  },
  {
    nom: "TRAORE",
    prenom: "Moussa",
    role: "Responsable Informatique",
    email: "informatique@2ie-edu.org",
    telephone: "+226 25 49 28 04",
    bureau: "Bâtiment B - Bureau 208",
    photo: "/images/admin/info.jpg",
    couleur: "#0891b2",
    departement: "Direction des Systèmes d'Information",
    disponibilite: "Support 24/7",
  },
  {
    nom: "DIALLO",
    prenom: "Mariam",
    role: "Responsable Relations Internationales",
    email: "ri@2ie-edu.org",
    telephone: "+226 25 49 28 05",
    bureau: "Bâtiment C - Bureau 405",
    photo: "/images/admin/ri.jpg",
    couleur: "#d97706",
    departement: "Relations Internationales",
    disponibilite: "Lun-Ven 9h-18h",
  },
];

// Statistiques
const stats = [
  { label: "Étudiants", value: "2000+", icon: UsersIcon, color: "bg-blue-500" },
  { label: "Enseignants", value: "150+", icon: AcademicCapIcon, color: "bg-green-500" },
  { label: "Partenaires", value: "50+", icon: GlobeAltIcon, color: "bg-purple-500" },
  { label: "Programmes", value: "25+", icon: BuildingOffice2Icon, color: "bg-orange-500" },
];

export default function ContactsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      
      {/* Hero Section avec background design */}
      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-6xl mx-auto px-6 py-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <EnvelopeIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Contactez notre équipe</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
              Nous sommes là pour
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                vous accompagner
              </span>
            </h1>
            
            <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Une question sur votre parcours, les inscriptions, ou la vie étudiante ? 
              Notre équipe administrative est à votre écoute pour vous guider.
            </p>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="max-w-6xl mx-auto px-6 -mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 text-white`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        
        {/* Infos de contact de l'école avec design amélioré */}
        <div className="mb-20">
          <ContactEcole />
        </div>

        {/* Section équipe avec design amélioré */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block w-12 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></span>
                <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
                  Équipe administrative
                </span>
              </div>
              
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Des professionnels à votre écoute
              </h2>
              
              <p className="text-lg text-gray-600 max-w-2xl">
                Chaque membre de notre équipe est dédié à vous offrir le meilleur accompagnement 
                possible. N'hésitez pas à les contacter directement.
              </p>
            </div>
            
            {/* Badge avec animation */}
            <div className="mt-4 md:mt-0 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg px-4 py-2 inline-flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-green-700 font-medium">Disponibles maintenant</span>
            </div>
          </div>

          {/* Grille des cartes membres avec animation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {membres.map((membre, index) => (
              <div 
                key={index}
                className="transform hover:-translate-y-2 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <MembreCard {...membre} />
              </div>
            ))}
          </div>
        </div>

        {/* Section FAQ rapide */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white mt-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Vous avez des questions ?
              </h3>
              <p className="text-gray-300 mb-6 text-lg">
                Consultez notre FAQ ou contactez-nous directement. Nous répondons généralement 
                sous 24h ouvrées.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: PhoneIcon, text: "+226 25 49 28 00", sub: "Lun-Ven 8h-18h" },
                  { icon: EnvelopeIcon, text: "contact@2ie-edu.org", sub: "Réponse sous 24h" },
                  { icon: MapPinIcon, text: "Ouagadougou, Burkina Faso", sub: "Campus principal" },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-white/10 p-2 rounded-lg">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-medium">{item.text}</div>
                        <div className="text-sm text-gray-400">{item.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6">
              <h4 className="text-xl font-semibold mb-4">Horaires d'ouverture</h4>
              <div className="space-y-3">
                {[
                  { day: "Lundi - Vendredi", hours: "08:00 - 18:00" },
                  { day: "Samedi", hours: "09:00 - 13:00" },
                  { day: "Dimanche", hours: "Fermé" },
                ].map((horaire, index) => (
                  <div key={index} className="flex justify-between items-center border-b border-white/10 pb-2">
                    <span className="text-gray-300">{horaire.day}</span>
                    <span className="font-medium">{horaire.hours}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-600/20 rounded-xl border border-blue-500/30">
                <div className="flex items-start gap-3">
                  <ClockIcon className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium mb-1">Urgence administrative ?</div>
                    <div className="text-sm text-gray-300">
                      En dehors des heures d'ouverture, envoyez un email avec "URGENT" dans l'objet.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}