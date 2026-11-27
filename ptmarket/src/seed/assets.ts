import fs from 'fs'
import path from 'path'
import type { Payload } from 'payload'

export interface SeededAssets {
  logoDarkId: number
  logoLightId: number
  faviconId: number
  architectureId: number
  ogImageId: number
  postCcpCoverId: number
  postCommissionCoverId: number
}

const SVG_LOGO_DARK = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="44" viewBox="0 0 220 44" fill="none">
  <rect x="2" y="4" width="36" height="36" rx="10" fill="#0F2A44"/>
  <path d="M11 18L20 11L29 18V29C29 30.1046 28.1046 31 27 31H13C11.8954 31 11 30.1046 11 29V18Z" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M16 31V22H24V31" stroke="#34D399" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="31" cy="11" r="4" fill="#0E9F6E"/>
  <text x="48" y="29" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="22" font-weight="800" letter-spacing="-0.6" fill="#0F2A44">pt<tspan fill="#0E9F6E">market</tspan>.pt</text>
</svg>`

const SVG_LOGO_LIGHT = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="44" viewBox="0 0 220 44" fill="none">
  <rect x="2" y="4" width="36" height="36" rx="10" fill="#FFFFFF" fill-opacity="0.12" stroke="#FFFFFF" stroke-opacity="0.22"/>
  <path d="M11 18L20 11L29 18V29C29 30.1046 28.1046 31 27 31H13C11.8954 31 11 30.1046 11 29V18Z" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M16 31V22H24V31" stroke="#34D399" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="31" cy="11" r="4" fill="#34D399"/>
  <text x="48" y="29" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="22" font-weight="800" letter-spacing="-0.6" fill="#FFFFFF">pt<tspan fill="#34D399">market</tspan>.pt</text>
</svg>`

const SVG_FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="16" fill="#0F2A44"/>
  <path d="M17 28L32 16L47 28V46C47 47.6569 45.6569 49 44 49H20C18.3431 49 17 47.6569 17 46V28Z" stroke="#FFFFFF" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M26 49V34H38V49" stroke="#34D399" stroke-width="3.2" stroke-linejoin="round"/>
  <circle cx="49" cy="17" r="6" fill="#0E9F6E"/>
