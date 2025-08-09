export type Purpose='独身'|'既婚'|'友達'|'結婚相手'|'お付き合い相手'|'共存したい'
export type UserDoc={ uid:string, displayName?:string, age?:number, gender?:string, location?:string,
  photos?:string[], purpose?:Purpose[], valueTags?:string[],
  typeVector?:{e:number,i:number,n:number,s:number,f:number,t:number,j:number,p:number},
  calculatedType?:string, is18Plus?:boolean, createdAt?:number, lastActiveAt?:number }
