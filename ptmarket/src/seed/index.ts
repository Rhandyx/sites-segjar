import 'dotenv/config'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { seedAssets } from './assets'
import { seedGlobals } from './content/globals'
import { buildHomePageData } from './content/homePage'
import { buildInternalPages } from './content/internalPages'
import { buildInitialPosts } from './content/posts'

async function runSeed() {
  console.log('▶ A iniciar seed automático do ptmarket.pt...')
  const payload = await getPayload({ config: configPromise })

  // 1. Utilizador Administrador Inicial (idempotente)
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@ptmarket.pt').trim()
  const adminPassword = process.env.ADMIN_PASSWORD || 'PtMarket2026!Admin'

  const existingUsers = await payload.find({
    collection: 'users',
    where: {
      email: {
        equals: adminEmail,
      },
    },
    limit: 1,
  })

  if (existingUsers.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: {
        name: 'Administrador ptmarket.pt',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      },
    })
    console.log(`✔ Utilizador administrador criado: ${adminEmail}`)
  } else {
    console.log(`ℹ Utilizador administrador já existe (${adminEmail}), a manter.`)
  }

  // 2. Assets SVG profissionais
  const assets = await seedAssets(payload)
  console.log('✔ Ficheiros multimédia SVG garantidos.')

  // 3. Globals (SiteSettings, Header, Footer)
  await seedGlobals(payload, assets)
  console.log('✔ Globals (SiteSettings, Header e Footer) atualizados.')

  // 4. Páginas (Homepage + Páginas Internas e Legais)
  const allPages = [buildHomePageData(assets), ...buildInternalPages(assets)]
  for (const pageData of allPages) {
    const existing = await payload.find({
      collection: 'pages',
      where: {
        slug: {
          equals: pageData.slug,
        },
      },
      limit: 1,
    })

    if (existing.docs[0]) {
      await payload.update({
        collection: 'pages',
        id: existing.docs[0].id,
        data: pageData as never,
      })
      console.log(`✔ Página atualizada: /${pageData.slug === 'home' ? '' : pageData.slug}`)
    } else {
      await payload.create({
        collection: 'pages',
        data: pageData as never,
      })
      console.log(`✔ Página criada: /${pageData.slug === 'home' ? '' : pageData.slug}`)
    }
  }

  // 5. Artigos Iniciais de Blog (2 artigos)
  const posts = buildInitialPosts(assets)
  for (const postData of posts) {
    const existing = await payload.find({
      collection: 'posts',
      where: {
        slug: {
          equals: postData.slug,
        },
      },
      limit: 1,
    })

    if (existing.docs[0]) {
      await payload.update({
        collection: 'posts',
        id: existing.docs[0].id,
        data: postData as never,
      })
      console.log(`✔ Artigo atualizado: /noticias/${postData.slug}`)
    } else {
      await payload.create({
        collection: 'posts',
        data: postData as never,
      })
      console.log(`✔ Artigo criado: /noticias/${postData.slug}`)
    }
  }

  console.log('✅ Seed completo concluído com sucesso!')
  await payload.destroy()
}

try {
  await runSeed()
} catch (err) {
  console.error('❌ Erro ao executar o seed:', err)
  process.exit(1)
}

