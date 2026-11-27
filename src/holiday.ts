const now = new Date()
const month = now.getMonth()
const day = now.getDate()

// Show the seasonal treatment from late November through 10 January.
if ((month === 10 && day >= 20) || month === 11 || (month === 0 && day <= 10)) {
  document.documentElement.classList.add('holiday-season')

  const greeting: Record<string, string> = {
    en: 'Season’s greetings · Happy New Year',
    pt: 'Boas Festas · Feliz Ano Novo',
    fr: 'Joyeuses fêtes · Bonne année',
    de: 'Frohe Feiertage · Ein gutes neues Jahr',
    ru: 'С праздниками · С Новым годом',
    uk: 'Веселих свят · З Новим роком',
  }
  const language = document.body.dataset.locale || document.documentElement.lang.slice(0, 2)
  const banner = document.createElement('div')
  const leftStar = document.createElement('span')
  const message = document.createElement('span')
  const rightStar = document.createElement('span')
  banner.className = 'holiday-banner'
  leftStar.setAttribute('aria-hidden', 'true')
  rightStar.setAttribute('aria-hidden', 'true')
  leftStar.textContent = '✦'
  message.textContent = greeting[language] || greeting.en
  rightStar.textContent = '✦'
  banner.append(leftStar, message, rightStar)
  document.body.prepend(banner)
}
