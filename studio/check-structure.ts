import {createStructureBuilder} from 'sanity/structure'
import {readFileSync} from 'node:fs'
const text=readFileSync('sanity.config.ts','utf8')
const expr=text.match(/structure: (S => S\.list\(\)[\s\S]*?\]\))/)?.[1]
if(!expr)throw Error('Structure resolver not found')
const types={gallery:{name:'gallery',title:'照片带管理',type:{name:'document'}},photograph:{name:'photograph',title:'摄影作品',type:{name:'document'}}}
const source={schema:{get:(name)=>types[name],getTypeNames:()=>Object.keys(types)},templates:[],document:{},projectId:'6h313hua',dataset:'production'}
const S=createStructureBuilder({source:source as any,perspectiveStack:['published']})
const resolver=new Function('return ('+expr+')')()
const node=resolver(S).serialize()
if(node.id!=='photography-root'||node.items.length!==2)throw Error('Invalid root')
console.log('PASS: Sanity serialized the root and both menu entries without missing-ID errors')
