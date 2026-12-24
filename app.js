'use strict';
const planned = 'https://jungatk-png.github.io/GoodAn/';
const live = location.protocol === 'https:' && location.hostname.endsWith('.github.io');
const shareURL = live ? new URL('./',location.href).href : planned;
const $ = id => document.getElementById(id);
if(live) {
 const repo = location.pathname.split('/')[1];
 const owner = location.hostname.split('.')[0];
 const base = 'https://github.com/'+owner+'/'+repo+'/releases/download/v1.0.7/';
 document.querySelectorAll('[data-apk],[data-guide]').forEach(a=>a.href=base+a.href.split('/').pop());
}
const qr=qrcode(0,'M');
qr.addData(shareURL);
qr.make();
const svg=qr.createSvgTag({cellSize:6,margin:24,scalable:true});
$('code').innerHTML=svg;
$('big').innerHTML=svg;
$('address').textContent=shareURL;
if(!live){
 $('qrTitle').textContent='휴대폰으로 열기 · 미리보기';
 $('qrNote').textContent='GitHub 게시 후 QR 코드를 이용할 수 있어요.';
}
$('code').addEventListener('click',e=>{e.preventDefault();$('qr').showModal()});
$('close').onclick=()=>$('qr').close();
const share=document.querySelector('.share');
const label=share.innerHTML;
share.onclick=async()=>{
 try{await navigator.clipboard.writeText(shareURL);share.textContent='주소를 복사했어요';setTimeout(()=>share.innerHTML=label,2000)}
 catch{$('qr').showModal()}
};
const views=[['home','번호 생성 메인 화면'],['training','학습 진행 화면'],['result','다섯 세트의 결과 예시']];
document.querySelectorAll('.tabs button').forEach((b,i,all)=>b.onclick=()=>{
 all.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 $('screen').src='assets/'+views[i][0]+'.png';
 $('screen').alt=views[i][1];
 $('screen').parentElement.classList.toggle('result',i===2);
});
