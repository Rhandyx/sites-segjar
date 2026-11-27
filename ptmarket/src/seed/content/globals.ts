import type { Payload } from 'payload'
import type { SeededAssets } from '../assets'

export async function seedGlobals(payload: Payload, assets: SeededAssets) {
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'ptmarket.pt',
      tagline:
        'Plataforma Portuguesa de Comércio Local e Marketplaces Municipais — Segjar Soluções, Lda',
      logo: assets.logoDarkId,
      logoLight: assets.logoLightId,
      favicon: assets.faviconId,
      primaryColor: '#0F2A44',
      accentColor: '#0E9F6E',
      backgroundColor: '#FAFAFA',
      companyName: 'Segjar Soluções, Lda',
      nif: '506925544',
      email: 'comercial@ptmarket.pt',
      phone: '+351 220 000 000',
      address: 'Av. da República, 1336, s/loja 7, 4430-192 Vila Nova de Gaia',
      businessHours: 'Dias úteis, das 09:00 às 18:00',
      complaintsBookLabel: 'Livro de Reclamações Eletrónico',
      complaintsBookUrl: 'https://www.livroreclamacoes.pt/Inicio/',
      analyticsProvider: 'none',
      cookieBannerTitle: 'Privacidade e Cookies',
      cookieBannerText:
        'Utilizamos cookies estritamente necessários para garantir a segurança e o funcionamento da plataforma. Mediante a sua escolha, poderemos ativar medição estatística anónima.',
      socialLinks: [
        {
          platform: 'website',
          label: 'segjarsolucoes.pt',
          url: 'https://segjarsolucoes.pt',
        },
        {
          platform: 'website',
          label: 'ptsolucoes.pt',
          url: 'https://ptsolucoes.pt',
        },
        {
          platform: 'website',
          label: 'lojaportugal.pt',
          url: 'https://lojaportugal.pt',
        },
      ],
    },
  })

  await payload.updateGlobal({
    slug: 'header',
    data: {
      navItems: [
        { label: 'Soluções', href: '/#solucoes', openInNewTab: false },
        { label: 'Autarquias', href: '/autarquias', openInNewTab: false },
        { label: 'Lojistas', href: '/lojistas', openInNewTab: false },
        { label: 'Preços', href: '/#precos', openInNewTab: false },
        { label: 'Notícias', href: '/noticias', openInNewTab: false },
        { label: 'Contactos', href: '/#contactos', openInNewTab: false },
      ],
      secondaryLink: {
        label: 'Área de Gestão',
        href: 'https://admin.ptmarket.pt',
        openInNewTab: true,
      },
      ctaButton: {
        label: 'Pedir Demo',
        href: '/#contactos',
        openInNewTab: false,
      },
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      institutionalText:
        'O ptmarket.pt é a plataforma portuguesa de gestão simples e centralizada para portais municipais, Bairros Comerciais Digitais e comércio de proximidade em Portugal, detida e operada pela Segjar Soluções, Lda.',
      columns: [
        {
          title: 'Plataforma',
          links: [
            { label: 'Como Funciona', href: '/#solucoes', openInNewTab: false },
            { label: 'Para Autarquias e Associações', href: '/autarquias', openInNewTab: false },
            { label: 'Para Lojistas Independentes', href: '/lojistas', openInNewTab: false },
            { label: 'Preçário e Enquadramento CCP', href: '/#precos', openInNewTab: false },
            { label: 'Perguntas Frequentes', href: '/#faq', openInNewTab: false },
          ],
        },
        {
          title: 'Ecossistema Segjar',
          links: [
            { label: 'Loja Demo ao Vivo', href: 'https://demo.ptmarket.pt', openInNewTab: true },
            { label: 'Montra Nacional (lojaportugal.pt)', href: 'https://lojaportugal.pt', openInNewTab: true },
            { label: 'Painel Único de Gestão', href: 'https://admin.ptmarket.pt', openInNewTab: true },
            { label: 'Divisão TI (ptsolucoes.pt)', href: 'https://ptsolucoes.pt', openInNewTab: true },
            { label: 'Segjar Soluções (Holding)', href: 'https://segjarsolucoes.pt', openInNewTab: true },
          ],
        },
      ],
      badges: [
        {
          label: 'Pagamentos Diretos ao IBAN',
          sublabel: 'Eupago e Stripe · MB WAY, Multibanco e Cartão direto para a conta do lojista',
        },
        {
          label: 'Faturação Certificada AT',
          sublabel: 'Integração automática Moloni e InvoiceXpress (IVA e Art. 53.º)',
        },
        {
          label: 'Conformidade CCP e RGPD',
          sublabel: 'Ajuste Direto até 20.000 € no triénio · Alojamento Europeu',
        },
        {
          label: 'Cartão da Cidade & Transição',
          sublabel: 'Fidelização QR em loja física e apoio na transição de portais anteriores',
        },
      ],
      legalLinks: [
        { label: 'Política de Privacidade (RGPD)', href: '/politica-de-privacidade' },
        { label: 'Termos e Condições', href: '/termos-e-condicoes' },
        { label: 'Política de Cookies', href: '/politica-de-cookies' },
        { label: 'Notícias e Guias CCP', href: '/noticias' },
      ],
      showComplaintsBook: true,
      copyrightText:
        '© 2026 Segjar Soluções, Lda (NIPC 506925544). Todos os direitos reservados.',
    },
  })
}
