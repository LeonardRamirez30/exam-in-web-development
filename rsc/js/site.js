// Simple cart script: stores cart in localStorage and updates cart count
(function(){
  function getCart(){
    try{ return JSON.parse(localStorage.getItem('mf_cart')||'[]'); }catch(e){ return []; }
  }
  function saveCart(cart){ localStorage.setItem('mf_cart', JSON.stringify(cart)); }
  window.addToCart = function(id, title){
    const cart = getCart();
    const existing = cart.find(i=>i.id===id);
    if(existing) existing.qty += 1; else cart.push({id:id, title:title, qty:1});
    saveCart(cart);
    updateCount();
    alert(title + ' added to cart');
  }
  function updateCount(){
    const cart = getCart();
    const count = cart.reduce((s,i)=>s+i.qty,0);
    const el = document.getElementById('cart-count');
    if(el) el.textContent = count;
  }
  window.addEventListener('DOMContentLoaded', updateCount);
})();
