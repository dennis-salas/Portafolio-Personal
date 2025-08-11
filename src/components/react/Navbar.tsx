import React from 'react'
import { DesktopMenu } from './DesktopMenu'
import { MobileMenu } from './MobileMenu'
import { useTranslation } from 'react-i18next'


export const Navbar = () => {
    const { t } = useTranslation();
    const  menuItems = [
    {label: t('navbar.home'), href: '#home'},
    {label: t('navbar.aboutMe'), href:'#aboutMe'},
    {label: t('navbar.experience'), href:'#experience'},
    {label: t('navbar.projects'), href:'#projects'},
    {label: t('navbar.certifications'), href:'#certificacions'},
    {label: t('navbar.contact'), href:'#contact'}
]
  return (
    <>
        <div className="hidden md:flex">
            <DesktopMenu items={menuItems}/>
        </div>
        <div className="flex md:hidden">
            <MobileMenu items={menuItems}/>
        </div>
    </>
  )
}