</svg>`

const SVG_ARCHITECTURE = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="460" viewBox="0 0 900 460" fill="none">
  <rect width="900" height="460" rx="20" fill="#FFFFFF"/>
  <rect x="16" y="16" width="868" height="428" rx="16" fill="#F8FAFC" stroke="#E2E8F0"/>

  <!-- Esquerda: Lojista -->
  <rect x="36" y="138" width="224" height="184" rx="16" fill="#FFFFFF" stroke="#0F2A44" stroke-width="2"/>
  <rect x="54" y="158" width="106" height="24" rx="12" fill="#ECFDF5"/>
  <text x="107" y="174" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#065F46">LOJA LOCAL</text>
  <text x="54" y="206" font-family="system-ui, sans-serif" font-size="16" font-weight="800" fill="#0F2A44">Catálogo Único</text>
  <text x="54" y="230" font-family="system-ui, sans-serif" font-size="12" fill="#475569">Stock, IVA (6/13/23% ou</text>
  <text x="54" y="247" font-family="system-ui, sans-serif" font-size="12" fill="#475569">Art. 53.º) e entregas</text>
  <text x="54" y="294" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#097D56">Painel único do comerciante</text>

  <!-- Setas centrais -->
  <path d="M260 198 C290 198, 290 101, 320 101" stroke="#0F2A44" stroke-width="2.5" stroke-dasharray="6 4"/>
  <path d="M260 227 L320 227" stroke="#0E9F6E" stroke-width="2.5"/>
  <path d="M260 262 C290 262, 290 354, 320 354" stroke="#0F2A44" stroke-width="2.5" stroke-dasharray="6 4"/>

  <!-- Centro: 3 Canais -->
  <rect x="320" y="44" width="318" height="114" rx="14" fill="#0F2A44"/>
  <text x="340" y="72" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#6EE7B7">SITE PRÓPRIO DO MUNICÍPIO</text>
  <text x="340" y="96" font-family="system-ui, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">compreem[concelho].pt</text>
  <text x="340" y="119" font-family="system-ui, sans-serif" font-size="11" fill="#CBD5E1">3 modelos visuais · App no telemóvel + Cartão QR</text>
  <text x="340" y="137" font-family="system-ui, sans-serif" font-size="11.5" fill="#CBD5E1">Exclusivo para lojas apoiadas</text>

  <rect x="320" y="174" width="318" height="106" rx="14" fill="#FFFFFF" stroke="#0E9F6E" stroke-width="2"/>
  <text x="340" y="202" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#065F46">MONTRA NACIONAL</text>
  <text x="340" y="226" font-family="system-ui, sans-serif" font-size="16" font-weight="800" fill="#0F2A44">lojaportugal.pt</text>
  <text x="340" y="250" font-family="system-ui, sans-serif" font-size="12" fill="#475569">Todas as lojas ativas · 0% com apoio ativo</text>

  <rect x="320" y="296" width="318" height="116" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
  <text x="340" y="324" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F2A44">APOIO DIRETO SEM SITE NOVO</text>
  <text x="340" y="348" font-family="system-ui, sans-serif" font-size="15" font-weight="800" fill="#0F2A44">Junta ou Associação</text>
  <text x="340" y="370" font-family="system-ui, sans-serif" font-size="12" fill="#475569">Apoio acumulável · Relatórios rigorosos</text>
  <text x="340" y="387" font-family="system-ui, sans-serif" font-size="12" fill="#475569">por entidade</text>

  <!-- Setas direita -->
  <path d="M638 101 L674 184" stroke="#94A3B8" stroke-width="2"/>
  <path d="M638 227 L674 227" stroke="#0E9F6E" stroke-width="2.5"/>
  <path d="M638 354 L674 270" stroke="#94A3B8" stroke-width="2"/>

  <!-- Direita: Liquidação e Conformidade -->
  <rect x="674" y="122" width="194" height="216" rx="16" fill="#ECFDF5" stroke="#0E9F6E" stroke-width="2"/>
  <text x="771" y="156" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11.5" font-weight="800" fill="#065F46">PRONTO PARA PORTUGAL</text>
  <rect x="686" y="176" width="170" height="40" rx="8" fill="#FFFFFF"/>
  <text x="771" y="200" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0F2A44">Pagamentos diretos ao IBAN</text>
  <rect x="686" y="226" width="170" height="40" rx="8" fill="#FFFFFF"/>
  <text x="771" y="250" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#0F2A44">Faturação certificada AT</text>
  <rect x="686" y="276" width="170" height="40" rx="8" fill="#FFFFFF"/>
  <text x="771" y="300" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#065F46">0% Comissão da Plataforma</text>
</svg>`

const SVG_OG = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#0F2A44"/>
  <circle cx="1050" cy="110" r="210" fill="#0E9F6E" fill-opacity="0.16"/>
  <circle cx="180" cy="540" r="180" fill="#34D399" fill-opacity="0.1"/>
  <rect x="88" y="88" width="240" height="44" rx="22" fill="#0E9F6E" fill-opacity="0.2" stroke="#34D399"/>
  <text x="208" y="116" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#6EE7B7">SEGJAR SOLUÇÕES, LDA</text>
  <text x="88" y="228" font-family="system-ui, sans-serif" font-size="56" font-weight="800" fill="#FFFFFF">pt<tspan fill="#34D399">market</tspan>.pt</text>
  <text x="88" y="305" font-family="system-ui, sans-serif" font-size="34" font-weight="700" fill="#E2E8F0">O comércio local do seu concelho</text>
  <text x="88" y="352" font-family="system-ui, sans-serif" font-size="34" font-weight="700" fill="#E2E8F0">na montra de todo o país.</text>
  <rect x="88" y="432" width="1024" height="106" rx="18" fill="#FFFFFF" fill-opacity="0.08" stroke="#FFFFFF" stroke-opacity="0.16"/>
  <text x="128" y="478" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#34D399">0% Comissão com Apoio Autárquico</text>
  <text x="128" y="512" font-family="system-ui, sans-serif" font-size="18" fill="#CBD5E1">MB WAY e Multibanco direto ao IBAN · Faturação AT automática · Enquadramento CCP</text>
