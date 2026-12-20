import './style.css'
import './pages.css'
import './holiday'
import aboutImage from './assets/images/trevola-loading-production.jpg'
import aboutPlanningImage from './assets/images/about-route-planning.jpg'
import fleetImage from './assets/images/fleet-warehouse-production.jpg'
import truckServiceImage from './assets/images/trevola-fleet-actros-branded.jpg'
import vanServiceImage from './assets/images/trevola-fleet-sprinter-branded.jpg'
import minitruckServiceImage from './assets/images/trevola-fleet-atego-branded.jpg'
import truckLoadingHeroImage from './assets/images/trevola-truck-loading.jpg'
import expressVanHeroImage from './assets/images/trevola-express-van.jpg'
import minitruckHeroImage from './assets/images/trevola-minitruck.jpg'
import serviceImage from './assets/images/services-coordinator-fictional.jpg'
import serviceHeroImage from './assets/images/services-wall-logo-premium.jpg'
import industryImage from './assets/images/industries-cargo-production.jpg'
import industriesDetailImage from './assets/images/industries-produce-logistics.jpg'
import contactImage from './assets/images/contact-coordinator-approved.jpg'
import contactHeroImage from './assets/images/contact-communications-hero.jpg'
import careersHeroImage from './assets/images/careers-team-hero.jpg'
import newsHeroImage from './assets/images/news-logistics-editorial.jpg'
import europeNetworkNewsImage from './assets/images/news-europe-network-2026.webp'
import directPartnershipNewsImage from './assets/images/news-direct-partnerships-2026.webp'
import holidayNewsImage from './assets/images/news-holiday-2027.webp'
import fleetLineupImage from './assets/images/trevola-fleet-lineup-premium.jpg'
import logo from './assets/logo/trevola-logo-production.png'
import { siteCopy, type PageId } from './page-copy'
import { currentLanguage, pageUrl } from './routes'
import { initializeAnalyticsConsent, trackQuoteSuccess } from './analytics'

const icon = (name = 'arrow') => {
  const paths: Record<string,string> = {
    arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3.1a2 2 0 0 1-.6 1.7L7.2 10.3a16 16 0 0 0 6 6l1.8-1.8a2 2 0 0 1 1.7-.6l3.1.5a2 2 0 0 1 2.2 2.5Z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/>',
    pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    truck:'<path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="17.5" cy="18" r="1.5"/>',
    boxes:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    whatsapp:'<path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4Z"/>',
  }
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (paths[name] || paths.arrow) + '</svg>'
}

