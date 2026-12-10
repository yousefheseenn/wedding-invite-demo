/* Creates a standalone HTML file. Nothing here publishes or authenticates to GitHub. */
window.INVITE_EXPORT = (function () {
  'use strict';
  var D=window.DA3WA, key='da3wa.export-slugs.v1';
  var conventional={عمر:'omar',ليلى:'layla',ليلي:'layla',محمد:'mohamed',أحمد:'ahmed',احمد:'ahmed',محمود:'mahmoud',علي:'ali',يوسف:'yousef',مريم:'mariam',نور:'nour',سارة:'sara',ساره:'sara',هنا:'hana',منة:'menna',ياسمين:'yasmin',آية:'aya',اية:'aya',فاطمة:'fatma',مصطفى:'mostafa',عبدالله:'abdallah',كريم:'karim',ملك:'malak',ندى:'nada',أسماء:'asmaa',اسماء:'asmaa',خالد:'khaled',رامي:'ramy',آدم:'adam',ادم:'adam',آلاء:'alaa',شهد:'shahd',ريم:'reem',هبة:'heba',هبه:'heba',حسن:'hassan',حسين:'hussein',عائشة:'aisha',باسم:'basem',أميرة:'amira',اميره:'amira',مروان:'marwan',شيماء:'shaimaa',لينا:'lina',ليان:'layan'};
  var letters={ا:'a',أ:'a',إ:'i',آ:'a',ب:'b',ت:'t',ث:'th',ج:'g',ح:'h',خ:'kh',د:'d',ذ:'z',ر:'r',ز:'z',س:'s',ش:'sh',ص:'s',ض:'d',ط:'t',ظ:'z',ع:'a',غ:'gh',ف:'f',ق:'q',ك:'k',ل:'l',م:'m',ن:'n',ه:'h',و:'w',ي:'y',ى:'a',ة:'a',ؤ:'o',ئ:'y',ء:'a'};
  function clean(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'');}
  function latin(s){return s.normalize('NFKC').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g,'').trim().split(/\s+/).map(function(part){return conventional[part] || Array.from(part).map(function(x){return letters[x] || x;}).join('');}).join('-');}
  function suggest(g,b){return clean(latin(g)+'-'+latin(b))||'farah';}
  function local(){try{return JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){return {};}}
  function random(){return String(100+crypto.getRandomValues(new Uint16Array(1))[0]%900);}
  async function exists(url){var r=await fetch(url,{method:'HEAD',cache:'no-store'});if(r.status===404)return false;if(r.ok)return true;throw new Error('ماقدرناش نتأكد إذا العنوان مستخدم. جرّب تاني قبل ما تستبدل ملف.');}
  function dataURI(blob){return new Promise(function(ok,bad){var reader=new FileReader();reader.onload=function(){ok(reader.result);};reader.onerror=bad;reader.readAsDataURL(blob);});}
  async function get(url,binary){var r=await fetch(url,{signal:AbortSignal.timeout(8500)});if(!r.ok)throw new Error('ماقدرناش نحمّل كل ملفات الدعوة. جرّب تاني.');return binary?dataURI(await r.blob()):r.text();}
  function json(s){return JSON.stringify(s).replace(/</g,'\\u003c');}
  function replaceExact(s,expr,value){if(!expr.test(s))throw new Error('نسخة ملفات الدعوة مش متطابقة. حدّث الصفحة وجرّب تاني.');return s.replace(expr,function(){return value;});}
  function script(text){return '<script>\n'+text.replace(/<\/script/gi,'<\\/script')+'\n</script>';}
  function style(text){return '<style>\n'+text+'\n</style>';}
  async function make(d,provided,update){
    var saved=local(), slug=clean(provided)||suggest(d.g,d.b), base=slug.slice(0,55), attempt=0;
    var site=new URL('./',location.href), link=function(id){return new URL('d/'+id+'/',site);};
    if(update && !saved[slug] && !await exists(link(slug)))throw new Error('العنوان ده لسه مش منشور. شيل علامة التحديث لو دي دعوة جديدة.');
    if(!update){while(saved[slug]||await exists(link(slug))){if(++attempt>9)throw new Error('جرّب اسم رابط مختلف.');slug=base+'-'+random();}}
    var files=['invite.html?v=3','invite.css?v=1','collection.css?v=3','core.js?v=3','collection.js?v=3','extra.js?v=1','invite.js?v=3'];
    var ads=await Promise.all(files.map(function(f){return get(new URL(f,site));}));
    var used={};
    await Promise.all(Array.from(new Set(d.ps)).map(async function(code){
      try {
        var src=new URL(D.photoSrc(code),site);
        var uri=await get(src,true);
        if(!/^data:image\/(?:jpeg|png|gif|webp|avif);/i.test(uri))throw new Error('not an image');
        used[code]=uri;
      }catch(e){throw new Error('صورة ما قدرتش تدخل في ملف الدعوة. استخدم رابط مباشر لصورة يسمح بالتحميل من الموقع، أو جرّب صورة تانية.');}
    }));
    var h=ads[0].replace(/<link rel="icon"[^>]*>/,'');
    h=replaceExact(h,/<link rel="stylesheet" href="invite\.css\?v=1">/,style(ads[1]));
    h=replaceExact(h,/<link rel="stylesheet" href="collection\.css\?v=3">/,style(ads[2]));
    var inline='<script type="application/json" id="invite-data">'+json(d)+'</script>\n<script type="application/json" id="invite-photos">'+json(used)+'</script>\n';
    h=replaceExact(h,/<script src="core\.js\?v=3"><\/script>/,inline+script(ads[3]));
    h=replaceExact(h,/<script src="collection\.js\?v=3"><\/script>/,script(ads[4]));
    h=replaceExact(h,/<script src="extra\.js\?v=1"><\/script>/,d.showMusic===false?'':script(ads[5]));
    h=replaceExact(h,/<script src="invite\.js\?v=3"><\/script>/,script(ads[6]));
    h=h.replace('<title>دعوة فرح</title>',function(){return '<title>'+D.esc('دعوة فرح '+d.g+' و '+d.b)+'</title>';});
    var url=URL.createObjectURL(new Blob([h],{type:'text/html;charset=utf-8'}));
    var a=document.createElement('a');a.href=url;a.download='index.html';document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url);},20000);
    saved[slug]=true;try{localStorage.setItem(key,JSON.stringify(saved));}catch(e){}
    return {slug:slug,path:'d/'+slug+'/index.html',url:link(slug).href};
  }
  return {suggest:suggest,make:make};
})();
