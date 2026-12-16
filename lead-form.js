(() => {
 const form=document.getElementById('callback-form'); if(!form)return;
 const phone=form.querySelector('[name="phone"]'), consent=form.querySelector('[name="consent"]'), submit=form.querySelector('#lead-submit'), status=form.querySelector('#lead-status'), fields=form.querySelector('#callback-fields');
 const update=()=>{submit.disabled=phone.value.replace(/\D/g,'').length<10||!consent.checked}; fields.disabled=false; submit.disabled=false;
 phone.addEventListener('input',update); consent.addEventListener('change',update); update();
 form.addEventListener('submit',e=>{e.preventDefault();update();if(submit.disabled){status.textContent='Укажите телефон и отметьте согласие.';status.dataset.kind='error';return}
 const d=new FormData(form), lines=['Здравствуйте! Хочу записаться или узнать стоимость.','Телефон: '+d.get('phone')];
 for(const [key,label] of [['name','Имя'],['car','Автомобиль'],['service','Услуга'],['comment','Комментарий']]){const v=String(d.get(key)||'').trim();if(v)lines.push(label+': '+v)}
 status.textContent='Откроется WhatsApp с подготовленным сообщением ADS STUDIO.';status.dataset.kind='success';window.open('https://wa.me/79933560302?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
 });
})();
