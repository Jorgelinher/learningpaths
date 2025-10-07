'use client'

import Link from 'next/link'
import { useState } from 'react'
import { FiMenu, FiX, FiSearch } from 'react-icons/fi'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <span className="text-2xl">🎓</span>
            <span className="text-xl font-bold text-gray-900 group-hover:text-primary-600">
              LearningPaths
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/rutas" 
              className="text-gray-700 hover:text-primary-600 font-medium"
            >
              Explorar Rutas
            </Link>
            <Link 
              href="/dashboard" 
              className="text-gray-700 hover:text-primary-600 font-medium"
            >
              Mi Dashboard
            </Link>
            <Link 
              href="/categorias" 
              className="text-gray-700 hover:text-primary-600 font-medium"
            >
              Categorías
            </Link>
            <Link 
              href="/ia-busqueda-trabajo" 
              className="text-gray-700 hover:text-primary-600 font-medium flex items-center"
            >
              🤖 IA para Trabajo
            </Link>
            <Link 
              href="/sobre-nosotros" 
              className="text-gray-700 hover:text-primary-600 font-medium"
            >
              Sobre Nosotros
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-primary-600">
              <FiSearch className="w-5 h-5" />
            </button>
            <Link
              href="/registro"
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700"
            >
              Comenzar Gratis
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <FiX className="w-6 h-6" />
            ) : (
              <FiMenu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/rutas" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Explorar Rutas
              </Link>
              <Link 
                href="/dashboard" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Mi Dashboard
              </Link>
              <Link 
                href="/categorias" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Categorías
              </Link>
              <Link 
                href="/ia-busqueda-trabajo" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                🤖 IA para Trabajo
              </Link>
              <Link 
                href="/sobre-nosotros" 
                className="text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sobre Nosotros
              </Link>
              <Link
                href="/registro"
                className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 text-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Comenzar Gratis
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

