document.querySelectorAll('.filters button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.filters button').forEach(function(x){x.classList.remove('on')});
    b.classList.add('on');
    var f=b.dataset.f;
    document.querySelectorAll('.card').forEach(function(c){
      c.classList.toggle('hide',f!=='all'&&c.dataset.goal!==f&&c.dataset.goal!=='All');
    });
  });
});