</svg>`

const SVG_POST_CCP = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480" viewBox="0 0 800 480" fill="none">
  <rect width="800" height="480" fill="#0F2A44"/>
  <rect x="44" y="44" width="712" height="392" rx="22" fill="#163554" stroke="#2B4D70"/>
  <rect x="78" y="84" width="220" height="34" rx="17" fill="#0E9F6E" fill-opacity="0.22"/>
  <text x="188" y="106" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#6EE7B7">LEGISLAÇÃO E CCP · ART. 113.º</text>
  <text x="78" y="180" font-family="system-ui, sans-serif" font-size="34" font-weight="800" fill="#FFFFFF">Ajuste Direto no Triénio</text>
  <text x="78" y="220" font-family="system-ui, sans-serif" font-size="20" fill="#CBD5E1">Estrutura comercial sustentável abaixo de 20.000 € + IVA</text>
  <rect x="78" y="270" width="196" height="114" rx="14" fill="#0F2A44" stroke="#33587A"/>
  <text x="102" y="304" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#94A3B8">ANO 1 · INSTALAÇÃO + LICENÇA</text>
  <text x="102" y="346" font-family="system-ui, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">14.500 €</text>
  <text x="102" y="369" font-family="system-ui, sans-serif" font-size="12" fill="#6EE7B7">Site Próprio + Transição</text>
  <rect x="294" y="270" width="196" height="114" rx="14" fill="#0F2A44" stroke="#33587A"/>
  <text x="318" y="304" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#94A3B8">ANO 2 + ANO 3</text>
  <text x="318" y="346" font-family="system-ui, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">2 × 2.700 €</text>
  <text x="318" y="369" font-family="system-ui, sans-serif" font-size="12" fill="#CBD5E1">Alojamento UE + Suporte</text>
  <rect x="510" y="270" width="212" height="114" rx="14" fill="#0E9F6E"/>
  <text x="534" y="304" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#ECFDF5">TOTAL TRIÉNIO</text>
  <text x="534" y="346" font-family="system-ui, sans-serif" font-size="28" font-weight="800" fill="#FFFFFF">19.900 €</text>
  <text x="534" y="369" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF">100% conforme CCP</text>
</svg>`

const SVG_POST_COMMISSION = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480" viewBox="0 0 800 480" fill="none">
  <rect width="800" height="480" fill="#F8FAFC"/>
  <rect x="44" y="44" width="712" height="392" rx="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="78" y="84" width="286" height="34" rx="17" fill="#ECFDF5"/>
  <text x="221" y="106" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#065F46">APOIO CONJUNTO &amp; TRANSPARÊNCIA</text>
  <text x="78" y="182" font-family="system-ui, sans-serif" font-size="54" font-weight="800" fill="#94A3B8" text-decoration="line-through">8%</text>
  <text x="180" y="182" font-family="system-ui, sans-serif" font-size="62" font-weight="800" fill="#0E9F6E">0% Comissão</text>
  <text x="78" y="226" font-family="system-ui, sans-serif" font-size="19" fill="#475569">Apoio conjunto Câmara + Junta + Associação sem duplicações</text>
  <rect x="78" y="274" width="200" height="106" rx="14" fill="#F1F5F9"/>
  <text x="178" y="318" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="800" fill="#0F2A44">Câmara Municipal</text>
  <text x="178" y="344" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#475569">Visão concelhia agregada</text>
  <rect x="300" y="274" width="200" height="106" rx="14" fill="#F1F5F9"/>
  <text x="400" y="318" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="800" fill="#0F2A44">Junta de Freguesia</text>
  <text x="400" y="344" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#475569">Distintivo oficial da freguesia</text>
  <rect x="522" y="274" width="200" height="106" rx="14" fill="#0F2A44"/>
  <text x="622" y="318" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="800" fill="#34D399">Associação Comercial</text>
  <text x="622" y="344" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#E2E8F0">Zero dinheiro na autarquia</text>
