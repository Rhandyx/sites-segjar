import type { Page } from '@/payload-types'
import type { SeededAssets } from '../assets'

export function buildHomePageData(assets: SeededAssets): Omit<Page, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    title: 'Início — Plataforma Portuguesa de Comércio Local e Marketplaces Municipais',
    slug: 'home',
    seo: {
      metaTitle: 'ptmarket.pt — Marketplaces Municipais e Comércio Local em Portugal',
      metaDescription:
        'O comércio local do seu concelho na montra de todo o país. Site próprio da autarquia, comissão 0% para lojas apoiadas, MB WAY direto ao IBAN e faturação AT.',
      ogImage: assets.ogImageId,
      noIndex: false,
    },
    layout: [
      {
        blockType: 'hero',
        anchorId: 'topo',
        eyebrow: 'Plataforma Portuguesa de Comércio Local · Segjar Soluções, Lda',
        title: 'O comércio local do seu concelho na montra de todo o país.',
        subtitle:
          'Infraestrutura rápida e simples para Câmaras Municipais, Juntas de Freguesia, Associações Comerciais e Lojistas. Pagamento único direto para a conta do lojista via MB WAY e Multibanco, faturação certificada AT automática e comissão 0% para lojas apoiadas.',
        primaryCta: {
          label: 'Agendar Demonstração',
          href: '/#contactos',
          openInNewTab: false,
        },
        secondaryCta: {
          label: 'Ver Loja Demo',
          href: 'https://demo.ptmarket.pt',
          openInNewTab: true,
        },
        trustPills: [
          { text: 'Zero dinheiro na conta da Câmara (pagamento direto ao IBAN)' },
          { text: 'Enquadrável em Ajuste Direto no triénio (Art. 113.º CCP)' },
          { text: 'Apoio na transição de portais municipais existentes' },
        ],
        showcaseBadge: 'Gestão Simples e Centralizada',
        showcaseTitle: 'Portal Próprio do Município + lojaportugal.pt',
        showcaseSubtitle:
          'Cada loja gere o catálogo uma única vez e vende no portal do concelho e na montra nacional sem duplicação de stock.',
        showcaseStats: [
          { value: '0%', label: 'Comissão c/ apoio ativo' },
          { value: '15s', label: 'Compra em várias lojas' },
          { value: '3', label: 'Modelos visuais municipais' },
        ],
      },
      {
        blockType: 'howItWorks',
        anchorId: 'solucoes',
        eyebrow: 'Como Funciona',
        title: 'O comércio da sua terra, com a força de uma montra nacional',
        subtitle:
          'Ao contrário de portais isolados que perdem visitas poucos meses após o lançamento, o ptmarket.pt junta a visibilidade de um grande portal português com a identidade própria de cada concelho ou freguesia.',
        steps: [
          {
            stepNumber: '01',
            badge: 'lojaportugal.pt',
            icon: 'globe',
            title: 'Montra Nacional',
            description:
              'Todas as lojas ativas ficam incluídas automaticamente no catálogo nacional lojaportugal.pt, onde cada comerciante escolhe entre levantamento em loja, entrega local ou envio nacional.',
            highlights: [
              { text: 'Maior alcance e visibilidade em todo o país' },
              { text: 'Pesquisa simples por concelho, freguesia, produto ou loja' },
              { text: 'Compra única em várias lojas com faturas separadas por vendedor' },
            ],
          },
          {
            stepNumber: '02',
            badge: 'Portal Próprio · Incluído',
            icon: 'building',
            title: 'Site Próprio da Autarquia',
            description:
              'Portal com endereço e imagem próprios do município (ex.: compreemconcelho.pt), onde aparecem apenas as lojas apoiadas, pronto para telemóvel como uma app — incluído sem custo adicional (0 €) no plano Câmara Municipal.',
            highlights: [
              { text: 'Escolha entre 3 modelos visuais: Bairro, Editorial ou Catálogo' },
              { text: 'Cartão da Cidade no telemóvel com leitura de QR Code em loja' },
              { text: 'Apoio na transição de plataformas anteriores' },
            ],
          },
          {
            stepNumber: '03',
            badge: 'Arranque Rápido',
            icon: 'award',
            title: 'Apoio Direto ao Comércio Local',
            description:
              'Solução prática para Juntas de Freguesia, Associações Comerciais ou Câmaras apoiarem os seus lojistas de imediato através de uma página dedicada em lojaportugal.pt.',
            highlights: [
              { text: 'Distintivo oficial da entidade visível em cada loja apoiada' },
              { text: 'Painel único de gestão simples para aprovar comerciantes' },
              { text: 'Ativação rápida sem necessidade de gerir infraestruturas web' },
            ],
          },
        ],
        architectureTitle: 'O comerciante gere tudo num só lugar e vende em vários canais',
        architectureSummary:
          'Produtos, preços, taxas de IVA e encomendas ficam num único painel simples. A isenção de comissão aplica-se automaticamente a todas as vendas da loja enquanto tiver apoio ativo, independentemente do portal onde o cliente compra.',
        architectureImage: assets.architectureId,
      },
      {
        blockType: 'commissionHighlight',
        anchorId: 'autarquias',
        eyebrow: 'Incentivo Direto à Economia Local',
        title: 'Lojas apoiadas pela Câmara, Junta ou Associação pagam 0% de comissão em qualquer venda',
        subtitle:
          'Quando uma entidade subscreve um apoio local, as lojas aderentes do seu território deixam de pagar comissão à plataforma — tanto no site próprio da autarquia como na montra nacional lojaportugal.pt.',
        oldRate: '8%',
        newRate: '0%',
        rateCaption: 'Aplicável em todos os canais enquanto existir pelo menos 1 apoio ativo',
        highlights: [
          {
            icon: 'layers',
            title: 'Apoio Acumulável',
            description:
              'Câmara, Junta e Associação podem apoiar a mesma loja em simultâneo, cada entidade com a sua vigência independente.',
          },
          {
            icon: 'barChart',
            title: 'Relatórios Rigorosos e Sem Duplicações',
            description:
              'Mesmo quando várias entidades apoiam a mesma loja, o volume de negócios real é apurado por entidade sem inflacionar nem duplicar vendas.',
          },
          {
            icon: 'percent',
            title: 'O Dinheiro Vai Direto ao Lojista',
            description:
              'Os pagamentos são liquidados automaticamente para o IBAN de cada comerciante. A Câmara ou Junta nunca recebe nem gere verbas de vendas.',
          },
        ],
        comparisonRows: [
          {
            feature: 'Comissão por venda (até 20.000 €/mês)',
            independentValue: '8% (ou 0% em subscrição)',
            sponsoredValue: '0% de comissão da plataforma (e 0 €/mês)',
          },
          {
            feature: 'Presença na montra nacional lojaportugal.pt',
            independentValue: 'Incluída automaticamente',
            sponsoredValue: 'Incluída + Distintivo Oficial',
          },
          {
            feature: 'Presença no site próprio da Câmara',
            independentValue: 'Não incluída',
            sponsoredValue: 'Incluída e destacada',
          },
          {
            feature: 'Acompanhamento e relatório autárquico',
            independentValue: '—',
            sponsoredValue: 'Relatório rigoroso sem duplicações',
          },
        ],
        cta: {
          label: 'Solicitar Simulação para o Concelho',
          href: '/#contactos',
        },
      },
      {
        blockType: 'pricing',
        anchorId: 'precos',
        eyebrow: 'Preçário Transparente',
        title: 'Soluções desenhadas para Entidades Públicas e Lojistas',
        subtitle:
          'Valores indicativos sem IVA, estruturados para total clareza orçamental e enquadramento direto no Código dos Contratos Públicos.',
        tabs: [
          {
            tabId: 'entidades-publicas',
            tabLabel: 'Para Entidades Públicas',
            tabDescription:
              'Preço único transparente para Câmaras Municipais, Juntas de Freguesia e Associações Locais: o site próprio da autarquia (3 modelos visuais e pronto para telemóvel como uma app) está incluído como opção a 0 €, sem qualquer custo adicional.',
            plans: [
              {
                name: 'Juntas de Freguesia / Associações Locais',
                badge: 'Preço Único · Com ou Sem Site Próprio',
                highlighted: false,
                price: '750 € – 1.500 € instalação e arranque',
                pricePeriod: '+ 1.200 € – 1.800 €/ano (+ IVA)',
                description:
                  'Solução de menor escala para Juntas de Freguesia ou Associações Comerciais locais apoiarem os comerciantes da sua zona com 0% de comissão — preço único igual com ou sem site próprio da autarquia.',
                features: [
                  { text: 'Opção Site Próprio da Autarquia incluída a 0 € (mesmo preço com ou sem domínio)', included: true },
                  { text: 'Página e filtro próprio em lojaportugal.pt', included: true },
                  { text: 'Distintivo oficial da entidade visível em todas as lojas apoiadas', included: true },
                  { text: '0% de comissão para os estabelecimentos apoiados', included: true },
                  { text: 'Painel único de gestão simples para aprovar adesões', included: true },
                  { text: 'Relatórios rigorosos sem duplicações', included: true },
                ],
                legalNote: 'Preço único igual com ou sem site próprio — decisão e ativação ágil para escala local.',
                ctaLabel: 'Pedir Proposta Junta / Associação',
                ctaHref: '/#contactos',
              },
              {
                name: 'Câmara Municipal',
                badge: 'Preço Único · Site Próprio 0 € Incluído',
                highlighted: true,
                price: '12.500 € – 14.500 € (Ano 1)',
                pricePeriod: 'Renovação Ano 2+: 2.700 € – 3.600 €/ano (+ IVA)',
                description:
                  'Plano único para Câmaras Municipais, quer optem por apoio direto com distintivo oficial em lojaportugal.pt ou por site próprio do município. A opção de site próprio da autarquia (3 modelos visuais, pronto para telemóvel como uma app) está incluída a 0 € sem custo adicional.',
                features: [
                  { text: 'Opção Site Próprio do Município (3 modelos visuais + pronto para telemóvel como uma app) incluída a 0 €', included: true },
                  { text: 'Presença e distintivo oficial do município em lojaportugal.pt', included: true },
                  { text: '0% de comissão para todas as lojas apoiadas pelo concelho', included: true },
                  { text: 'MB WAY e Multibanco direto ao IBAN + faturação Moloni/InvoiceXpress e Cartão da Cidade QR', included: true },
                  { text: 'Apoio na transição de lojas e catálogos existentes + 12 meses de suporte', included: true },
                  { text: 'Opção adicional App Nativa iOS/Android (+3.000 € + 600 €/ano)', included: true },
                ],
                legalNote:
                  'Enquadrável em Ajuste Direto nos termos do Art. 113.º do CCP (até 20.000 € + IVA no triénio) ou por Consulta Prévia até 75.000 €.',
                ctaLabel: 'Agendar Demonstração Municipal',
                ctaHref: '/#contactos',
              },
            ],
          },
          {
            tabId: 'lojistas',
            tabLabel: 'Para Lojistas',
            tabDescription:
              'Para lojas sem apoio autárquico ativo, escolha entre pagar apenas por venda (Plano Comissão) ou subscrição fixa com 0% de comissão em todos os escalões. Se a sua Câmara ou Junta aderir, a comissão passa automaticamente a 0% sem mensalidade.',
            plans: [
              {
                name: 'Plano Comissão',
                badge: 'Sem Mensalidade Fixa',
                highlighted: false,
                price: '0 €/mês + 8%',
                pricePeriod: '6% apenas sobre o excedente acima de 20.000 €/mês',
                description:
                  'Comece a vender em todo o país sem custos fixos mensais. Paga apenas quando vende e passa a 0% se tiver apoio autárquico.',
                features: [
                  { text: '0 € de adesão e 0 € de mensalidade fixa', included: true },
                  { text: '8% por venda até 20.000 €/mês de faturação na plataforma', included: true },
                  { text: '6% marginais apenas no volume acima de 20.000 €/mês', included: true },
                  { text: 'Presença garantida em lojaportugal.pt', included: true },
                  { text: 'Recebimento direto ao IBAN via MB WAY e Multibanco', included: true },
                ],
                legalNote:
                  'Escalões marginais sem saltos bruscos. Passa a 0% automaticamente com apoio ativo.',
                ctaLabel: 'Criar Loja em lojaportugal.pt',
                ctaHref: 'https://lojaportugal.pt/criar-loja',
              },
              {
                name: 'Plano Subscrição (0% Comissão)',
                badge: '0% Comissão em Todos os Escalões',
                highlighted: true,
                price: 'Desde 5 €/mês',
                pricePeriod: '0% de comissão · Mensalidade fixa ajustada à faturação mensal',
                description:
                  'Ideal para lojas com volume regular que pretendem 0% de comissão em todos os escalões e previsibilidade total de custos conforme a faturação mensal.',
                features: [
                  { text: 'Até 1.000 €/mês: 5 €/mês', included: true },
                  { text: 'Até 5.000 €/mês: 10 €/mês', included: true },
                  { text: 'Até 10.000 €/mês: 50 €/mês', included: true },
                  { text: 'Até 25.000 €/mês: 100 €/mês', included: true },
                  { text: 'Até 50.000 €/mês: 175 €/mês', included: true },
                  { text: 'Até 100.000 €/mês: 300 €/mês', included: true },
                  { text: 'Acima de 100.000 €/mês: 500 €/mês (ou plano Enterprise à medida)', included: true },
                ],
                legalNote:
                  '0% de comissão em todos os escalões, sem taxas sobre vendas. Com apoio da Câmara ou Junta, a loja beneficia automaticamente de 0% de comissão sem mensalidade.',
                ctaLabel: 'Criar Loja e Escolher Escalão',
                ctaHref: 'https://lojaportugal.pt/criar-loja',
              },
            ],
          },
        ],
        footnote:
          'Todos os valores indicados acrescem IVA à taxa legal em vigor. Para municípios que pretendam contratação conjunta de App Nativa iOS/Android ou integrações avançadas, o enquadramento pode ser realizado por Consulta Prévia até 75.000 € (+ IVA).',
      },
      {
        blockType: 'benefitsGrid',
        anchorId: 'conformidade',
        eyebrow: 'Segurança e Conformidade Portugal',
        title: 'Concebido de raiz para a realidade fiscal, jurídica e técnica portuguesa',
        subtitle:
          'Resolvemos os três bloqueios crónicos que fazem falhar os portais comerciais genéricos: divisão automática de pagamentos, faturação certificada pela AT e entregas por várias lojas.',
        columns: '3',
        variant: 'tinted',
        items: [
          {
            icon: 'creditCard',
            badge: 'Eupago / Stripe',
            title: 'Pagamentos Diretos ao IBAN',
            description:
              'O consumidor faz um único pagamento por MB WAY, Referência Multibanco ou Cartão, mesmo comprando em 3 lojas distintas. Os valores são distribuídos automaticamente e transferidos direto para o IBAN de cada comerciante.',
          },
          {
            icon: 'fileCheck',
            badge: 'Moloni / InvoiceXpress',
            title: 'Faturação Certificada AT Automática',
            description:
              'Cada loja emite automaticamente a sua fatura certificada pela Autoridade Tributária. Suporta múltiplas taxas de IVA (6%, 13%, 23%) e comerciantes isentos ao abrigo do Art. 53.º do CIVA na mesma compra.',
          },
          {
            icon: 'lock',
            badge: 'RGPD & Auditoria',
            title: 'Auditoria Imutável e Alojamento Europeu',
            description:
              'Registo seguro de aprovações, apoios, transações e relatórios sem duplicações — preparado para auditorias de fundos europeus (Bairros Comerciais Digitais) e total conformidade RGPD.',
          },
          {
            icon: 'qrCode',
            badge: 'Comércio Local',
            title: 'Cartão da Cidade (Telemóvel + QR Code)',
            description:
              'Fidelização digital sem obrigar o cliente a instalar aplicações pesadas: o munícipe acumula vantagens online e apresenta o QR Code no balcão da loja física para estimular compras recorrentes no concelho.',
          },
          {
            icon: 'landmark',
            badge: 'CCP Portugal',
            title: 'Enquadramento Legal e Propriedade Clara',
            description:
              'Contrato de licenciamento transparente, com respeito rigoroso pela regra do limite trienal do Ajuste Direto (Art. 113.º CCP) e dados 100% na titularidade da entidade e dos lojistas.',
          },
          {
            icon: 'zap',
            badge: 'Transição Rápida',
            title: 'Substituição de Plataformas Anteriores',
            description:
              'Tecnologia moderna com carregamento imediato no telemóvel. Se o município tem uma plataforma anterior lenta ou difícil de manter, prestamos apoio na transição das lojas e catálogos existentes.',
          },
        ],
      },
      {
        blockType: 'testimonials',
        anchorId: 'confianca',
        eyebrow: 'Desempenho e Cenários de Aplicação',
        title: 'Preparado para escala municipal, associativa e ibérica',
        subtitle:
          'Da freguesia urbana ao município com centenas de estabelecimentos ou projetos transfronteiriços PT+ES.',
        metrics: [
          { value: '10x', label: 'Mais rápido face a portais antigos isolados' },
          { value: '100%', label: 'Liquidação direta ao IBAN sem tesouraria na Câmara' },
          { value: '3', label: 'Modelos visuais prontos (Bairro, Editorial, Catálogo)' },
          { value: 'PT + ES', label: 'Preparado para comércio ibérico' },
        ],
        items: [
          {
            tag: 'Bairro Comercial Digital · Câmara Municipal',
            quote:
              'Em 15 minutos ao vivo no telemóvel vê-se a diferença: colocar três produtos de três lojas com taxas de IVA distintas, pagar numa só operação MB WAY e ver cada loja receber direto no seu IBAN com fatura automática.',
            authorName: 'Cenário Autárquico',
            authorRole: 'Vereação de Desenvolvimento Económico',
            entity: 'Municípios com Bairros Comerciais Digitais',
          },
          {
            tag: 'Proximidade · Junta e Associação Comercial',
            quote:
              'O apoio direto ao comércio local permite à Junta de Freguesia ou Associação apoiar os comerciantes da zona em poucas semanas, atribuindo distintivo oficial e comissão 0% sem gerir servidores.',
            authorName: 'Cenário Associativo',
            authorRole: 'Direção Executiva',
            entity: 'Associações Comerciais e Juntas de Freguesia',
          },
          {
            tag: 'Comércio Tradicional · Lojista Local',
            quote:
              'Não tenho de manter dois stocks nem pagar plataformas separadas. Carrego os produtos uma vez, vendo no site do meu concelho e em lojaportugal.pt, com as guias e faturas AT emitidas automaticamente.',
            authorName: 'Cenário de Retalho Local',
            authorRole: 'Gerente de Estabelecimento',
            entity: 'Comércio Tradicional e Produtores Locais',
          },
        ],
      },
      {
        blockType: 'faq',
        anchorId: 'faq',
        eyebrow: 'Perguntas Frequentes',
        title: 'Esclarecimentos para Autarquias, Associações e Lojistas',
        subtitle:
          'Respostas diretas sobre prazos, enquadramento legal no CCP, fiscalidade portuguesa e funcionamento prático.',
        enableCategoryFilter: true,
        items: [
          {
            category: 'autarquias',
            question: 'Quanto tempo demora a implementação do marketplace municipal?',
            answer:
              'Para o plano de Juntas de Freguesia ou Associações Locais em lojaportugal.pt (ou se a Câmara optar por iniciar apenas com distintivo oficial na montra nacional), a ativação decorre em 1 a 2 semanas. Quando a Câmara Municipal ativa o Site Próprio da Autarquia (incluído a 0 € no plano municipal), com escolha do modelo visual e formação aos comerciantes, o portal fica operacional em 3 a 4 semanas.',
          },
          {
            category: 'autarquias',
            question: 'Como funciona o enquadramento em Ajuste Direto e a regra do limite trienal (Art. 113.º do CCP)?',
            answer:
              'O limite legal do Ajuste Direto geral para aquisição de serviços é de 20.000 € (+ IVA) acumulados por entidade adjudicante num período de 3 anos económicos. Estruturamos o plano único Câmara Municipal (com opção de site próprio da autarquia incluída a 0 €) em 14.500 € no Ano 1 + 2.700 € no Ano 2 + 2.700 € no Ano 3, totalizando 19.900 € (+ IVA) no triénio — 100% conforme a lei sem exigir concurso público. Para projetos mais vastos com App Nativa, pode optar por Consulta Prévia até 75.000 €.',
          },
          {
            category: 'autarquias',
            question: 'A quem pertencem os dados das lojas, clientes e encomendas?',
            answer:
              'Os dados comerciais, listas de produtos, registos de encomendas e dados dos estabelecimentos pertencem integralmente aos respetivos lojistas e à entidade contratante, em estrita conformidade com o RGPD e com exportação aberta a qualquer momento. O contrato incide exclusivamente sobre o licenciamento não exclusivo da plataforma ptmarket.pt, propriedade da Segjar Soluções, Lda.',
          },
          {
            category: 'autarquias',
            question: 'O dinheiro das vendas passa pela conta bancária da Câmara Municipal ou Junta?',
            answer:
              'Não. Quando um consumidor efetua uma compra, o valor correspondente a cada estabelecimento é encaminhado diretamente para o IBAN do respetivo lojista (via Eupago e Stripe). A entidade pública nunca atua como intermediária financeira nem tem trabalho de tesouraria.',
          },
          {
            category: 'autarquias',
            question: 'É possível combinar apoios da Câmara Municipal e da Junta de Freguesia sem duplicar relatórios?',
            answer:
              'Sim. O sistema suporta apoio conjunto entre várias entidades com vigências independentes. Uma loja pode ser apoiada simultaneamente pela Câmara, pela Junta de Freguesia e pela Associação Comercial. A comissão da loja mantém-se em 0% e o painel de gestão apresenta relatórios rigorosos sem duplicar o volume de vendas.',
          },
          {
            category: 'autarquias',
            question: 'Já temos um portal municipal antigo de um projeto anterior. É possível migrar?',
            answer:
              'Sim. Prestamos apoio na transição das lojas e catálogos a partir de plataformas anteriores para o ptmarket.pt, permitindo aproveitar o trabalho já realizado nos Bairros Comerciais Digitais e cumprir metas perante auditores.',
          },
          {
            category: 'lojistas',
            question: 'Como funciona o IVA e a isenção pelo Artigo 53.º do CIVA na mesma compra?',
            answer:
              'Numa mesma compra, o consumidor pode adicionar um produto sujeito a IVA de 23%, um bem alimentar a 6% e um artigo de um produtor artesanal isento ao abrigo do Art. 53.º do CIVA. Cada lojista configura o seu enquadramento fiscal e a integração Moloni ou InvoiceXpress emite automaticamente as faturas corretas e certificadas pela AT para cada vendedor.',
          },
          {
            category: 'lojistas',
            question: 'O que acontece após o primeiro ano ou se um apoio autárquico terminar?',
            answer:
              'Para entidades públicas, a renovação anual a partir do Ano 2 (2.700 € a 3.600 €/ano) cobre alojamento europeu, cópias de segurança diárias, atualizações legais e suporte técnico. Caso um apoio específico expire e não seja renovado, a loja continua ativa em lojaportugal.pt sem perder histórico, transitando para o Plano Comissão (8% / 6% marginal) ou Subscrição desde 5 €/mês.',
          },
        ],
      },
      {
        blockType: 'ctaBanner',
        eyebrow: 'Demonstração Prática · Sem Apresentações Genéricas',
        title: 'Veja a compra em várias lojas e o Cartão da Cidade ao vivo em 15 minutos',
        description:
          'Experimente o município fictício de demonstração em demo.ptmarket.pt ou agende uma sessão guiada com a equipa da Segjar Soluções, Lda.',
        theme: 'navy',
        primaryCta: {
          label: 'Agendar Demonstração',
          href: '/#contactos',
          openInNewTab: false,
        },
        secondaryCta: {
          label: 'Abrir demo.ptmarket.pt',
          href: 'https://demo.ptmarket.pt',
          openInNewTab: true,
        },
      },
      {
        blockType: 'contactForm',
        anchorId: 'contactos',
        eyebrow: 'Fale Connosco',
        title: 'Agende uma demonstração ou peça enquadramento para a sua entidade',
        description:
          'Indique o seu perfil e o contexto do seu território ou loja. Preparamos uma simulação personalizada com valores trienais CCP, estimativa de poupança em comissões e demonstração ao vivo.',
        highlights: [
          { text: 'Demonstração prática de 15 minutos com pagamento MB WAY real ao IBAN' },
          { text: 'Minuta de enquadramento CCP (Ajuste Direto ou Consulta Prévia)' },
          { text: 'Avaliação de transição a partir de plataformas anteriores existentes' },
          { text: 'Resposta garantida em 1 dia útil pela equipa em Vila Nova de Gaia' },
        ],
        formTitle: 'Pedido de Demonstração ou Contacto Comercial',
        submitLabel: 'Submeter Pedido',
        rgpdLabel:
          'Li e aceito a Política de Privacidade (RGPD) e autorizo a Segjar Soluções, Lda a contactar-me para responder a este pedido.',
        successTitle: 'Pedido registado com sucesso',
        successMessage:
          'Obrigado pelo seu contacto. A equipa comercial da Segjar Soluções / ptmarket.pt analisará o seu pedido e responderá brevemente.',
      },
    ],
  }
}
