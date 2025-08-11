import React from 'react'
import { ThemeProvider } from '../../context/ThemeProvider'
import { Navbar } from './Navbar'
import { LanguageProvider } from '../../context/LanguageProvider'
import { HeroSection } from './HeroSection'
import "../../styles/global.css"
import { AboutMe } from './AboutMe'
import { WorkingExperience } from './WorkingExperience'
import { ProjectCarousel } from './ProjectCarosel'
import { Certifications } from './Certifications'
import { Contact } from './Contact'


export const App = () => {
  
    return (
    <ThemeProvider>
        <LanguageProvider>
            <div  className="min-h-screen">
                <header className="relative flex justify-center items-center p-4">
                    <Navbar/>
                </header>
                <main className="my-8">
                    <HeroSection/>
                    <AboutMe/>
                    <WorkingExperience/>
                    <ProjectCarousel/>
                    <Certifications/>
                    <Contact/>
                </main>
                <footer className="text-center p-4 text-sm">
                    <p>Copyright © {new Date().getFullYear()}</p>
                </footer>
            </div>
        </LanguageProvider>
    </ThemeProvider>
  )
}
