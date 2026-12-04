/** Conservative shadow-map eligibility for static box geometry. Keeps substantial structure as casters while excluding thin/decorative pieces. */
export function staticBoxCastsShadow(width:number,height:number,depth:number):boolean{
 if(!Number.isFinite(width)||!Number.isFinite(height)||!Number.isFinite(depth))return false;
 const dimensions=[Math.abs(width),Math.abs(height),Math.abs(depth)];
 const smallest=Math.min(...dimensions),largest=Math.max(...dimensions);
 const surfaceArea=2*(dimensions[0]*dimensions[1]+dimensions[0]*dimensions[2]+dimensions[1]*dimensions[2]);
 if(smallest<0.12||largest<0.75||surfaceArea<1.2)return false;
 return true;
}