</svg>`

async function ensureSvgMedia(
  payload: Payload,
  filename: string,
  alt: string,
  svgContent: string,
): Promise<number> {
  const mediaDir = path.resolve(process.cwd(), 'media')
  const buffer = Buffer.from(svgContent, 'utf-8')
  const existing = await payload.find({
    collection: 'media',
    where: {
      filename: {
        equals: filename,
      },
    },
    limit: 1,
  })

  if (existing.docs[0]) {
    if (!fs.existsSync(mediaDir)) {
      fs.mkdirSync(mediaDir, { recursive: true })
    }
    fs.writeFileSync(path.join(mediaDir, filename), buffer)
    await payload.update({
      collection: 'media',
      id: existing.docs[0].id,
      data: {
        alt,
        filesize: buffer.length,
      },
    })
    return existing.docs[0].id
  }

  const created = await payload.create({
    collection: 'media',
    data: {
      alt,
    },
    file: {
      data: buffer,
      mimetype: 'image/svg+xml',
      name: filename,
      size: buffer.length,
    },
  })

  return created.id
}

export async function seedAssets(payload: Payload): Promise<SeededAssets> {
  // Garantir favicon estático em public/favicon.svg para fallback imediato
  const publicDir = path.resolve(process.cwd(), 'public')
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true })
  }
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), SVG_FAVICON, 'utf-8')

  const [
    logoDarkId,
    logoLightId,
    faviconId,
    architectureId,
    ogImageId,
    postCcpCoverId,
    postCommissionCoverId,
  ] = await Promise.all([
    ensureSvgMedia(
      payload,
      'logo-ptmarket-dark.svg',
      'Logótipo ptmarket.pt sobre fundo claro',
      SVG_LOGO_DARK,
    ),
    ensureSvgMedia(
      payload,
      'logo-ptmarket-light.svg',
      'Logótipo ptmarket.pt sobre fundo escuro',
      SVG_LOGO_LIGHT,
    ),
    ensureSvgMedia(
      payload,
      'favicon-ptmarket.svg',
      'Ícone oficial ptmarket.pt',
      SVG_FAVICON,
    ),
    ensureSvgMedia(
      payload,
      'arquitetura-modelo-misto.svg',
      'Diagrama de funcionamento ptmarket.pt: Site Próprio do Município, Montra Nacional lojaportugal.pt e Apoio Direto ao Comércio Local',
      SVG_ARCHITECTURE,
    ),
    ensureSvgMedia(
      payload,
      'og-ptmarket.svg',
      'Imagem de partilha social institucional ptmarket.pt',
      SVG_OG,
    ),
    ensureSvgMedia(
      payload,
      'artigo-ccp-marketplace.svg',
      'Ilustração do enquadramento em Ajuste Direto CCP para Marketplaces Municipais',
      SVG_POST_CCP,
    ),
    ensureSvgMedia(
      payload,
      'artigo-comissao-zero.svg',
      'Ilustração da Comissão 0% e apoio conjunto entre Câmara, Junta e Associação',
      SVG_POST_COMMISSION,
    ),
  ])

  return {
    logoDarkId,
    logoLightId,
    faviconId,
    architectureId,
    ogImageId,
    postCcpCoverId,
    postCommissionCoverId,
  }
}
