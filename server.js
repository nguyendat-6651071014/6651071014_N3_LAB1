const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = __dirname;
const DB = path.join(ROOT, 'store-data.json');
const PORT = Number(process.env.PORT || 3000);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};
function seedProducts(){ const sandbox={window:{}}; vm.runInNewContext(fs.readFileSync(path.join(ROOT,'Scripts/data.js'),'utf8'),sandbox); const d=sandbox.window.CameraProData; return [...d.cameras,...d.lenses,...d.accessories].map(p=>({id:p.id,name:p.model,price:p.price,stock:p.stock,condition:p.condition||'New'})); }
function readDB(){ if(!fs.existsSync(DB)){const initial={products:seedProducts(),orders:[]};fs.writeFileSync(DB,JSON.stringify(initial,null,2));return initial;} return JSON.parse(fs.readFileSync(DB,'utf8')); }
function writeDB(db){fs.writeFileSync(DB,JSON.stringify(db,null,2));}
function send(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':'*'});res.end(JSON.stringify(data));}
function body(req){return new Promise((resolve,reject)=>{let raw='';req.on('data',c=>raw+=c);req.on('end',()=>{try{resolve(JSON.parse(raw||'{}'));}catch(e){reject(e);}});});}
const server=http.createServer(async(req,res)=>{
 if(req.method==='OPTIONS'){res.writeHead(204,{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'});return res.end();}
 const url=new URL(req.url,'http://localhost');
 try{
  if(url.pathname==='/api/products'&&req.method==='GET'){const db=readDB();return send(res,200,{products:db.products});}
  if(url.pathname==='/api/orders'&&req.method==='GET'){const db=readDB();return send(res,200,{orders:db.orders});}
  if(url.pathname==='/api/checkout'&&req.method==='POST'){
   const input=await body(req);const {customer,items,payment}=input;
   if(!customer||!customer.name||!/^[-+0-9 .]{9,16}$/.test(customer.phone||'')||!customer.address||!Array.isArray(items)||!items.length)return send(res,400,{error:'Thông tin khách hàng hoặc giỏ hàng chưa hợp lệ.'});
   const db=readDB();let total=0;const orderItems=[];
   for(const row of items){const p=db.products.find(x=>x.id===row.id);const qty=Number(row.qty);if(!p||!Number.isInteger(qty)||qty<1)return send(res,400,{error:'Sản phẩm hoặc số lượng không hợp lệ.'});if(p.stock<qty)return send(res,409,{error:`${p.name} chỉ còn ${p.stock} sản phẩm.`});orderItems.push({id:p.id,name:p.name,qty,price:p.price});total+=p.price*qty;}
   for(const row of orderItems)db.products.find(p=>p.id===row.id).stock-=row.qty;
   const order={code:'CRB-'+Date.now().toString(36).toUpperCase(),customer:{name:String(customer.name).slice(0,80),phone:String(customer.phone).slice(0,16),email:String(customer.email||'').slice(0,120),address:String(customer.address).slice(0,250)},payment:payment==='bank'?'Chuyển khoản sau khi xác nhận':'Thanh toán khi nhận hàng (COD)',items:orderItems,total,status:'Mới tiếp nhận',createdAt:new Date().toISOString()};db.orders.unshift(order);writeDB(db);return send(res,201,{order,products:db.products});
  }
  let file=path.join(ROOT,decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));if(!file.startsWith(ROOT)){res.writeHead(403);return res.end('Forbidden');}if(!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(res);
 }catch(e){send(res,500,{error:'Lỗi máy chủ: '+e.message});}
});
server.listen(PORT,()=>console.log(`Camera của riêng bạn đang chạy tại http://localhost:${PORT}`));
