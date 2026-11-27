import type { Post } from '@/payload-types'
import type { SeededAssets } from '../assets'
import { bulletList, h2, lexicalDoc, p, pRuns, quote } from '../lexical'

type PostInput = Omit<Post, 'id' | 'createdAt' | 'updatedAt'>

export function buildInitialPosts(assets: SeededAssets): PostInput[] {
  return [
    {
      title:
        'Marketplace Municipal por Ajuste Direto: como respeitar o limite trienal do Art. 113.º do CCP e modernizar Bairros Comerciais Digitais',
      slug: 'marketplace-municipal-ajuste-direto-artigo-113-ccp',
      status: 'published',
      category: 'legislacao-ccp',
      publishedAt: '2026-11-20T09:00:00.000Z',
      readingTime: 6,
      authorName: 'Equipa Jurídica ptmarket.pt',
      authorRole: 'Segjar Soluções, Lda',
      coverImage: assets.postCcpCoverId,
      excerpt:
        'Guia prático para vereadores, juristas municipais e associações comerciais estruturarem a contratação de um marketplace concelhio em 3 anos abaixo de 20.000 € + IVA — ou substituírem portais municipais existentes.',
      seo: {
        metaTitle: 'Ajuste Direto CCP para Marketplaces Municipais | ptmarket.pt',
        metaDescription:
          'Aprenda a estruturar um marketplace municipal conforme o Artigo 113.º do Código dos Contratos Públicos e a modernizar Bairros Comerciais Digitais.',
        ogImage: assets.postCcpCoverId,
      },
      content: lexicalDoc([
        p(
          'Um dos principais entraves que atrasa a modernização digital do comércio local nas Câmaras Municipais e Juntas de Freguesia não é a falta de vontade política, mas sim a dúvida sobre o enquadramento no Código dos Contratos Públicos (CCP).',
        ),
        h2('A regra do limite trienal (Artigo 113.º do CCP)'),
        p(
          'Nos termos do CCP português, o Ajuste Direto geral para aquisição de serviços tem o limite de 20.000,00 € (+ IVA). Contudo, o Artigo 113.º impõe que não sejam adjudicados à mesma entidade, no período de três anos económicos (ano corrente e dois anteriores), contratos da mesma natureza cujo somatório ultrapasse esse teto.',
        ),
        pRuns([
          { text: 'Para garantir total segurança jurídica durante todo o ciclo de 3 anos, a ' },
          { text: 'Segjar Soluções, Lda', bold: true },
          {
            text: ' desenhou o pacote de Site Próprio do Município com uma estrutura trienal previsível:',
          },
        ]),
        bulletList([
          'Ano 1 (Instalação e arranque, 1 dos 3 modelos visuais, integrações bancárias/AT, formação e 12 meses de licença): 14.500,00 € + IVA.',
          'Ano 2 (Renovação anual, alojamento europeu, cópias de segurança e suporte técnico): 2.700,00 € + IVA (225 €/mês).',
          'Ano 3 (Renovação anual, alojamento e atualizações legais): 2.700,00 € + IVA (225 €/mês).',
        ]),
        quote(
          'Total acumulado no triénio: 19.900,00 € + IVA — rigorosamente dentro do limite legal de 20.000 € sem obrigar a concurso público demorado.',
        ),
        h2('Quando optar pela Consulta Prévia (até 75.000 €)'),
        p(
          'Nos municípios de maior dimensão ou que pretendam incluir desde o primeiro dia a opção adicional de App Nativa iOS & Android (publicada nas lojas institucionais da própria Câmara por +3.000 € instalação e arranque + 600 €/ano), a Consulta Prévia com convite a 3 entidades permite elevar o teto até 75.000 € (+ IVA).',
        ),
        h2('Transição de portais municipais existentes'),
        p(
          'Dezenas de municípios e associações comerciais lançaram Bairros Comerciais Digitais em plataformas anteriores que hoje sofrem com lentidão em telemóvel, dificuldade em emitir faturas AT por múltiplos vendedores e ausência de pagamento direto limpo. Perante os auditores dos fundos europeus, a entidade tem o dever de manter o projeto ativo e funcional.',
        ),
        p(
          'No ptmarket.pt, prestamos apoio na transição das lojas e catálogos existentes para que a autarquia substitua uma plataforma lenta por uma solução rápida e fiável em poucas semanas.',
        ),
      ]),
    },
    {
      title:
        'Comissão 0% no comércio local: como o apoio conjunto entre Câmara, Junta e Associação evita duplicações e elimina dinheiro na conta da autarquia',
      slug: 'comissao-zero-co-patrocinio-split-mbway-autarquias',
      status: 'published',
      category: 'autarquias',
      publishedAt: '2026-11-24T10:30:00.000Z',
      readingTime: 5,
      authorName: 'Equipa de Produto ptmarket.pt',
      authorRole: 'Gestão Centralizada e Pagamentos',
      coverImage: assets.postCommissionCoverId,
      excerpt:
        'Entenda porque a comissão no ptmarket.pt depende do apoio à loja e não do portal onde ocorre a venda, como várias entidades podem apoiar o mesmo lojista e como o MB WAY direto ao IBAN protege a tesouraria pública.',
      seo: {
        metaTitle: 'Comissão 0% e Apoio Conjunto Municipal no Comércio Local | ptmarket.pt',
        metaDescription:
          'Descubra como funciona o modelo de comissão 0%, o apoio conjunto entre Câmara, Junta e Associação e o pagamento direto para a conta do lojista.',
        ogImage: assets.postCommissionCoverId,
      },
      content: lexicalDoc([
        p(
          'Quando uma Câmara Municipal, uma Junta de Freguesia ou uma Associação Comercial decide apoiar a transição digital do comércio tradicional, surgem sempre duas preocupações imediatas: como evitar que o dinheiro das vendas transite pelas contas públicas e como medir o impacto real sem distorções estatísticas.',
        ),
        h2('A comissão segue o apoio à loja — nunca o endereço do site'),
        p(
          'No ecossistema ptmarket.pt, todas as lojas ativas ficam incluídas automaticamente na montra nacional lojaportugal.pt. Quando uma loja não tem apoio ativo, escolhe entre o Plano Comissão (0 €/mês + 8% até 20.000 €/mês; 6% marginais no excedente) ou a Subscrição de 0% de comissão a partir de 5 €/mês.',
        ),
        pRuns([
          {
            text: 'Contudo, assim que a Câmara, a Junta ou a Associação ativa um apoio sobre essa loja, ',
          },
          { text: 'a comissão passa automaticamente de 8% para 0%', bold: true },
          {
            text: ' — quer o cliente compre no site próprio da autarquia, quer encontre o produto na pesquisa nacional de lojaportugal.pt.',
          },
        ]),
        h2('Apoio conjunto e relatórios rigorosos sem duplicações'),
        p(
          'Muitas vezes, uma mercearia ou livraria local situa-se numa freguesia que lançou um programa próprio de apoio e, ao mesmo tempo, num concelho com estratégia municipal ou associação comercial ativa. A nossa solução suporta apoio conjunto com vigências independentes:',
        ),
        bulletList([
          'Cada entidade aprova e gere as suas adesões num painel único de gestão simples.',
          'Se o apoio da Junta terminar, mas o da Câmara continuar válido, a loja mantém 0% sem interrupção.',
          'Nos relatórios consolidados de execução financeira, o volume de negócios real é apurado por entidade sem duplicar resultados.',
        ]),
        h2('MB WAY direto ao IBAN e Faturação AT na mesma compra'),
        p(
          'Imagine um cliente a comprar fruta biológica a 6% de IVA, um livro a 6%, vestuário a 23% e uma peça artesanal de um produtor isento ao abrigo do Artigo 53.º do CIVA. Tudo numa única compra rápida de 15 segundos com MB WAY ou Multibanco.',
        ),
        p(
          'O pagamento direto para a conta do lojista (via Eupago ou Stripe) envia de imediato a respetiva quota-parte para o IBAN de cada comerciante e dispara as faturas certificadas correspondentes via Moloni ou InvoiceXpress — sem nunca tocar na conta bancária da Câmara ou da Junta.',
        ),
      ]),
    },
  ]
}
