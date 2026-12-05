import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
if (!projectId) throw new Error('请先配置 SANITY_STUDIO_PROJECT_ID')

export default defineConfig({
  name: 'photography', title: 'AFTERIMAGE · 照片管理',
  projectId, dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool({structure: S => S.list().id('photography-root').title('作品管理').items([
    S.listItem().id('gallery-settings').title('照片带与展示顺序').child(S.document().id('gallery-editor').schemaType('gallery').documentId('main-gallery')),
    S.documentTypeListItem('photograph').title('全部摄影作品'),
  ])})],
  schema: {types: schemaTypes},
})