const languages = ['en','pt','fr','de','ru','uk'] as const
const locale = currentLanguage()
const copy = siteCopy[locale]
const common = copy.common
const transportOptions: Record<string, [string, string][]> = {
  en: [['FTL', 'FTL'], ['LTL', 'LTL'], ['Express', 'Express'], ['Dedicated', 'Dedicated'], ['ADR', "ADR dangerous goods"]],
  pt: [['FTL', 'FTL'], ['LTL', 'LTL'], ['Express', 'Expresso'], ['Dedicated', 'Dedicado'], ['ADR', "Mercadorias perigosas (ADR)"]],
  fr: [['FTL', 'FTL'], ['LTL', 'LTL'], ['Express', 'Express'], ['Dedicated', 'Dédié'], ['ADR', "Marchandises dangereuses (ADR)"]],
  de: [['FTL', 'FTL'], ['LTL', 'LTL'], ['Express', 'Express'], ['Dedicated', 'Direkttransport'], ['ADR', "Gefahrgut (ADR)"]],
  ru: [['FTL', 'FTL'], ['LTL', 'LTL'], ['Express', 'Срочная перевозка'], ['Dedicated', 'Выделенный транспорт'], ['ADR', "Опасный груз (ADR)"]],
  uk: [['FTL', 'FTL'], ['LTL', 'LTL'], ['Express', 'Термінове перевезення'], ['Dedicated', 'Виділений транспорт'], ['ADR', "Небезпечний вантаж (ADR)"]],
}
const page = (document.body.dataset.page || 'about-us') as PageId
const href = (id: PageId) => pageUrl(locale,id)
const imageText = {
  en: ['Trevola Logistics road transport, illustrative image', 'Illustrative transport image'],
  pt: ['Transporte rodoviário Trevola Logistics, imagem ilustrativa', 'Imagem ilustrativa de transporte'],
  fr: ['Transport routier Trevola Logistics, image illustrative', 'Image illustrative de transport'],
  de: ['Straßentransport von Trevola Logistics, Beispielbild', 'Illustratives Transportbild'],
  ru: ['Иллюстративное изображение автоперевозки Trevola Logistics', 'Иллюстративное изображение перевозки'],
  uk: ['Ілюстративне зображення автоперевезення Trevola Logistics', 'Ілюстративне зображення перевезення'],
}[locale]
const contactImageText = {
  en: ['Illustrative image for the Trevola Logistics contact page', 'Illustrative customer support image'],
  pt: ['Imagem ilustrativa da página de contactos da Trevola Logistics', 'Imagem ilustrativa de apoio ao cliente'],
  fr: ['Image illustrative de la page de contact de Trevola Logistics', 'Image illustrative du service client'],
  de: ['Illustration für die Kontaktseite von Trevola Logistics', 'Illustration des Kundenservice'],
  ru: ['Иллюстрация для страницы контактов Trevola Logistics', 'Иллюстративное изображение службы поддержки'],
  uk: ['Ілюстрація для сторінки контактів Trevola Logistics', 'Ілюстративне зображення служби підтримки'],
}[locale]
const serviceImageText = {
  en: ['Illustrative image of a fictional logistics coordinator in a warehouse', 'Illustrative logistics coordination image'],
  pt: ['Imagem ilustrativa de uma profissional fictícia de logística num armazém', 'Imagem ilustrativa de coordenação logística'],
  fr: ['Image illustrative d’une coordinatrice logistique fictive dans un entrepôt', 'Image illustrative de coordination logistique'],
  de: ['Illustration einer fiktiven Logistikmitarbeiterin in einem Lager', 'Illustration der Logistikkoordination'],
  ru: ['Иллюстративное изображение вымышленной сотрудницы логистики на складе', 'Иллюстрация координации логистики'],
  uk: ['Ілюстративне зображення вигаданої працівниці логістики на складі', 'Ілюстрація координації логістики'],
}[locale]
const industriesImageText = {
  en: ['Illustrative image of palletized produce prepared for distribution', 'Illustrative sector logistics image'],
  pt: ['Imagem ilustrativa de produtos agrícolas preparados para distribuição', 'Imagem ilustrativa de logística setorial'],
  fr: ['Image illustrative de produits agricoles prêts à être distribués', 'Image illustrative de la logistique sectorielle'],
  de: ['Illustration von palettierter Ware für die Distribution', 'Illustration branchenspezifischer Logistik'],
  ru: ['Иллюстрация палетированных сельскохозяйственных товаров, подготовленных к отправке', 'Иллюстрация отраслевой логистики'],
  uk: ['Ілюстрація палетованої сільськогосподарської продукції, підготовленої до відправлення', 'Ілюстрація галузевої логістики'],
}[locale]
const aboutPlanningImageText = {
  en: ['Illustrative image of a logistics team planning European routes around a map', 'Illustrative route-planning image'],
  pt: ['Imagem ilustrativa de uma equipa logística a planear rotas europeias sobre um mapa', 'Imagem ilustrativa de planeamento de rotas'],
  fr: ['Image illustrative d’une équipe logistique planifiant des itinéraires européens autour d’une carte', 'Image illustrative de planification des itinéraires'],
  de: ['Illustration eines Logistikteams bei der Planung europäischer Routen anhand einer Karte', 'Illustration der Routenplanung'],
  ru: ['Иллюстрация команды логистов, планирующей европейские маршруты по карте', 'Иллюстрация планирования маршрутов'],
  uk: ['Ілюстрація команди логістів, яка планує європейські маршрути за картою', 'Ілюстрація планування маршрутів'],
}[locale]
const labels: Record<string,string> = {
  'about-us':'about-us', services:'services', fleet:'fleet', industries:'industries', contact:'contact',
  careers:'careers', news:'news', 'request-a-quote':'quote', 'privacy-policy':'privacy', cookies:'cookies', terms:'terms',
}

