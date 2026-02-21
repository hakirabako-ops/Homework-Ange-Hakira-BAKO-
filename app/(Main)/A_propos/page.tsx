import React from "react";
import Header from "@/Components/Header";
import AboutContent from "@/Components/AboutContent";

const App = () => {
  return (
    <div className="min-h-screen bg-base-100">
      <Header title="À propos" />
      
      <main className="container mx-auto px-4 py-8">
        <div className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <h1 className="card-title text-3xl font-bold mb-6 text-primary">
              Qui sommes-nous ?
            </h1>
            
            <div className="prose max-w-none">
              <p className="text-lg leading-relaxed mb-6">
                Le <span className="font-semibold text-primary">2iE (Institut International d'Ingénierie de l'Eau et de l'Environnement)</span> est une institution d'enseignement supérieur et de recherche de renommée internationale, basée à Ouagadougou, au Burkina Faso. Fondé avec la mission de former les ingénieurs et leaders de demain en Afrique, le 2iE se positionne comme un acteur clé du développement durable sur le continent africain. Il accueille chaque année des milliers d'étudiants venus de plus de 30 pays d'Afrique et du monde entier.
              </p>
              
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                <div className="card bg-primary text-primary-content">
                  <div className="card-body">
                    <h2 className="card-title">Notre Mission</h2>
                    <p>Notre mission est de former des ingénieurs, managers et entrepreneurs capables de relever les défis du développement durable en Afrique et dans le monde. À travers un enseignement de qualité, une recherche appliquée et un transfert de technologies innovantes, le 2iE s'engage à contribuer à l'accès à l'eau potable, à l'énergie propre, aux infrastructures durables et à la protection de l'environnement pour les générations futures.</p>
                  </div>
                </div>
                
                <div className="card bg-secondary text-secondary-content">
                  <div className="card-body">
                    <h2 className="card-title">Nos Programmes & Formations</h2>
                    <p>Le 2iE propose une large gamme de formations allant du Bachelor au Master et au Doctorat, dans des domaines stratégiques tels que le Génie Civil et les Infrastructures, l'Eau et l'Assainissement, l'Énergie renouvelable et l'Électricité, l'Environnement et le Développement durable, ainsi que le Management de Projets. Les programmes sont conçus en partenariat avec des universités et institutions internationales, garantissant un niveau d'excellence reconnu à l'échelle mondiale.</p>
                  </div>
                </div>
                
                <div className="card bg-accent text-accent-content">
                  <div className="card-body">
                    <h2 className="card-title">Nos Partenariats & Engagements</h2>
                    <p>Le 2iE collabore avec de nombreuses organisations internationales, gouvernements, entreprises et universités à travers le monde pour offrir à ses étudiants les meilleures opportunités académiques et professionnelles. Partenaire de l'Union Européenne, de la Banque Mondiale, et de plusieurs agences de coopération, l'institut s'engage activement dans des projets de recherche et de développement qui ont un impact direct sur les populations africaines.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div>
        <AboutContent />
      </div>
    </div>
  );
};

export default App;