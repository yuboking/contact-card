const $=s=>document.querySelector(s);
let clearToast;
function say(msg){$('#toast').textContent=msg;clearTimeout(clearToast);clearToast=setTimeout(()=>$('#toast').textContent='',3000)}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('.tel').textContent);say('电话号码已复制')}catch{const r=document.createRange();r.selectNodeContents($('.tel'));const s=getSelection();s.removeAllRanges();s.addRange(r);say('请选择复制，或长按号码复制')}};
const topic=new URLSearchParams(location.search).get('case');
const form=$('#compose'), phone=$('#phone'), message=$('#text'), result=$('#result'), send=form.querySelector('button');
form.oninput=()=>{result.textContent='';$('#count').textContent=message.value.length+' / 500';phone.setCustomValidity('');message.setCustomValidity('')};
if(topic&&topic.length<=28&&!message.value){message.value='想咨询「'+topic+'」相关业务：';form.oninput()}
form.onsubmit=async e=>{
  e.preventDefault();if(send.disabled)return;
  const digits=phone.value.replace(/[\s()（）-]/g,'').replace(/^\+86/,'');
  if(!/^(?:1[3-9]\d{9}|0\d{9,11})$/.test(digits))phone.setCustomValidity('请填写11位手机号或带区号的座机号码');
  if(!message.value.trim())message.setCustomValidity('请填写留言内容');
  if(!form.reportValidity())return;
  const data=new FormData(form), controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),15000);
  const lock=busy=>{for(const el of form.elements)el.disabled=busy;send.textContent=busy?'提交中…':'提交留言'};
  lock(true);result.className='';result.textContent='';
  try{
    const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
    if(!response.ok||(await response.json()).success!==true)throw Error('unconfirmed');
    form.reset();$('#count').textContent='0 / 500';result.textContent='留言已提交，感谢您的咨询！请保持电话畅通。';
  }catch{
    result.className='error';result.textContent='暂时无法确认提交结果，已保留填写内容。请稍后重试或直接致电 ';const call=$('.tel').cloneNode(true);call.removeAttribute('class');result.append(call);
  }finally{clearTimeout(timeout);lock(false)}
};