function header() {
  const navIds: PageId[] = ['about-us','services','fleet','industries','contact','careers','news']
  return '<a class="skip-link" href="#page-main">' + common.skip + '</a><div class="utility-bar"><div class="container utility-inner"><a href="mailto:info@trevolalogistics.com">' + icon('mail') + '<span>info@trevolalogistics.com</span></a><span class="utility-divider"></span><a href="tel:+351928338946">' + icon('phone') + '<span>+351 928 338 946</span></a></div></div>' +
  '<header class="site-header"><nav class="navbar container" aria-label="' + copy.nav.home + '"><a class="brand" href="' + href('home') + '" aria-label="' + common.home + '"><img src="' + logo + '" alt="Trevola Logistics" width="800" height="267"></a><button class="menu-toggle" type="button" aria-label="' + common.menuOpen + '" aria-expanded="false" aria-controls="page-navigation"><span></span><span></span><span></span></button><div class="nav-panel" id="page-navigation"><ul class="nav-links"><li><a href="' + href('home') + '">' + copy.nav.home + '</a></li>' +
  navIds.map((id) => '<li><a href="' + href(id) + '"' + (page===id?' aria-current="page"':'') + '>' + copy.nav[labels[id]] + '</a></li>').join('') +
  '</ul><div class="nav-tools"><button type="button" class="search-trigger" aria-label="' + copy.nav.search + '">' + icon('search') + '<span>' + copy.nav.search + '</span></button><label class="language-control">' + icon('globe') + '<span class="sr-only">' + copy.nav.language + '</span><select class="language-select" aria-label="' + copy.nav.language + '">' +
  languages.map(code => '<option value="' + code + '"' + (code===locale?' selected':'') + '>' + siteCopy[code].label + '</option>').join('') +
  '</select></label><a class="nav-cta" href="' + href('request-a-quote') + '">' + copy.nav.quote + ' ' + icon() + '</a></div></div></nav></header>'
}

