import React from 'react'
import { useTranslation } from 'react-i18next';
import '../../i18n/i18n';

export const AboutMe = () => {
    const { t } = useTranslation();
  return (
    <section id='aboutMe' className="flex flex-col item-center justify-center gap-8 p-8 max-w-6xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold leading-tight mb-6 animate-fade-in">{t('aboutMe.title')}</h2>
        <p className="space-y-3 text-lg">{t('aboutMe.text')}</p>
      </div>
      <ul className='space-y-3 text-lg list-disc list-inside'>
        <li>{t('aboutMe.stack.item1')}</li>
        <li>{t('aboutMe.stack.item2')}</li>
        <li>{t('aboutMe.stack.item3')}</li>
        <li>{t('aboutMe.stack.item4')}</li>
      </ul>
    </section>
  )
}
