const query='*[_id == "main-gallery"][0]{photos[]->{_id,title,featured,"url":image.asset->url,"dimensions":image.asset->metadata.dimensions}}';
try {
 const url=new URL('https://6h313hua.apicdn.sanity.io/v2026-12-05/data/query/production');
 url.searchParams.set('query',query);url.searchParams.set('perspective','published');
 const response=await fetch(url,{signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw new Error('Content request failed');
 const {result}=await response.json();
 if(!result||!Array.isArray(result.photos))throw new Error('Gallery unavailable');
 window.PHOTOS=result.photos.filter(p=>p?.url&&p.dimensions?.width&&p.dimensions?.height).map(p=>({id:p._id,title:p.title||'未命名',featured:!!p.featured,collection:p.featured?'精选作品':'摄影作品',width:p.dimensions.width,height:p.dimensions.height,src:p.url+'?w=2400&fit=max&auto=format',thumb:p.url+'?w=640&fit=max&auto=format'}));
}catch(error){console.warn('Using bundled gallery because content service is unavailable',error)}
if(window.PHOTOS?.length){await import('./app.js?v=sanity-1')}
else{document.querySelector('#loading').textContent='暂无已发布作品';document.querySelector('#total').textContent='0'}