function quote() {
  const fields: [string,string][] = [['clientType','client-type'],['company','text'],['contact','text'],['email','email'],['phone','tel'],['pickupCountry','text'],['pickupCity','text'],['deliveryCountry','text'],['deliveryCity','text'],['transport','select'],['pallets','number'],['cargo','textarea'],['weight','number'],['volume','number'],['loadingDate','date'],['additional','textarea']]
  const optionalFields = new Set(['clientType','company','pallets','weight','volume','loadingDate'])
  const autocomplete: Record<string,string> = { company: 'organization', contact: 'name', email: 'email', phone: 'tel', pickupCountry: 'country-name', pickupCity: 'address-level2', deliveryCountry: 'country-name', deliveryCity: 'address-level2' }
  const controls = fields.map(([name,type]) => {
    const label = copy.quote.labels[name]
    const id = name.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase())
    const completion = autocomplete[name] ? ' autocomplete="' + autocomplete[name] + '"' : ''
    let input = type==='select'
      ? '<select id="field-' + name + '" name="' + name + '" required aria-describedby="' + id + '-error"><option value="">' + copy.quote.select + '</option>' + transportOptions[locale].map(([value, label]) => '<option value="' + value + '">' + label + '</option>').join('') + '</select>'
      : type==='client-type'
        ? '<select id="field-' + name + '" name="' + name + '" aria-describedby="' + id + '-error"><option value="">' + copy.quote.clientTypeSelect + '</option><option value="company">' + copy.quote.clientTypeCompany + '</option><option value="individual">' + copy.quote.clientTypeIndividual + '</option></select>'
      : type==='textarea'
        ? '<textarea id="field-' + name + '" name="' + name + '" rows="3" maxlength="2000"' + (name==='additional'?'':' required') + ' aria-describedby="' + id + '-error"></textarea>'
        : '<input id="field-' + name + '" name="' + name + '" type="' + type + '"' + (type==='number'?'':' maxlength="2000"') + completion + (optionalFields.has(name)?'':' required') + ' aria-describedby="' + id + '-error"' + (type==='number'?(name==='pallets'?' min="1" step="1" inputmode="numeric"':' min="0.01" step="any" inputmode="decimal"'):'') + '>'
    const optional = optionalFields.has(name)
    const requiredMark = name==='additional' ? '' : optional ? ' <span class="optional-label">' + copy.quote.optionalLabel + '</span>' : ' <span aria-hidden="true">*</span>'
    return '<label for="field-' + name + '"' + (name==='cargo'||name==='additional'?' class="form-full"':'') + '>' + label + requiredMark + input + '<small class="field-error" id="' + id + '-error"></small></label>'
  }).join('')
  return '<section class="quote-section section-pad"><div class="container quote-layout"><div class="quote-copy"><span class="eyebrow">' + copy.nav.quote + '</span><h2>' + copy.quote.fieldsTitle + '</h2><p class="detail-lead">' + copy.quote.intro + '</p><div class="quote-map-card"><div class="quote-map-heading"><span>' + copy.nav.fleet + '</span><strong>' + common.portugal + ' → ' + common.europe + '</strong></div><svg class="quote-map" viewBox="0 0 360 210" role="img" aria-label="' + common.mapNote + '"><path class="quote-map-land" d="m41 117 10-20-1-23 17-20 25-6 12-23 22-8 22 10 23-11 22 14 20-6 24 14 25-4 16 15 24 4 12 21 22 8 11 21-13 16-19 4-14 21-27 2-13 20-19 6-3 25-18 4-12-19-19-1-9-20-16-5-8-28-19-8-9-26-20-5-6 24-16 16-14-6 3-23-12-9-14 9-13-7-11 13-20-6-16 10-15-2-13-10Z"/><path class="quote-map-route" d="M48 154C93 140 110 124 142 112S195 100 218 84s52-26 91-44"/></svg><p>' + common.mapNote + '</p></div><aside class="quote-contact-card"><h3>Trevola Logistics</h3><a href="mailto:info@trevolalogistics.com"><small>' + common.email + '</small><strong>info@trevolalogistics.com</strong></a><a href="tel:+351928338946"><small>' + common.phone + '</small><strong>+351 928 338 946</strong></a><a href="' + href('home') + '" target="_blank" rel="noopener noreferrer"><small>' + common.website + '</small><strong>www.trevolalogistics.com</strong></a><div><small>' + common.license + '</small><strong>' + common.licenseNumber + '</strong><span class="company-id"><small>Transporeon Company ID:</small><strong>659232</strong></span></div></aside></div><form class="quote-form" id="quote-form" novalidate><div class="quote-form-heading"><span class="eyebrow">' + copy.quote.fieldsTitle + '</span><h2>' + copy.quote.formTitle + '</h2><p>' + copy.quote.requiredNote + '</p><p>' + copy.quote.optionalNote + '</p></div><div class="form-grid">' + controls + '<label class="honeypot" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label></div><div class="quote-form-status" id="quote-status" role="status" aria-live="polite" tabindex="-1" hidden></div><button class="button button-primary quote-submit" type="submit"><span class="submit-label">' + copy.nav.quote + '</span><span class="submit-loading" aria-hidden="true">' + copy.quote.loading + '</span>' + icon() + '</button><p class="form-note">' + copy.legal['privacy-policy'].sections[1].text + ' <a href="' + href('privacy-policy') + '">' + copy.nav.privacy + '</a></p></form></div></section>'
}

