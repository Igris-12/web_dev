document.addEventListener('DOMContentLoaded', () => {
  let shopPg = document.getElementById('shop-items');
  let cartPg = document.getElementById('cart-items');

  let shopbtn = document.getElementById('shop');
  let cartbtn = document.getElementById('cart');

  shopbtn.addEventListener('click',() => {
      shopPg.style.display = 'flex';
      cartPg.style.display = 'none';
  });
  cartbtn.addEventListener('click',() => {
      shopPg.style.display = 'none';
      cartPg.style.display = 'flex';
  });

  let addToCart = document.getElementByClass('items');
  addToCart.addEventListener('click', (event) => {
    if(event.target.classList.contains('addCart')){
      button = event.target;  
    }

    let cart-item = ''
  })
});
