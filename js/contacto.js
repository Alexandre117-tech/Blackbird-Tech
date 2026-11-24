(() => {
 const form=document.querySelector('#contactForm');if(!form)return;
 const status=document.querySelector('#formStatus');
 const getData=()=>Object.fromEntries(new FormData(form));
 const valid=()=>{if(!form.reportValidity())return false;return true;};
 const message=d=>`Olá, sou ${d.nome}${d.empresa?' da empresa '+d.empresa:''} (${d.email}).\n\nPreciso de: ${d.tipo}.\n\nDetalhes do projeto:\n${d.mensagem}`;
 form.addEventListener('submit',e=>{e.preventDefault();if(!valid())return;const d=getData();const subject=encodeURIComponent('Pedido de orçamento: '+d.tipo);location.href=`mailto:executive@blackbird.com?subject=${subject}&body=${encodeURIComponent(message(d))}`;status.textContent='A abrir a aplicação de email com a mensagem preparada.';});
 document.querySelector('#sendWhatsApp')?.addEventListener('click',()=>{if(!valid())return;const d=getData();window.open(`https://wa.me/258847161651?text=${encodeURIComponent(message(d))}`,'_blank','noopener,noreferrer');status.textContent='A abrir o WhatsApp com a mensagem preparada.';});
})();