function mainContent() {
  if (page==='request-a-quote') return quote()
  if (page==='privacy-policy'||page==='cookies'||page==='terms') {
    const legal=copy.legal[page]
    return '<section class="detail-values section-pad"><div class="container legal-content"><div class="page-section-heading"><h2>' + legal.title + '</h2></div>' + legal.sections.map(section=>'<article><h3>' + section.title + '</h3><p>' + section.text + '</p></article>').join('') + '<p class="industry-note">' + legal.note + '</p></div></section>'
  }
  if (page==='careers') return '<section class="detail-values section-pad"><div class="container empty-state"><a class="button button-primary" href="mailto:info@trevolalogistics.com">' + copy.careers.button + '</a></div></section>'
  if (page==='news') {
    if (locale !== 'pt') return ''
    const articles = [
      {
        date: '2026-12-10', dateLabel: '10 de dezembro de 2026', category: 'Rede europeia',
        title: 'Uma rede que abre caminho por toda a Europa',
        lead: 'De Portugal ao coração do continente, cada rota aproxima empresas, pessoas e novas oportunidades.',
        paragraphs: [
          'Há viagens que começam muito antes de o motor arrancar: começam numa conversa, numa necessidade e na confiança de que a carga chegará ao destino certo. A Trevola continua a alargar a sua rede de coordenação e a ligar Portugal a destinos por toda a Europa, desenhando percursos à medida de cada expedição.',
          'Imaginamos uma linha que parte de Portugal, atravessa montanhas e planícies e se transforma em muitas estradas possíveis. Em cada etapa, planeamento atento, comunicação próxima e uma solução adequada à carga. Porque uma rede europeia ganha força quando cada caminho liga pessoas.'
        ],
        image: europeNetworkNewsImage,
        alt: 'Camião de transporte numa estrada europeia ao entardecer, com montanhas ao fundo'
      },
      {
        date: '2026-12-15', dateLabel: '15 de dezembro de 2026', category: 'Parcerias diretas',
        title: 'Mais perto de quem produz, carga a carga',
        lead: 'A Trevola procura novas parcerias com fábricas e clientes diretos para criar ligações de transporte construídas em conjunto.',
        paragraphs: [
          'Uma fábrica tem o seu próprio ritmo. Uma linha de produção não espera, e cada entrega faz parte de uma história maior. É por isso que a Trevola continua à procura de relações diretas com fabricantes e empresas: para ouvir de perto, compreender cada operação e encontrar a forma certa de pôr a carga em movimento.',
          'A nossa história começa à volta de uma mesa, com um mapa aberto e ideias partilhadas. Depois, transforma-se num plano claro, numa comunicação simples e numa viagem acompanhada. Procuramos clientes que valorizem uma parceria próxima, consistente e preparada para crescer com o seu negócio.'
        ],
        image: directPartnershipNewsImage,
        alt: 'Profissionais de logística e de uma fábrica a conversar junto de uma zona de expedição'
      },
      {
        date: '2026-12-20', dateLabel: '20 de dezembro de 2026', category: 'Boas Festas',
        title: 'Boas Festas e caminhos abertos para 2027',
        lead: 'Aos nossos clientes, parceiros e a todos os que confiaram as suas cargas à Trevola: obrigado por fazerem parte do nosso caminho.',
        paragraphs: [
          'Nesta época de encontros e gratidão, lembramos cada desafio partilhado, cada entrega planeada em conjunto e cada estrada que nos aproximou. Desejamos que o Natal traga serenidade à sua casa e que o Ano Novo abra espaço a novos projetos, boas notícias e motivos para celebrar.',
          'Em 2027, que não faltem cargas com destino certo, portas abertas, rotas seguras e caminhos cheios de oportunidades. Continuaremos ao seu lado, com atenção ao que importa e vontade de chegar mais longe. Boas Festas — e um novo ano próspero, leve e repleto de boas viagens!'
        ],
        image: holidayNewsImage,
        alt: 'Camião num terminal iluminado com luzes festivas numa noite de inverno'
      }
    ]
    const todayInPortugal = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
    const visibleArticles = articles.filter(article => article.date <= todayInPortugal)
    return '<section class="news-section section-pad" aria-labelledby="news-section-title"><div class="container"><div class="news-intro"><span class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span>Histórias de caminho</span><h2 id="news-section-title">Novidades que <em>nos aproximam</em></h2><p>Acompanhe as ideias, as parcerias e os votos que fazem parte do percurso da Trevola Logistics.</p></div><div class="news-grid">' + visibleArticles.map((article,index)=>'<article class="news-card" style="--news-delay:'+(index*90)+'ms"><figure class="news-card-image"><img src="'+article.image+'" alt="'+article.alt+'" width="1536" height="1024" loading="lazy" decoding="async"><span>'+article.category+'</span></figure><div class="news-card-copy"><time datetime="'+article.date+'">'+article.dateLabel+'</time><h3>'+article.title+'</h3><p class="news-card-lead">'+article.lead+'</p>'+article.paragraphs.map(paragraph=>'<p>'+paragraph+'</p>').join('')+'</div></article>').join('')+'</div><p class="news-note">Os detalhes e a disponibilidade de cada transporte são confirmados caso a caso com a nossa equipa.</p></div></section>'
  }
  const data=copy.pages[page]
  if (!data) return '<section class="detail-values section-pad"><div class="container empty-state"><h2>' + copy.seo[page][0] + '</h2><p>' + copy.seo[page][1] + '</p></div></section>'
  const h=data.heading || [data.hero[0],data.hero[1],data.hero[2]]
  const paragraphs=data.paragraphs || []
  const image=page==='about-us'?aboutPlanningImage:page==='services'?serviceImage:page==='trucks'?truckServiceImage:page==='vans'?vanServiceImage:page==='minitrucks'?minitruckServiceImage:page==='fleet'?fleetImage:page==='industries'?industriesDetailImage:page==='contact'?contactImage:aboutImage
  const imageDescription=page==='about-us'?aboutPlanningImageText:page==='contact'?contactImageText:page==='services'?serviceImageText:page==='industries'?industriesImageText:imageText
  const intro='<section class="detail-intro section-pad"><div class="container detail-two-col"><div><span class="eyebrow">' + data.hero[0] + '</span><h2>' + h[1] + ' <em>' + h[2] + '</em></h2><p class="detail-lead">' + (paragraphs[0]||data.hero[3]) + '</p>' + paragraphs.slice(1).map(text=>'<p>' + text + '</p>').join('') + '<a class="text-link" href="' + href('request-a-quote') + '">' + common.discuss + ' ' + icon() + '</a></div><figure class="detail-photo detail-photo--' + page + '"><img src="' + image + '" alt="' + imageDescription[0] + '" width="1536" height="1024" loading="lazy" decoding="async"><figcaption>Trevola Logistics · ' + imageDescription[1] + '</figcaption></figure></div></section>'
  const cards=data.cards?.length ? '<section class="detail-values section-pad"><div class="container"><div class="page-section-heading"><h2>' + h[1] + ' <em>' + h[2] + '</em></h2></div><div class="detail-cards ' + (page==='industries'?'industry-grid':'service-page-grid') + '">' + data.cards.map((item,i)=>'<article><span class="card-index">0' + (i+1) + '</span><h3>' + item.title + '</h3><p>' + item.text + '</p>' + (page==='services'?'<a href="' + href((['trucks','vans','minitrucks'] as const)[i]) + '">' + common.discuss + ' ' + icon() + '</a>':'') + '</article>').join('') + '</div>' + (data.note?'<p class="industry-note">' + data.note + '</p>':'') + '</div></section>' : ''
  return intro+cards
}

