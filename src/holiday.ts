const now = new Date()
const month = now.getMonth()
const day = now.getDate()

// Show the seasonal treatment from late November through 10 January.
if ((month === 10 && day >= 20) || month === 11 || (month === 0 && day <= 10)) {
  document.documentElement.classList.add('holiday-season')
  const greetingYear = month === 0 ? now.getFullYear() : now.getFullYear() + 1

  const greetings: Record<string, { title: string; message: string }> = {
    en: {
      title: 'Happy New Year {year}',
      message: 'To our clients: may the New Year bring growth, prosperity and new opportunities. Thank you for trusting Trevola Logistics.',
    },
    pt: {
      title: 'Feliz Ano Novo {year}',
      message: 'Aos nossos clientes: que o novo ano traga crescimento, prosperidade e novas oportunidades. Obrigado pela confiança na Trevola Logistics.',
    },
    fr: {
      title: 'Bonne année {year}',
      message: 'À nos clients : que la nouvelle année vous apporte croissance, réussite et nouvelles opportunités. Merci de faire confiance à Trevola Logistics.',
    },
    de: {
      title: 'Frohes neues Jahr {year}',
      message: 'An unsere Kunden: Möge das neue Jahr Wachstum, Erfolg und neue Chancen bringen. Danke für Ihr Vertrauen in Trevola Logistics.',
    },
    ru: {
      title: 'С Новым {year} годом!',
      message: 'Нашим клиентам: пусть новый год принесёт рост, благополучие и новые возможности. Спасибо за доверие к Trevola Logistics.',
    },
    uk: {
      title: 'З Новим {year} роком!',
      message: 'Нашим клієнтам: нехай новий рік принесе зростання, добробут і нові можливості. Дякуємо за довіру до Trevola Logistics.',
    },
  }
  const language = document.body.dataset.locale || document.documentElement.lang.slice(0, 2)
  const banner = document.createElement('div')
  const leftStar = document.createElement('span')
  const copy = document.createElement('span')
  const title = document.createElement('strong')
  const message = document.createElement('span')
  const rightStar = document.createElement('span')
  banner.className = 'holiday-banner'
  copy.className = 'holiday-banner-copy'
  title.className = 'holiday-banner-title'
  message.className = 'holiday-banner-message'
  leftStar.setAttribute('aria-hidden', 'true')
  rightStar.setAttribute('aria-hidden', 'true')
  leftStar.className = 'holiday-sparkle'
  rightStar.className = 'holiday-sparkle'
  leftStar.textContent = '✦'
  title.textContent = (greetings[language]?.title || greetings.en.title).replace('{year}', String(greetingYear))
  message.textContent = greetings[language]?.message || greetings.en.message
  rightStar.textContent = '✦'
  copy.append(title, message)
  banner.append(leftStar, copy, rightStar)
  document.body.prepend(banner)

  const snowfall = document.createElement('div')
  snowfall.className = 'holiday-snowfall'
  snowfall.setAttribute('aria-hidden', 'true')
  const flakeCount = window.matchMedia('(max-width: 640px)').matches ? 52 : 96
  for (let index = 0; index < flakeCount; index += 1) {
    const flake = document.createElement('span')
    flake.className = 'holiday-flake'
    flake.style.setProperty('--snow-left', `${Math.random() * 100}%`)
    flake.style.setProperty('--snow-top', `${Math.random() * 100 - 8}vh`)
    flake.style.setProperty('--snow-size', `${2 + Math.random() * 4}px`)
    flake.style.setProperty('--snow-duration', `${10 + Math.random() * 13}s`)
    flake.style.setProperty('--snow-delay', `${-Math.random() * 22}s`)
    flake.style.setProperty('--snow-drift', `${-45 + Math.random() * 90}px`)
    flake.style.setProperty('--snow-opacity', `${0.35 + Math.random() * 0.6}`)
    if (index % 11 === 0) {
      flake.textContent = '❄'
      flake.style.setProperty('--snow-glyph-size', `${13 + Math.random() * 9}px`)
    }
    snowfall.append(flake)
  }
  document.body.prepend(snowfall)
}
