const TABLES = {
  "CredWindow": { type: "fator", data: {3:0.3892,4:0.2995,5:0.2458,6:0.2101,7:0.1847,8:0.1657,9:0.151,10:0.1393,11:0.1297,12:0.1218,13:0.1151,14:0.1095,15:0.1046} },
  "CFM 30 dias": { type: "fator", data: {3:0.3751,4:0.2862,5:0.2329,6:0.1973,7:0.172,8:0.1532,9:0.1383,10:0.1265,11:0.117,12:0.1089,13:0.1023,14:0.0965,15:0.0915} },
  "CFM 60 dias": { type: "fator", data: {3:0.391,4:0.2986,5:0.2433,6:0.2063,7:0.1801,8:0.1602,9:0.1461,10:0.1339,11:0.123,12:0.1146,13:0.1062,14:0.0999,15:0.0947} },
  "PagSeguro": { type: "percentual", data: {1:2.99,2:4.46,3:5.15,4:5.85,5:6.54,6:7.24,7:8.25,8:8.95,9:9.64,10:10.34,11:11.03,12:11.73,13:12.42,14:13.12,15:13.81,16:14.51,17:15.2,18:15.9,19:16.59,20:17.29,21:17.98} },
  "Safra": { type: "percentual", data: {1:3.9,2:5.33,3:6.41,4:7.49,5:8.57,6:9.65,7:11.13,8:12.21,9:13.29,10:14.37,11:15.45,12:16.53,13:17.61,14:18.69,15:19.77,16:20.85,17:21.93,18:23.01,19:24.09,20:25.17,21:26.25} }
};
function calculateTable(valor, parcelas, tableName) {
  const table = TABLES[tableName];
  const fator = table?.data?.[parcelas];
  if (!fator) return null;
  let total, parcela;
  if (table.type === 'fator') { parcela = valor * fator; total = parcela * parcelas; }
  else { total = valor / (1 - fator / 100); parcela = total / parcelas; }
  return { tableName, parcela, total, juros: total - valor, pctTotal: (total / valor - 1) * 100 };
}
function calculateAll(valor, parcelas) {
  return Object.keys(TABLES).map(n => calculateTable(valor, parcelas, n)).filter(Boolean).sort((a,b)=>a.total-b.total);
}
