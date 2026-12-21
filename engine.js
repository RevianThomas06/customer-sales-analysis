'use strict';
const Model = (()=>{
  const months=['January','February','March'];
  const groups=['Technology','Furniture','Office supplies'];
  // Allocate an exact dollar total across distinct orders, retaining integer amounts.
  function build(){
    const sales=[];
    let id=1000;
    const plans=[
      [240,96,360,[11000,9000,6000]],
      [220,77,400,[19000,15000,8000]],
      [200,60,440,[24000,18000,10000]]
    ];
    plans.forEach(([customers,returners,total,targets],m)=>{
      const date=day=>`2026-0${m+1}-${String(day).padStart(2,'0')}`;
      const month=[];
      for(let i=0;i<total;i++){
        const first=i<customers;
        const n=first?i:(i-customers)%returners;
        const day=first?1+n%12:15+Math.floor((i-customers)/returners)*3+n%3;
        month.push({customer:'C'+(m+1)+'-'+n,date:date(day),month:months[m],category:groups[i%3]});
      }
      groups.forEach((category,g)=>{
        const bucket=month.filter(r=>r.category===category);
        const spike=m===2&&g===0?[4,3,36,2,5]:[];
        let balance=targets[g]-spike.reduce((s,n)=>s+n*150,0);
        bucket.forEach((base,i)=>{
          const qty=spike[i]||1;
          const price=spike[i]?150:Math.floor(balance/(bucket.length-i));
          if(!spike[i]) balance-=price;
          const order=spike[i]?'A-'+(201+i):'Q-'+(++id);
          sales.push({...base,order,product:spike[i]?'Display kit':category+' assortment',
            qty,price,net:qty*price});
        });
      });
    });
    return sales.sort((a,b)=>a.date.localeCompare(b.date));
  }
  const orders=build();
  const total=rows=>rows.reduce((s,r)=>s+r.net,0);
  function cohorts(rows,asOf){
    const customers=new Map();
    for(const order of rows.filter(r=>r.date<=asOf).sort((a,b)=>a.date.localeCompare(b.date))){
      if(!customers.has(order.customer)) customers.set(order.customer,[]);
      customers.get(order.customer).push(order);
    }
    return months.map(month=>{
      const group=[...customers.values()].filter(visits=>visits[0].month===month);
      const full=group.filter(([first])=>Date.parse(asOf)-Date.parse(first.date)>=30*86400000);
      const repeat=full.filter(([first,again])=>again && Date.parse(again.date)-Date.parse(first.date)<=30*86400000);
      return {month,count:group.length,mature:full.length,returned:repeat.length};
    });
  }
  function csv(rows){
    const fields=Object.keys(orders[0]);
    return [fields.join(','),...rows.map(r=>fields.map(f=>'"'+String(r[f]).replaceAll('"','""')+'"').join(','))].join('\r\n');
  }
  return {orders,groups,months,total,cohorts,csv};
})();
if (typeof module !== 'undefined') module.exports = Model;
