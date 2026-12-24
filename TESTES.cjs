/* Testes de regressão das funções reais, sem DOM, rede ou Firebase. Node.js >=18 */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1]);
const slice=(a,b)=>{const x=html.indexOf(a),y=html.indexOf(b,x+1);assert(x>=0&&y>x);return html.slice(x,y);};
const utils=slice('  const eur =','  const HUES =').replace(/const hoje = .*?;\s*\n/,"const hoje = () => '2026-12-24';\n");
const core=slice('  const cartaoOf =','  // lista "a pagar"');
const scope=slice('  const profName=','  function v7Order');
const budgets=slice('  const PER_TXT =','  // fração do mês');
const setup=`
const cfg={contas:[{nome:'Banco',inicial:1000,perfil:'Pessoal'},{nome:'MRC',inicial:9999,perfil:'MRC'},{nome:'Poupança',inicial:200,perfil:'Pessoal'}],cartoes:[{nome:'Visa',conta:'Banco',fecho:25,vencimento:10}],recorrentes:[{id:'r',inicio:'2026-12',dia:28,tipo:'despesa',conta:'Banco',valor:40,categoria:'Casa'},{id:'r2',inicio:'2026-12',dia:27,tipo:'despesa',cartao:'Visa',valor:20,categoria:'Casa'}],objetivos:[],despesa:[{nome:'Casa',orcamento:500}],receita:[]};
const initial=[
{id:'a',tipo:'receita',data:'2026-12-24',valor:600,conta:'Banco',pago:true,categoria:'Salário'},
{id:'b',tipo:'despesa',data:'2026-12-24',valor:100,conta:'Banco',pago:true,categoria:'Casa'},
{id:'c',tipo:'despesa',data:'2026-12-29',valor:150,conta:'Banco',pago:false,categoria:'Casa'},
{id:'d',tipo:'despesa',data:'2027-02-07',valor:200,conta:'Banco',pago:false,categoria:'Casa'},
{id:'e',tipo:'receita',data:'2026-12-24',valor:800,conta:'MRC',pago:true,categoria:'Salário'},
{id:'f',tipo:'despesa',data:'2026-12-20',valor:90,cartao:'Visa',pago:true,categoria:'Casa'},
{id:'g',tipo:'transferencia',data:'2026-12-24',valor:50,conta:'Banco',destino:'Poupança',pago:true},
{id:'h',tipo:'despesa',data:'2026-12-23',valor:25,conta:'Banco',pago:false,categoria:'Casa'},
{id:'i',tipo:'receita',data:'2026-12-29',valor:400,conta:'Banco',pago:false,categoria:'Salário'},
{id:'j',tipo:'despesa',data:'2026-12-29',valor:999,conta:'MRC',pago:false,categoria:'Casa'},
{id:'k',tipo:'despesa',data:'2026-12-29',valor:10,conta:'Banco',pago:false,skip:true,categoria:'Casa'},
{id:'l',tipo:'despesa',data:'2026-12-29',valor:60,conta:'Banco',pago:false,tags:['MRC'],categoria:'Casa'}];
const allMovs=()=>structuredClone(initial),tagsDe=m=>m.tags||[],descLinha=m=>({t1:m.descricao||m.categoria||m.tipo});let v7Archive=false;
`;
const cases=`
assert.equal(viewSaldo(),1700);
assert.equal(saldoConta('Banco'),1450);
assert.equal(saldoConta('Poupança'),250);
assert.equal(viewAccounts().length,2);
assert.equal(viewItems('2026-12').some(m=>m.id==='e'||m.id==='j'||m.id==='l'),false);
let f=forecast7(7); assert.equal(f.out,215);assert.equal(f.project,1485);assert.equal(f.income,400);
f=forecast7(15);assert.equal(f.out,215);
f=forecast7(30);assert.equal(f.out,305);assert.equal(f.project,1395);
f=forecast7(60);assert.equal(f.out,565);assert.equal(f.project,1135);
f=forecast7(90);assert.equal(f.out,625);assert.equal(f.project,1075);
assert.equal(orcLinhas('2026-12',1)[0].g,190);
assert.equal(orcLinhas('2026-12',1)[0].o,500);
const before=JSON.stringify(initial);forecast7(90);viewSaldo();assert.equal(JSON.stringify(initial),before);
v7Archive=true;assert.equal(viewSaldo(),12499);assert.equal(viewAccounts().length,3);assert.equal(viewItems('2026-12').some(m=>m.id==='e'),true);
console.log('PASS: sintaxe, saldo, transferências, cinco horizontes, atraso, receitas futuras, recorrências, faturas, orçamento, arquivo e dados intactos.');
`;
new Function('assert',utils+setup+core+scope+budgets+cases)(assert);

