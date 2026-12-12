export function publicCatalog(source) {
 const entries = source.publicationEnabled === true ? source.entries.filter(e => e.publicationEnabled === true && e.status === 'published' && typeof e.canonicalUrl === 'string' && /^https:\/\//.test(e.canonicalUrl)).map(e => ({id:e.id,name:e.name,canonicalUrl:e.canonicalUrl,descriptions:e.descriptions||[],keywords:e.keywords||[],status:'published',publicationEnabled:true})) : [];
 return {schemaVersion:1,publicationEnabled:source.publicationEnabled===true,entries};
}