function footer() {
  const links: PageId[]=['about-us','services','fleet','industries','request-a-quote','careers','news']
  return '<section class="detail-cta"><div class="container detail-cta-inner"><div><span class="eyebrow eyebrow-light">' + copy.cta.eyebrow + '</span><h2>' + copy.cta.title + '</h2><p>' + copy.cta.text + '</p></div><div class="cta-actions"><a class="button button-primary" href="' + href('request-a-quote') + '">' + copy.cta.quote + ' ' + icon() + '</a><a class="button button-secondary" href="' + href('contact') + '">' + copy.cta.contact + '</a></div></div></section><footer class="footer"><div class="container footer-main"><div class="footer-brand-block"><a class="footer-brand" href="' + href('home') + '"><img src="' + logo + '" alt="Trevola Logistics" width="800" height="267" loading="lazy"></a><p>' + common.footerText + '</p></div><div class="footer-nav"><span>' + common.explore + '</span>' + links.map(id=>'<a href="' + href(id) + '">' + copy.nav[labels[id]] + '</a>').join('') + '</div><div class="footer-contact"><span>' + common.contact + '</span><a href="mailto:info@trevolalogistics.com">info@trevolalogistics.com</a><a href="tel:+351928338946">+351 928 338 946</a><div class="footer-licence"><span>' + common.license + '</span><strong>' + common.licenseNumber + '</strong><span class="company-id"><small>Transporeon Company ID:</small><strong>659232</strong></span></div></div></div><div class="container footer-bottom"><span>© ' + new Date().getFullYear() + ' Trevola Logistics. ' + common.rights + '</span><a href="' + href('privacy-policy') + '">' + copy.nav.privacy + '</a><a href="' + href('cookies') + '">' + copy.nav.cookies + '</a><a href="' + href('terms') + '">' + copy.nav.terms + '</a><a href="#page-main">' + common.backTop + ' ↑</a></div></footer><a class="whatsapp-float" href="https://wa.me/351928338946" target="_blank" rel="noopener noreferrer" aria-label="' + common.whatsappLabel + '" title="' + common.whatsappLabel + '">' + icon('whatsapp') + '</a><button class="back-top" type="button" aria-label="' + common.backTop + '">' + icon() + '</button>'
}

