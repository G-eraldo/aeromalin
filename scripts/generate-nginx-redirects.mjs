import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { buildNginxAffiliateRedirects } from '../shared/utils/nginxRedirects.ts'

const outputDir = resolve(process.cwd(), '.output')
mkdirSync(outputDir, { recursive: true })

const targetPath = resolve(outputDir, 'affiliates.nginx.conf')
writeFileSync(targetPath, buildNginxAffiliateRedirects(), 'utf8')
console.info(`[AeroMalin] Nginx affiliate redirects generated at ${targetPath}`)
