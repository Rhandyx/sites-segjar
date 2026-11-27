import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { pt } from '@payloadcms/translations/languages/pt'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { ContactSubmissions } from './collections/ContactSubmissions'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Users } from './collections/Users'
import { Footer } from './globals/Footer'
import { Header } from './globals/Header'
import { SiteSettings } from './globals/SiteSettings'
import { ptPTOverrides } from './i18n/ptPT'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseProvider = (process.env.DATABASE_PROVIDER || 'sqlite').toLowerCase()
const databaseUri =
  process.env.DATABASE_URI || process.env.DATABASE_URL || 'file:./data/ptmarket.db'

if (databaseProvider !== 'postgres' && databaseUri.startsWith('file:')) {
  const filePath = databaseUri.replace(/^file:/, '')
  const resolvedDir = path.dirname(path.resolve(process.cwd(), filePath))
  if (!fs.existsSync(resolvedDir)) {
    fs.mkdirSync(resolvedDir, { recursive: true })
  }
}

export default buildConfig({
  admin: {
    user: Users.slug,
    dateFormat: 'dd/MM/yyyy HH:mm',
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' — Painel ptmarket.pt',
    },
  },
  i18n: {
    fallbackLanguage: 'pt',
    supportedLanguages: {
      pt,
    },
    translations: {
      pt: ptPTOverrides,
    },
  },
  collections: [Pages, Posts, Media, ContactSubmissions, Users],
  globals: [SiteSettings, Header, Footer],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'ptmarket-build-placeholder-secret',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db:
    databaseProvider === 'postgres'
      ? postgresAdapter({
          pool: {
            connectionString: databaseUri,
          },
          push: process.env.PAYLOAD_DB_PUSH === 'true',
        })
      : sqliteAdapter({
          client: {
            url: databaseUri,
            authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
          },
          push: false,
          prodMigrations: migrations,
        }),
  sharp,
  plugins: [],
})
