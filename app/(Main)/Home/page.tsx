"use client";
import React from 'react';
import Navbar from '../../../Components/NavBar';
import Image from 'next/image';
import Access from '@/Components/Access';
import Image00 from '../../../Components/Image00';
import Titre from '@/Components/Titre';
import Description from '@/Components/Description';
import ListeEtudiants from '@/Components/Liste';


const App = () => {
  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center px-4">
      
      <Image00 width={300} height={300}/>

      <div>
        <Titre  Titre="Bienvenue sur la Plateforme Etudiant du 2iE" />
        <Description desc="Cette plateforme vous permet de gérer vos inscriptions et connexions facilement." />
      </div>
    


<div >
 
</div>
     <ListeEtudiants/>
  </div>
  );
};


export default App;
