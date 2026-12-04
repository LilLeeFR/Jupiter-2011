/** Reuses immutable render materials by a stable authored descriptor key. */
export class MaterialCache<T>{
 private readonly entries=new Map<string,T>();
 private hits=0;
 get(key:string,create:()=>T):T{
  const existing=this.entries.get(key);
  if(existing!==undefined){this.hits++;return existing;}
  const value=create();
  this.entries.set(key,value);
  return value;
 }
 get size():number{return this.entries.size;}
 get cacheHits():number{return this.hits;}
}
