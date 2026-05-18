const FINANCE_TABLES={
  'CredWindow':{type:'fator',data:{3:.3892,4:.2995,5:.2458,6:.2101,7:.1847,8:.1657,9:.151,10:.1393,11:.1297,12:.1218,13:.1151,14:.1095,15:.1046}},
  'CFM 30 dias':{type:'fator',data:{3:.3751,4:.2862,5:.2329,6:.1973,7:.172,8:.1532,9:.1383,10:.1265,11:.117,12:.1089,13:.1023,14:.0965,15:.0915}},
  'CFM 60 dias':{type:'fator',data:{3:.391,4:.2986,5:.2433,6:.2063,7:.1801,8:.1602,9:.1461,10:.1339,11:.123,12:.1146,13:.1062,14:.0999,15:.0947}},
  'PagSeguro':{type:'percentual',data:{1:2.99,2:4.46,3:5.15,4:5.85,5:6.54,6:7.24,7:8.25,8:8.95,9:9.64,10:10.34,11:11.03,12:11.73,13:12.42,14:13.12,15:13.81,16:14.51,17:15.2,18:15.9,19:16.59,20:17.29,21:17.98}},
  'Safra':{type:'percentual',data:{1:3.9,2:5.33,3:6.41,4:7.49,5:8.57,6:9.65,7:11.13,8:12.21,9:13.29,10:14.37,11:15.45,12:16.53,13:17.61,14:18.69,15:19.77,16:20.85,17:21.93,18:23.01,19:24.09,20:25.17,21:26.25}}
};
function calculatePlan(value,installments,tableName){const table=FINANCE_TABLES[tableName];const factor=table?.data?.[installments];if(!factor)return null;let total,parcel;if(table.type==='fator'){parcel=value*factor;total=parcel*installments}else{total=value/(1-factor/100);parcel=total/installments}return{table:tableName,parcel,total,interest:total-value,pct:(total/value-1)*100}}
function comparePlans(value,installments){return Object.keys(FINANCE_TABLES).map(name=>calculatePlan(value,installments,name)).filter(Boolean).sort((a,b)=>a.total-b.total)}
