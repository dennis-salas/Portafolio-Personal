import React from 'react'
import { useTranslation } from 'react-i18next';
import '../../i18n/i18n';

export const WorkingExperience = () => {
    const { t } = useTranslation();
    const experiences = [
    {
      nameCompany: t('workingExperience.experince1.nameCompany'),
      date: t('workingExperience.experince1.date'),
      functions: [
        t('workingExperience.experince1.functions.item1'),
        t('workingExperience.experince1.functions.item2'),
        t('workingExperience.experince1.functions.item3'),
        t('workingExperience.experince1.functions.item4'),
        t('workingExperience.experince1.functions.item5'),
        t('workingExperience.experince1.functions.item6'),
      ],
    },
    {
      nameCompany: t('workingExperience.experince2.nameCompany'),
      date: t('workingExperience.experince2.date'),
      functions: [
        t('workingExperience.experince2.functions.item1'),
        t('workingExperience.experince2.functions.item2'),
        t('workingExperience.experince2.functions.item3'),
        t('workingExperience.experince2.functions.item4'),
      ],
    },
  ];

  return (
    <section id="experience" className="flex flex-col item-center justify-center gap-8 p-8 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold leading-tight mb-6 animate-fade-in">
        {t('workingExperience.title')}
      </h2>

      {experiences.map((exp, index) => (
        <div key={index} className="relative border-l-2 border-mint-hover dark:border-gray-600 pl-6 w-full">
          <div className="mb-8 relative">
            <h3 className="text-xl font-bold mb-2 animate-fade-in">{exp.nameCompany}</h3>
            <p className="text-sm mb-4 text-gray-500 dark:text-gray-400 animate-fade-in">{exp.date}</p>
            <ul className="space-y-3 text-lg list-disc list-inside">
              {exp.functions.map((func, i) => (
                <li key={i}>{func}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
};