function setupSearch(app: HTMLElement) {
  const trigger=app.querySelector<HTMLButtonElement>('.search-trigger')
  if (!trigger) return
  const dialog=document.createElement('dialog')
  dialog.className='site-search-dialog'
  dialog.innerHTML='<form method="dialog" class="search-dialog-inner"><button class="search-close" aria-label="' + copy.common.searchClose + '">×</button><label for="site-search-input">' + copy.common.searchLabel + '</label><input id="site-search-input" type="search" placeholder="' + copy.common.searchPlaceholder + '"><div class="search-results" aria-live="polite"></div></form>'
  document.body.append(dialog)
  const input=dialog.querySelector<HTMLInputElement>('input')!
  const results=dialog.querySelector<HTMLDivElement>('.search-results')!
  const entries=(Object.keys(copy.seo) as PageId[]).map(id=>({id,title:id==='home'?copy.nav.home:copy.nav[labels[id]]||copy.seo[id][0],text:copy.seo[id][1]}))
  trigger.addEventListener('click',()=>{dialog.showModal();input.focus()})
  dialog.addEventListener('close',()=>trigger.focus())
  input.addEventListener('input',()=>{const q=input.value.toLocaleLowerCase(locale).trim();const matches=entries.filter(x=>(x.title+' '+x.text).toLocaleLowerCase(locale).includes(q));results.innerHTML=q&&matches.length?matches.map(x=>'<a href="' + href(x.id) + '"><strong>' + x.title + '</strong><small>' + x.text + '</small></a>').join(''):q?'<p>' + common.searchEmpty + '</p>':''})
}

function setupForm(app: HTMLElement) {
  const form=app.querySelector<HTMLFormElement>('#quote-form')
  if (!form) return
  const fields=[...form.querySelectorAll<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>('input:not([name="website"]),select,textarea')]
  const now=new Date()
  const today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
  const loadingDate=form.querySelector<HTMLInputElement>('input[type="date"]')
  if(loadingDate)loadingDate.min=today
  form.addEventListener('submit',async event=>{
    event.preventDefault()
    let invalid: HTMLElement|undefined
    fields.forEach(field=>{
      const past=field instanceof HTMLInputElement&&field.type==='date'&&Boolean(field.value)&&field.value<today
      const message=field.validity.valueMissing?copy.quote.errors.required:field instanceof HTMLInputElement&&field.type==='email'&&field.validity.typeMismatch?copy.quote.errors.email:field.validity.badInput?copy.quote.errors.minimum:field instanceof HTMLInputElement&&field.type==='number'&&field.validity.stepMismatch&&field.name==='pallets'?copy.quote.errors.wholeNumber:field instanceof HTMLInputElement&&field.type==='number'&&field.validity.rangeUnderflow?copy.quote.errors.minimum:past?copy.quote.errors.date:''
      field.setAttribute('aria-invalid',String(Boolean(message)))
      const target=form.querySelector<HTMLElement>('#'+field.getAttribute('aria-describedby'))
      if(target)target.textContent=message
      if(message&&!invalid)invalid=field
    })
    const status=form.querySelector<HTMLElement>('#quote-status')!
    if(invalid){invalid.focus();return}
    const button=form.querySelector<HTMLButtonElement>('.quote-submit')!
    button.disabled=true;button.setAttribute('aria-busy','true');form.classList.add('is-submitting')
    try{
      const response=await fetch('/api/request-quote',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form).entries()))})
      const result=await response.json().catch(()=>({})) as {error?:string}
      status.textContent=response.ok?copy.quote.success:result.error==='email_not_configured'?copy.quote.notConfigured:copy.quote.genericError
      if(response.ok)status.removeAttribute('data-state')
      else status.setAttribute('data-state','error')
      if(response.ok){const clientType=form.elements.namedItem('clientType');trackQuoteSuccess(clientType instanceof HTMLSelectElement?clientType.value:undefined);form.reset()}
    } catch {status.textContent=copy.quote.genericError;status.setAttribute('data-state','error')}
    finally{form.classList.remove('is-submitting');button.disabled=false;button.removeAttribute('aria-busy');status.hidden=false;status.focus()}
  })
}

