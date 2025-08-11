import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { ModalViewPDF } from './ModalViewPDF';

type Certification = {
  name: string;
  platform: string;
  date: string;
  file: string;
};

export const Certifications = () => {
    const { t } = useTranslation();
    const certifications = t('certifications.items', { returnObjects: true }) as Certification[];
    const [selectedUrl, setSelectedUrl] = useState('');
    const [isModalOpen, setModalOpen] = useState(false);

    const openModal = (fileName: string) => {
      setSelectedUrl(`/certificates/${fileName}`)
      setModalOpen(true)
    }
  return (
    <section id="certificacions" className="flex flex-col item-center justify-center gap-8 p-8 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold leading-tight mb-6 animate-fade-in">
        {t('certifications.title')}
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:bg-mint-hover dark:hover:bg-gray-600 cursor-pointer"
            onClick={()=>openModal(cert.file)}
          >
            <h3 className="text-lg font-semibold mb-2">{cert.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{cert.platform}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{cert.date}</p>
          </div>
        ))}
      </div>
      <ModalViewPDF
        isOpen={isModalOpen}
        onClose={()=>setModalOpen(false)}
        fileUrl={selectedUrl}
      />
    </section>
  );
}