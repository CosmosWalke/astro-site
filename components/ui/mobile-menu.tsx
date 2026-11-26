'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { gsap } from 'gsap'
import { TextScramble } from "@/components/ui/text-scramble"

interface MenuSection {
  label: string
  href: string
  id: string
  isPage?: boolean
  external?: boolean
}

// Единое меню сайта: одно и то же на главной и внутренних страницах
export const SITE_MENU: MenuSection[] = [
  { label: 'PRODUCTS', href: '/cargobay', id: 'products', isPage: true },
  { label: 'CARDS', href: '/cards', id: 'cards', isPage: true },
  { label: 'WAR MAP', href: '/warmap', id: 'warmap', isPage: true },
  { label: 'COMIC', href: 'https://heyzine.com/flip-book/d2e1bcc5d9.html#page/1', id: 'comic', external: true },
  { label: 'ABOUT', href: '/about', id: 'about', isPage: true },
  { label: 'COMMUNITY', href: '/community', id: 'community', isPage: true },
]

const PRODUCT_PAGES = ['/vape', '/prerolls', '/flowers']

// Вкладки разделов для компьютера: видны сразу, без клика. На телефоне их заменяет кнопка меню.
// floating: плавает по центру сверху поверх страницы; inline: встаёт в строку готовой шапки.
export function SiteTabs({ variant = 'floating', className = '' }: { variant?: 'floating' | 'inline'; className?: string }) {
  const pathname = usePathname()
  const shell =
    variant === 'floating'
      ? 'fixed left-1/2 top-6 z-50 -translate-x-1/2 rounded-full border border-white/15 bg-black/55 px-2 backdrop-blur-md'
      : ''
  return (
    <nav aria-label="Site sections" className={`hidden lg:flex items-center gap-1 ${shell} ${className}`}>
      {SITE_MENU.map((item) => {
        const isActive =
          !item.external &&
          (pathname === item.href ||
            pathname?.startsWith(item.href + '/') ||
            // страницы продуктов относятся к разделу PRODUCTS
            (item.id === 'products' && PRODUCT_PAGES.includes(pathname || '')))
        return (
          <a
            key={item.id}
            href={item.href}
            {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-current={isActive ? 'page' : undefined}
            className={`group relative whitespace-nowrap px-4 py-2.5 font-mono text-[11px] tracking-[0.22em] transition-colors duration-300 ${
              isActive ? 'text-[#00d4ff]' : 'text-white/75 hover:text-white'
            }`}
          >
            {item.label}
            <span
              className={`absolute bottom-1 left-1/2 h-px -translate-x-1/2 bg-[#00d4ff] transition-all duration-300 ${
                isActive ? 'w-[calc(100%-2rem)]' : 'w-0 group-hover:w-[calc(100%-2rem)]'
              }`}
            />
          </a>
        )
      })}
    </nav>
  )
}

interface MobileMenuProps {
  sections?: MenuSection[]
  // Вкладки наверху на компьютере (на вступлении новой главной выключаются до конца фильма)
  tabs?: boolean
  // Поправка положения вкладок под шапку конкретной страницы
  tabsClassName?: string
  // Кнопка меню на телефоне: своё место и размер там, где верх экрана занят кнопками страницы
  mobileButton?: { top: number; right: number; size: number }
  // text: вместо картинки слово MENU в строке шапки (карта войны)
  buttonVariant?: 'art' | 'text'
  // Тёмная подложка под меню: нужна на страницах с контентом, на мостике не нужна
  backdrop?: boolean
}

export function MobileMenu({ sections = SITE_MENU, backdrop = true, tabs = true, tabsClassName, mobileButton, buttonVariant = 'art' }: MobileMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || '')
  const [isScrolling, setIsScrolling] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [backgroundLoaded, setBackgroundLoaded] = useState(true) // По умолчанию true, чтобы не блокировать
  const [preloadedImage, setPreloadedImage] = useState<string | null>(null)
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Определяем мобильное устройство (учитываем поворот)
  useEffect(() => {
    // Используем физическую ширину экрана (не меняется при повороте)
    const physicalWidth = window.screen.width;
    const physicalHeight = window.screen.height;
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 1;
    
    // Если есть touch И физическая ширина меньше 1024px - это мобильное устройство
    const isMobileDevice = hasTouch && (physicalWidth < 1024 || physicalHeight < 1024);
    
    setIsMobile(isMobileDevice);
  }, []);

  // Предзагрузка изображения при открытии меню
  useEffect(() => {
    if (isMenuOpen) {
      const imageUrl = `/image/${isMobile ? 'menu-mobile.webp' : 'menu.webp'}`
      
      // Если изображение уже предзагружено и совпадает с текущим, не загружаем заново
      if (preloadedImage === imageUrl) {
        setBackgroundLoaded(true)
        return
      }
      
      setBackgroundLoaded(false)
      
      const img = new Image()
      img.src = imageUrl
      img.onload = () => {
        setPreloadedImage(imageUrl)
        setBackgroundLoaded(true)
      }
      img.onerror = () => {
        // Если ошибка загрузки, всё равно показываем меню
        setBackgroundLoaded(true)
      }
    }
  }, [isMenuOpen, isMobile, preloadedImage])

  // Скролл для определения прозрачности кнопки
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Анимация меню (только после загрузки фона)
  useEffect(() => {
    if (menuRef.current && isMenuOpen && backgroundLoaded) {
      gsap.fromTo(menuRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
      )
      gsap.fromTo(menuRef.current.querySelectorAll('.menu-item'),
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: 'power3.out' }
      )
    }
  }, [isMenuOpen, backgroundLoaded])

  // Определение активной секции при скролле
  useEffect(() => {
    const handleScrollDetection = () => {
      const scrollPosition = window.scrollY + 200
      let currentSection = sections[0]?.id || ''

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        const element = document.getElementById(section.id)
        if (element) {
          const offsetTop = element.offsetTop
          if (scrollPosition >= offsetTop - 100) {
            currentSection = section.id
            break
          }
        }
      }

      if (currentSection !== activeSection && !isScrolling) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener('scroll', handleScrollDetection)
    setTimeout(handleScrollDetection, 100)
    
    return () => window.removeEventListener('scroll', handleScrollDetection)
  }, [activeSection, isScrolling, sections])

  // Очистка таймаута
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
    }
  }, [])

  // Процентное позиционирование текста относительно фонового изображения
  const textPosition = isMobile
    ? { left: '22%', top: 'max(19%, 156px)' } // ниже кнопки закрытия
    : { left: '35%', top: '16%' }

  // Получаем URL фона
  const backgroundImageUrl = `/image/${isMobile ? 'menu-mobile.webp' : 'menu.webp'}`

  return (
    <>
      {tabs && <SiteTabs className={tabsClassName} />}

      {/* Кнопка меню: на компьютере её заменяют вкладки */}
      {buttonVariant === 'text' && !isMenuOpen ? (
        <button
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
          className="fixed right-0 top-0 z-50 h-11 px-4 font-mono text-[11px] tracking-[0.25em] text-white/80 lg:hidden"
        >
          MENU
        </button>
      ) : (
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`fixed transition-transform duration-300 hover:scale-105 active:scale-95 lg:hidden ${isMenuOpen ? 'z-[61]' : 'z-50'}`}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          style={
            isMenuOpen
              ? {
                  top: isMobile ? '90px' : '24px',
                  right: isMobile ? '60px' : '25px',
                  width: isMobile ? '60px' : '80px',
                  height: isMobile ? '60px' : '80px',
                  padding: isMobile ? '8px' : '10px',
                  backgroundImage: `url('/image/menuxbutton.webp')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: `url('/images/handarrow.png') 0 0, pointer`,
                }
              : {
                  top: mobileButton ? `${mobileButton.top}px` : isMobile ? '16px' : '24px',
                  right: mobileButton ? `${mobileButton.right}px` : isMobile ? '16px' : '25px',
                  width: mobileButton ? `${mobileButton.size}px` : isMobile ? '60px' : '80px',
                  height: mobileButton ? `${mobileButton.size}px` : isMobile ? '60px' : '80px',
                  padding: isMobile ? '8px' : '10px',
                  backgroundImage: `url('/image/menubutton.webp')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                }
          }
        />
      )}

      {/* Full Screen Menu */}
      {isMenuOpen && (
        <div 
          ref={menuRef}
          className="fixed inset-0 z-[60]"
          style={{
            backgroundImage: backgroundLoaded ? `url(${backgroundImageUrl})` : 'none',
            backgroundColor: !backgroundLoaded ? '#000' : backdrop ? 'rgba(5, 5, 8, 0.94)' : 'transparent',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: backgroundLoaded ? 1 : 0,
            transition: 'opacity 0.2s ease-in-out',
          }}
        >
          {/* Паттерн поверх фона */}
          <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
          
          {/* Текст с процентным позиционированием - показываем только после загрузки фона */}
          <div 
            className="absolute"
            style={{
              left: textPosition.left,
              top: textPosition.top,
              opacity: backgroundLoaded ? 1 : 0,
              transition: 'opacity 0.3s ease-in-out',
            }}
          >
            <nav className="flex flex-col items-start gap-0">
              {sections.map((section, index) => {
                return (
                  <a
                    key={section.label}
                    href={section.href}
                    {...(section.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    onClick={() => setIsMenuOpen(false)}
                    className={`menu-item group relative px-8 cursor-pointer ${isScrolling ? 'pointer-events-none opacity-50' : ''}`}
                    style={{
                      cursor: `url('/images/handarrow.png') 0 0, pointer`,
                      // шесть пунктов должны помещаться в рамку на любом экране
                      padding: isMobile ? '0.8vh 2rem' : '1.1vh 2rem',
                      fontSize: isMobile ? 'clamp(1.6rem, 4.6vh, 2.75rem)' : 'clamp(1.5rem, 5.6vh, 3.75rem)',
                      lineHeight: 1.1,
                    }}
                  >
                    <TextScramble 
                      text={section.label.toUpperCase()} 
                      className="font-bold tracking-wide text-black group-hover:text-[#00d4ff] transition-colors duration-300"
                    />
                    
                    {/* Цифры только на ПК */}
                    {!isMobile && (
                      <span className="absolute -left-14 top-1/2 -translate-y-1/2 text-sm font-mono text-[#6b6b7b] group-hover:text-[#00d4ff] transition-colors duration-300">
                        0{index + 1}
                      </span>
                    )}
                  </a>
                )
              })}
            </nav>

            {/* Социальные ссылки */}
            <div 
              className={`${isMobile ? 'flex flex-col items-start gap-3' : 'flex flex-wrap justify-start gap-6'} text-sm text-[#6b6b7b]`}
              style={{ 
                marginTop: isMobile ? '1.5vh' : '3vh',
                left: isMobile ? '10%' : '-50%',
                position: 'relative'
              }}
            >
              <a 
                href="https://www.instagram.com/enter.astroverse"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-[#00d4ff] transition-colors duration-300 flex items-center gap-2 text-black"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                <span>Instagram</span>
              </a>
            </div>

            {/* Нижний колонтитул - только на ПК */}
            {!isMobile && (
              <div className="flex flex-col md:flex-row justify-start items-start gap-4 text-xs font-mono text-[#6b6b7b] mt-[3vh]">
                <div className="flex items-center gap-4">
                  <span>hello@astroverse.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <a href="/privacy" className="hover:text-[#00d4ff] transition-colors duration-300">PRIVACY POLICY</a>
                  <span>|</span>
                  <a href="/terms" className="hover:text-[#00d4ff] transition-colors duration-300">TERMS OF SERVICE</a>
                </div>
              </div>
            )}
          </div>

          {/* Индикатор загрузки (опционально) */}
          {!backgroundLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="w-8 h-8 border-2 border-[#00d4ff] border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>
      )}
    </>
  )
}