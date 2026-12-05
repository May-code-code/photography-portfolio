import {defineField, defineType, defineArrayMember} from 'sanity'

export const schemaTypes = [
  defineType({
    name: 'photograph', title: '摄影作品', type: 'document',
    fields: [
      defineField({name: 'legacyId', title: '迁移标识', type: 'string', readOnly: true}),
      defineField({name: 'title', title: '照片名称', type: 'string', validation: r => r.required()}),
      defineField({name: 'image', title: '照片', type: 'image', options: {hotspot: true}, validation: r => r.required()}),
      defineField({name: 'alt', title: '照片描述', type: 'string'}),
      defineField({name: 'featured', title: '精选作品', type: 'boolean', initialValue: false}),
      defineField({name: 'originalTitle', title: '原始文件名', type: 'string', readOnly: true}),
    ],
    preview: {select: {title: 'title', media: 'image'}},
  }),
  defineType({
    name: 'gallery', title: '照片带管理', type: 'document',
    fields: [
      defineField({name: 'title', title: '相册名称', type: 'string', initialValue: '摄影长廊'}),
      defineField({name: 'photos', title: '展示照片（拖动调整顺序，移除可下架）', type: 'array',
        of: [defineArrayMember({type: 'reference', to: [{type: 'photograph'}]})], validation: r => r.unique()}),
    ],
  }),
]
