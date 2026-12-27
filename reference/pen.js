function brush(node,height){
 const colors={},p=(x,y)=>cc.p(x,height-y);
 function c(v){return colors[v]??=cc.color(...v.match(/../g).map(s=>parseInt(s,16)),255)}
 function shape(a,v){const k=c(v);node.drawPoly(a.map(t=>p(...t)),k,0,k)}
 function box(x,y,w,h,v){shape([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],v)}
 function dot(x,y,r,v){node.drawDot(p(x,y),r,c(v))}
 function line(x,y,u,w,r,v){node.drawSegment(p(x,y),p(u,w),r,c(v))}
 return {shape,box,dot,line,clear:()=>node.clear()};
}
