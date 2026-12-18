(function(){var d=document.getElementById('lb'),i=document.getElementById('lbi');
document.querySelectorAll('.cert-btn').forEach(function(b){b.addEventListener('click',function(){var m=b.querySelector('img');i.src=m.src;i.alt=m.alt;d.showModal();});});
document.getElementById('lbx').addEventListener('click',function(){d.close();});
d.addEventListener('click',function(e){if(e.target===d)d.close();});})();
