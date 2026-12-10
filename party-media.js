/* One mobile-first art direction for stills and video. Design coordinates are 540 × 960;
   the backing store for a story and the final video track are twice that size. */
(function () {
  'use strict';
  var D = window.DA3WA;
  var FONT = '"Baloo Bhaijaan 2", "Tajawal", system-ui, sans-serif';
  var LENGTH = 11, FPS = 30;
  var IMAGES = [
    {key:'story',label:'ستوري ٩:١٦',w:1080,h:1920},
    {key:'square',label:'مربع ١:١',w:1080,h:1080},
    {key:'countdown',label:'عداد',w:1080,h:1920},
    {key:'cover',label:'بانر',w:1200,h:630}
  ];
  function clamp(x) { return Math.max(0,Math.min(1,x)); }
  function ease(x) { return 1-Math.pow(1-clamp(x),3); }
  function box(c,x,y,w,h,r,fill,stroke,lw) {
    c.beginPath(); c.roundRect(x,y,w,h,r); c.fillStyle=fill;c.fill();
    if(stroke){c.lineWidth=lw || 2;c.strokeStyle=stroke;c.stroke();}
  }
  function txt(c,str,x,y,size,max,color,weight) {
    str=D.ar(str||''); c.fillStyle=color;c.direction='rtl';c.textAlign='center';c.textBaseline='middle';
    c.font=(weight || 800)+' '+size+'px '+FONT;
    var m=c.measureText(str).width;
    if(m>max) c.font=(weight || 800)+' '+Math.max(12,Math.floor(size*max/m))+'px '+FONT;
    c.fillText(str,x,y,max);
  }
  function photo(c,im,x,y,w,h,t) {
    c.save(); c.beginPath();c.rect(x,y,w,h);c.clip();
    if(im){var k=Math.max(w/im.width,h/im.height);c.drawImage(im,x+(w-im.width*k)/2,y+(h-im.height*k)/2,im.width*k,im.height*k);}
    else {box(c,x,y,w,h,0,t.block);txt(c,t.mark,x+w/2,y+h/2,Math.min(w,h)*.65,w-14,t.ink);}
    c.restore();
  }
  function paperCard(c,im,x,y,w,h,angle,t,label,progress) {
    c.save();c.translate(x,y+(1-progress)*65);c.rotate(angle+(1-progress)*.26);
    box(c,-w/2+6,-h/2+9,w,h,5,t.block);box(c,-w/2,-h/2,w,h,5,'#FFFDFA');
    photo(c,im,-w/2+10,-h/2+10,w-20,h-46,t);
    txt(c,label,0,h/2-18,18,w-28,t.ink);
    c.save();c.translate(w*.21,-h/2+2);c.rotate(-.19);c.globalAlpha=.89;box(c,-w*.16,-9,w*.32,18,1,t.pop);c.restore();
    c.restore();
  }
  function bg(c,w,h,t) {
    box(c,0,0,w,h,0,t.paper);c.save();c.globalAlpha=t.family==='paper'?.13:.16;c.strokeStyle=t.ink;c.fillStyle=t.ink;c.lineWidth=1.1;
    for(var y=0;y<=h+22;y+=22) for(var x=0;x<=w+22;x+=22) {
      var n=((x+y)/22)%2;
      if(t.pattern==='checker'){if(!n)c.fillRect(x,y,22,22);}
      else if(t.pattern==='grid'){c.strokeRect(x,y,22,22);}
      else if(t.pattern==='ruled'){if(!x)c.fillRect(0,y,w,1);}
      else if(t.pattern==='dots'){c.beginPath();c.arc(x,y,n?1.4:2,0,7);c.fill();}
      else if(t.pattern==='stars'){if(!n){c.fillRect(x-1,y-4,2,8);c.fillRect(x-4,y-1,8,2);}}
      else if(t.pattern==='leaves'){if(!n){c.beginPath();c.ellipse(x,y,7,2.8,-.6,0,7);c.fill();}}
      else if(t.pattern==='waves'){c.beginPath();c.arc(x,y,11,Math.PI,2*Math.PI);c.stroke();}
      else if(t.pattern==='orbits'){if(!n){c.beginPath();c.ellipse(x,y,10,5,-.6,0,7);c.stroke();}}
      else if(t.pattern==='beams'){c.beginPath();c.moveTo(x,y+22);c.lineTo(x+22,y);c.stroke();}
    }
    if(t.pattern==='rays'){c.beginPath();for(var j=0;j<22;j++){var a=j*Math.PI/11;c.moveTo(w*.54,h*.54);c.lineTo(w*.54+Math.cos(a)*h,h*.54+Math.sin(a)*h);}c.stroke();}
    c.restore();
  }
  function badge(c,label,x,y,w,t,fill) {
    box(c,x-w/2,y-19,w,38,t.family==='paper'?18:4,fill || t.pop,t.ink,2);
    txt(c,label,x,y+1,18,w-15,t.ink);
  }
  function facts(c,d,t,x,y,w,h,label) {
    box(c,x-w/2+4,y+6,w,h,t.family==='paper'?19:7,t.ink);
    box(c,x-w/2,y,w,h,t.family==='paper'?19:7,t.family==='paper'?'#FFFDF9':t.pop,t.ink,2);
    txt(c,label,x,y+h*.2,17,w-22,t.ink);
    txt(c,D.fmtDate(d.t),x,y+h*.47,26,w-26,t.ink);
    txt(c,D.fmtTime(d.t)+' · '+d.vn,x,y+h*.74,19,w-24,t.ink,700);
  }
  function shape(c,t,x,y,r,angle,color){c.save();c.translate(x,y);c.rotate(angle);box(c,-r,-r,r*2,r*2,t.family==='paper'?r:5,color,t.ink,2);txt(c,t.mark,0,0,r*1.25,r*1.55,t.ink);c.restore();}
  function portrait(c,d,t,ims,w,h,opts) {
    var paper=t.family==='paper', time=opts.anim?opts.seconds:6, sq=h<700;
    var settle=ease((time+.08)/.83), title=ease((time+.09)/.68), date=ease((time+.05)/.95);
    var v=t.variant, flip=(v%2===0?1:-1), yShift=sq?-5:0;
    var markTime=opts.anim?Math.sin(time*2.8)*.13:0;
    var label=opts.mode==='countdown'?(D.remaining(d.t).days ? 'باقي '+D.ar(D.remaining(d.t).days)+' يوم' : 'يوم الفرح'):'احفظوا التاريخ';
    if(paper&&!sq){
      badge(c,'دعوة فرح',270,68,148,t);
      c.save();c.translate(270,303);c.rotate(flip*.075);box(c,-197,-175,394,365,18,t.block);c.restore();
      paperCard(c,ims[1],v<2?102:430,350,143,169,flip*.26,t,'من الألبوم',settle);
      paperCard(c,ims[0],270,285,300,327,-flip*(.076+v*.014),t,d.kicker||'هنتجوز!',settle);
      shape(c,t,v<2?438:112,365,34,-flip*.25+markTime,t.pop);
      c.save();c.translate(0,(1-title)*23);
      txt(c,d.g+'  ◆  '+d.b,270,535,63,448,t.ink);c.restore();
      c.save();c.translate((1-date)*52,0);facts(c,d,t,270,606,410,139,label);c.restore();
      c.save();c.translate(270,835);c.rotate(flip*.025);
      box(c,-220,-49,440,98,15,t.block);txt(c,d.msg||'مستنيين نفرح معاكم',0,-7,22,397,t.ink,700);txt(c,d.closing||'مستنيينكم',0,24,24,381,t.ink);c.restore();
      shape(c,t,270,916,21,.15+markTime,t.pop);
    } else if(!paper&&!sq){
      box(c,0,0,540,104,0,t.ink);txt(c,t.mark+'  دعوة فرح  '+t.mark,270,56,34,476,t.pop);
      var dx=(1-title)*130*flip;
      c.save();c.translate(270+dx,229);c.rotate(-flip*.032);box(c,-215+7,-101+8,430,202,8,t.pop,t.ink,3);box(c,-215,-101,430,202,8,t.ink);
      txt(c,d.g,0,-45,79,367,t.pop);txt(c,d.b,0,51,79,367,t.pop);txt(c,'◆',0,4,19,31,t.block);c.restore();
      var sw=139, sy=369;
      for(var i=0;i<3;i++){
        var p=ease((time+.14-i*.10)/.85),x=51+i*149;
        c.save();c.translate(x+sw/2+(1-p)*(i===1?130:-130),sy+98+(i===1?-7:3));c.rotate((i-1)*.055);
        box(c,-sw/2+4,-98+6,sw,196,5,t.ink);box(c,-sw/2,-98,sw,196,5,t.block,t.ink,3);
        photo(c,ims[i],-sw/2+6,-92,sw-12,183,t);c.restore();
      }
      shape(c,t,v===1?98:444,335,24,flip*.24+markTime,t.block);
      c.save();c.translate((1-date)*98,0);facts(c,d,t,270,609,428,145,label);c.restore();
      box(c,0,801,540,159,0,t.ink);box(c,0,796,540,9,0,t.block);
      txt(c,d.closing||'مستنيين نفرح معاكم',270,856,38,464,t.pop);txt(c,d.msg||'أهلاً بأحلى ضيوف',270,905,19,464,'#FFFCF7',700);
    } else {
      badge(c,paper?'هنتجوز!':'دعوة فرح',270,41,147,t);
      if(paper)paperCard(c,ims[0],264,172,232,182,-flip*.08,t,'احفظوا التاريخ',1);
      else {box(c,62,76,416,174,6,t.ink);photo(c,ims[0],69,82,402,160,t);}
      shape(c,t,438,191,34,.12,t.pop);
      if(!paper)box(c,51,271,438,67,6,t.ink);
      txt(c,d.g+'  ◆  '+d.b,270,305+yShift,53,411,paper?t.ink:t.pop);
      facts(c,d,t,270,362,416,123,label);
      txt(c,d.closing||'مستنيينكم',270,514,22,400,t.ink);
    }
  }
  function frame(c,W,H,d,opts) {
    opts=opts||{};var t=D.design(d.d), w=540, h=H/W*w, ims=opts.ims||[];
    c.save();c.scale(W/w,W/w);bg(c,w,h,t);
    if(h<350){
      var paper=t.family==='paper';
      if(paper)paperCard(c,ims[0],124,h/2,182,208,t.variant%2?.09:-.09,t,'احفظوا التاريخ',1);
      else {box(c,30,33,181,h-65,6,t.ink);photo(c,ims[0],37,40,167,h-79,t);}
      badge(c,t.name,368,52,144,t);
      if(!paper)box(c,223,94,290,61,4,t.ink);
      txt(c,d.g+'  ◆  '+d.b,368,123,45,274,paper?t.ink:t.pop);facts(c,d,t,368,171,276,89,'احفظوا التاريخ');
    } else portrait(c,d,t,ims,w,h,opts);
    c.restore();
  }
  function load(src) {
    return new Promise(function(resolve){var im=new Image();var id=setTimeout(function(){resolve(null);},3500);im.crossOrigin='anonymous';im.onload=function(){clearTimeout(id);resolve(im);};im.onerror=function(){clearTimeout(id);resolve(null);};im.src=src;});
  }
  function assets(d) {
    var t=D.design(d.d), ps=d.ps||['c','g1','g2'], at=ps.join(',')==='c,g1,g2,g3,g4'?Math.max(0,ps.indexOf(t.photo)):0;
    var fonts=document.fonts ? Promise.race([Promise.all([document.fonts.load('800 50px '+FONT,'دعوة فرح ١٢'),document.fonts.load('700 23px '+FONT,'عمر ليلى')]),new Promise(function(res){setTimeout(res,3000);})]).catch(function(){}) : Promise.resolve();
    return Promise.all([fonts,Promise.all([0,1,2].map(function(i){return load(D.photoSrc(ps[(at+i)%ps.length]));}))]).then(function(r){return r[1];});
  }
  function canvas(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
  function makeImages(d){
    return assets(d).then(function(ims){return IMAGES.map(function(sp){var c=canvas(sp.w,sp.h);frame(c.getContext('2d'),sp.w,sp.h,d,{mode:sp.key,ims:ims});return Object.assign({},sp,{canvas:c,url:c.toDataURL('image/png')});});});
  }
  function pickMime(audio) {
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return '';
    var m=audio?['video/mp4;codecs=avc1.420028,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/mp4']:['video/mp4;codecs=avc1.420028','video/webm;codecs=vp9','video/webm;codecs=vp8','video/mp4'];
    return m.find(function(i){return MediaRecorder.isTypeSupported(i);}) || '';
  }
  function makeVideo(d,opts,onProgress){
    opts=opts||{};
    return assets(d).then(async function(ims){
      var c=canvas(1080,1920),ctx=c.getContext('2d',{alpha:false});
      var music=null;
      if(opts.audio!==false&&window.MUSIC){try{music=await window.MUSIC.videoTrack(d.d);}catch(e){/* Visual export is still available. */}}
      frame(ctx,1080,1920,d,{ims:ims,seconds:0,anim:true});
      var stream=c.captureStream(FPS), mime=pickMime(!!music);
      return new Promise(function(resolve,reject){
        var raf=0, timer=0, chunks=[], rec;
        function clean(){cancelAnimationFrame(raf);clearTimeout(timer);stream.getTracks().forEach(function(t){t.stop();});if(music)music.stop();}
        function fail(e){clean();reject(e instanceof Error?e:new Error('التسجيل ماقدرش يكمل.'));}
        try {
          if(!mime)throw new Error('جرّب الفيديو من إصدار حديث من كروم أو سفاري.');
          if(music)stream.addTrack(music.track);
          try{rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:14000000,audioBitsPerSecond:160000});}
          catch(e){mime=MediaRecorder.isTypeSupported('video/webm')?'video/webm':'video/mp4';rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:14000000});}
          rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data);};
          rec.onerror=fail;
          rec.onstop=function(){
            clean();var type=(rec.mimeType||mime).split(';')[0],blob=new Blob(chunks,{type:type});
            if(!blob.size){reject(new Error('ملف الفيديو طلع فاضي. جرّب مرة تانية.'));return;}
            resolve({blob:blob,ext:type==='video/mp4'?'mp4':'webm',mime:type,audio:!!music});
          };
          rec.start(500);var start=performance.now(),last=-1;
          function tick(now){
            try{var el=Math.min(LENGTH,(now-start)/1000), n=Math.floor(el*FPS);
              if(n!==last){frame(ctx,1080,1920,d,{ims:ims,seconds:el,anim:true});last=n;if(onProgress)onProgress(el/LENGTH);}
              if(el>=LENGTH){if(rec.state==='recording')rec.stop();}else raf=requestAnimationFrame(tick);
            }catch(e){fail(e);}
          }
          timer=setTimeout(function(){if(rec.state==='recording')rec.stop();},(LENGTH+1)*1000);
          raf=requestAnimationFrame(tick);
        }catch(e){fail(e);}
      });
    });
  }
  window.STUDIO={style:function(d){return D.design(d.d);},frame:frame,makeImages:makeImages,makeVideo:makeVideo,pickMime:pickMime,DURATION:LENGTH,IMAGES:IMAGES};
})();
