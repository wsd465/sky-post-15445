function islands(t){
 const shift=Math.round(Math.sin(t*Math.PI/100)*22);
 return [[0,250,374],[316,503,337],[595,802,364],[895+shift,1090+shift,320],[1180,1360,362],[1450,1660,320],[1750,2030,360],[475,579,229],[1090,1185,208]];
}
if(typeof module!=='undefined')module.exports=islands;