// Verifica modo de teste versus produção executando o bootstrap efetivo.
const boot=html.match(/<script>([\s\S]*?)<\/script>/)[1];
for(const [href,expected] of [
 ['https://exemplo.invalid/despesas-pro/',false],
 ['https://exemplo.invalid/despesas-pro/?teste=1',true],
 ['http://exemplo.invalid/despesas-pro/',true],
 ['http://localhost:8000/',true],
 ['https://localhost:8000/',true],
 ['file:///tmp/index.html',true]
]){
 const w={}; const storage={getItem:()=>null};const doc={documentElement:{setAttribute(){}},querySelector:()=>({setAttribute(){}})};
 new Function('window','location','localStorage','document','matchMedia',boot)(w,new URL(href),storage,doc,()=>({matches:false}));
 assert.equal(w.__v7Test,expected,href);
}
assert(html.includes("const KEY = TEST ? 'personalFinance.v7.test' : 'gestorDespesas.v1';"));
assert(html.includes("if (!TEST) iniciarFirebase();"));
console.log('PASS: produção HTTPS, teste explícito, teste local/HTTP, chaves financeiras isoladas.');

// Verifica automatização real pelo dia de vencimento e repetição sem duplicação.
const autoSetup=`
let calls=0;
const cfg={contas:[{nome:'Banco',inicial:1000}],cartoes:[{nome:'Visa',fecho:25,vencimento:10}],recorrentes:[
{id:'auto',inicio:'2026-12',dia:10,tipo:'despesa',conta:'Banco',auto:true,valor:50,categoria:'Casa'},
{id:'manual',inicio:'2026-12',dia:15,tipo:'despesa',conta:'Banco',valor:30,categoria:'Casa'},
{id:'future',inicio:'2026-12',dia:25,tipo:'despesa',conta:'Banco',auto:true,valor:100,categoria:'Casa'},
{id:'card',inicio:'2026-12',dia:20,tipo:'despesa',cartao:'Visa',valor:25,categoria:'Casa'},
{id:'paid',inicio:'2026-12',dia:24,tipo:'despesa',conta:'Banco',auto:true,valor:20,categoria:'Casa'},
{id:'skip',inicio:'2026-12',dia:10,tipo:'despesa',conta:'Banco',auto:true,valor:100,categoria:'Casa'},
{id:'quarter',inicio:'2026-10',dia:1,cada:3,tipo:'despesa',conta:'Banco',auto:true,valor:5,categoria:'Casa'}],objetivos:[]};
const S={movimentos:{p:{data:'2026-12-24',tipo:'despesa',conta:'Banco',valor:20,pago:false,recorrenteId:'paid',recMes:'2026-12'},sk:{data:'2026-12-10',tipo:'despesa',valor:100,recorrenteId:'skip',recMes:'2026-12',skip:true}}};
const allMovs=()=>Object.entries(S.movimentos).map(([id,m])=>({...m,id}));
const putMov=(id,m)=>{S.movimentos[id]=m;};const save=()=>calls++;
`;
const autoCases=`
autoCartao();
assert.equal(S.movimentos.auto_auto_2026_12,undefined);
assert.equal(S.movimentos['auto_auto_2026-12'].pago,true);
assert.equal(S.movimentos['auto_card_2026-12'].pago,true);
assert.equal(S.movimentos.p.pago,true);
assert.equal(S.movimentos['auto_manual_2026-12'],undefined);
assert.equal(S.movimentos['auto_future_2026-12'],undefined);
assert.equal(S.movimentos['auto_skip_2026-12'],undefined);
assert.equal(S.movimentos['auto_quarter_2026-10'].pago,true);
assert.equal(S.movimentos['auto_quarter_2026-12'],undefined);
assert.equal(saldoConta('Banco'),925);
const before=JSON.stringify(S.movimentos);autoCartao();autoCartao();
assert.equal(JSON.stringify(S.movimentos),before);assert.equal(calls,1);
assert(virtuais('2026-12').some(m=>m.recorrenteId==='manual'));
console.log('PASS: automatização mensal, trimestral, cartão, datas futuras, despesas manuais, ocorrências ignoradas e ausência de duplicados.');
`;
new Function('assert',utils+autoSetup+core+autoCases)(assert);