function render() {
  const app=document.querySelector<HTMLDivElement>('#page-app')
  if(!app)return
  const [title,description]=copy.seo[page]
  document.documentElement.lang=locale==='pt'?'pt-PT':locale==='uk'?'uk-UA':locale
  document.title=title
  document.querySelector('meta[name="description"]')?.setAttribute('content',description)
  document.querySelector('meta[property="og:title"]')?.setAttribute('content',title)
  document.querySelector('meta[property="og:description"]')?.setAttribute('content',description)
  const data=copy.pages[page]
  const hero=page==='privacy-policy'||page==='cookies'||page==='terms'?[copy.nav[labels[page]],copy.legal[page].title,'',copy.legal[page].note]:page==='careers'?[copy.nav.careers,copy.careers.emptyTitle,'',copy.careers.emptyText]:page==='news'?[copy.nav.news,copy.news.emptyTitle,'',copy.news.emptyText]:page==='request-a-quote'?[copy.nav.quote,copy.nav.quote,'',copy.quote.intro]:data?.hero ?? copy.seo[page]
  const image = page === 'careers' ? careersHeroImage
    : page === 'about-us' ? aboutImage
    : page === 'services' ? serviceHeroImage
    : page === 'trucks' ? truckLoadingHeroImage
    : page === 'vans' ? expressVanHeroImage
    : page === 'minitrucks' ? minitruckHeroImage
    : page === 'fleet' ? fleetLineupImage
    : page === 'industries' ? industryImage
    : page === 'contact' ? contactHeroImage
    : page === 'request-a-quote' ? contactImage
    : page === 'news' ? newsHeroImage
    : aboutImage
  app.innerHTML=header()+'<main id="page-main" class="detail-page"><section class="page-hero page-hero--'+page+'" style="--page-image:url(\''+image+'\')" aria-labelledby="page-title"><div class="page-hero-shade"></div><div class="container page-hero-inner"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="'+href('home')+'">'+copy.nav.home+'</a><span aria-hidden="true">/</span><span aria-current="page">'+hero[0]+'</span></nav><span class="page-hero-eyebrow"><i></i>'+hero[0]+'</span><h1 id="page-title">'+hero[1]+(hero[2]?'<br><em>'+hero[2]+'</em>':'')+'</h1><p>'+hero[3]+'</p>'+(page==='privacy-policy'||page==='cookies'||page==='terms'||page==='careers'||page==='news'?'':'<a class="button button-primary" href="'+(page==='request-a-quote'?'#quote-form':href('request-a-quote'))+'">'+copy.nav.quote+' '+icon()+'</a>')+'</div></section>'+mainContent()+footer()+'</main>'
  const menu=app.querySelector<HTMLButtonElement>('.menu-toggle')!,panel=app.querySelector<HTMLElement>('.nav-panel')!
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?common.menuOpen:common.menuClose);panel.classList.toggle('is-open',!open)})
  panel.addEventListener('keydown',event=>{if(event.key==='Escape'){menu.setAttribute('aria-expanded','false');panel.classList.remove('is-open');menu.focus()}})
  app.querySelector<HTMLSelectElement>('.language-select')?.addEventListener('change',event=>{const lang=(event.currentTarget as HTMLSelectElement).value;try{localStorage.setItem('trevola-language',lang)}catch{}location.href=pageUrl(lang as typeof locale,page)})
  app.querySelector<HTMLButtonElement>('.back-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}))
  setupSearch(app);setupForm(app);initializeAnalyticsConsent()
  const reveal=app.querySelectorAll<HTMLElement>('.detail-page > section,.detail-photo,.detail-cards article')
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))reveal.forEach(item=>item.classList.add('is-visible'))
  else{const observer=new IntersectionObserver((entries,instance)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');instance.unobserve(entry.target)}}),{threshold:.12});reveal.forEach(item=>{item.setAttribute('data-reveal','');observer.observe(item)})}
  const update=()=>{document.querySelector('.site-header')?.classList.toggle('is-scrolled',scrollY>16);app.querySelector('.back-top')?.classList.toggle('is-visible',scrollY>520)}
  window.addEventListener('scroll',update,{passive:true});update()
}
render()

