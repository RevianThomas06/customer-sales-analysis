'use strict';
let month='Quarter',asOf='2026-04-30',selected='A-203';
const money=n=>'$'+n.toLocaleString('en-US',{maximumFractionDigits:2});
const filter=()=>Model.orders.filter(r=>month==='Quarter'||r.month===month);
function render(){
  if(page===0){
    const rows=filter(),sales=Model.total(rows);
    const byGroup=Model.groups.map(g=>[g,Model.total(rows.filter(r=>r.category===g))]);
    const monthly=Model.months.map(m=>[m.slice(0,3),Model.total(Model.orders.filter(r=>r.month===m))/1000]);
    show('Product performance','Review net sales for the first quarter of 2026.',
      metrics([['Net sales',money(sales),month],['Orders',rows.length.toLocaleString('en-US'),'Across three categories'],
        ['Sales per order',money(sales/rows.length),'Net sales ÷ orders']])+
      pair(panel('Monthly sales · $ thousands',chart(monthly,'Q1 in thousands of dollars')+
        '<p>The chart keeps all three months visible for comparison.</p>'),
      panel('Category contribution',bars(byGroup.map(([name,n])=>[name,n,money(n)]))+
        '<p>Technology accounts for '+(byGroup[0][1]*100/sales).toFixed(1)+'% of this selection.</p>'+
        actions(button('Export orders ↓','csv'),go('Inspect March',2)))),
      choose('Order period','month',['Quarter',...Model.months],month));
  }else if(page===1){
    const cohorts=Model.cohorts(Model.orders,asOf);
    const sum=key=>cohorts.reduce((s,c)=>s+c[key],0);
    show('Returning customers','A repeat purchase must occur within 30 days of the first order.',
      pair(panel('First purchase cohorts',table(['Month','Customers','Eligible','Returned','Rate'],cohorts.map(c=>
        [c.month,c.count,c.mature,c.returned,c.mature?(c.returned*100/c.mature).toFixed(1)+'%':'Pending']))+
        '<p>Only customers with all 30 days observed enter the rate. Change the cutoff to see the effect on March.</p>'),
      panel('Quarter to date',row('Eligible',sum('mature'))+row('Returned',sum('returned'))+
        row('Repeat rate',pill((sum('returned')*100/sum('mature')).toFixed(1)+'%'))+
        row('Still observing',sum('count')-sum('mature'))),'wide'),
      choose('Observed through','asOf',['2026-03-31','2026-04-30'],asOf));
  }else{
    const kits=Model.orders.filter(r=>r.product==='Display kit');
    const detail=kits.find(r=>r.order===selected);
    const total=Model.total(kits);
    show('Investigate a sales spike','March · Select any display kit order to isolate its contribution.',
      pair(panel('Display kit orders',table(['Order','Units','Price','Net sales'],kits.map(r=>[
        button(r.order,'pick',selected===r.order?'primary':'',r.order),r.qty,money(r.price),money(r.net)]))+
        row('All five purchases',money(total))),
      panel('Order '+selected,metricsFor(detail,total)+
        '<p>Each kit sold at the same price. The difference comes from order size.</p>'+actions(go('Back to products',0))),'wide'));
  }
}
function metricsFor(d,total){
  return row('Units purchased',d.qty)+row('Share of kit sales',pill(Math.round(d.net*100/total)+'%'))+
    row('Remaining sales',money(total-d.net));
}
function act(action,value){
  if(action==='pick'){selected=value;render();}
  if(action==='csv'){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([Model.csv(filter())],{type:'text/csv'}));
    a.download='orders-'+month+'.csv';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
}
document.addEventListener('change',e=>{
  if(e.target.name==='month') month=e.target.value;
  if(e.target.name==='asOf') asOf=e.target.value;
  render();
});

render();
