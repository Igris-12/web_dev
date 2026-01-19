//@ts-check
document.addEventListener('DOMContentLoaded', () => {
  // All the Product details in JS
  const products = [
    {
      id: 'item1',
      name: 'Beyblade',
      price: 200,
      image: 'images/beyblade.webp',
      description: 'This is a beyblade'
    },
    {
      id: 'item2',
      name: 'Pokemon Cards',
      price: 500,
      image: 'images/pokemon_cards.webp',
      description: 'These are pokemon cards'
    },
    {
      id: 'item3',
      name: 'Death Note',
      price: 700,
      image: 'images/death_note.webp',
      description: 'This is the death note'
    }
  ];

  // Rendering function the products from JS array
  function renderShopItems() {
    const shopContainer = document.getElementById('shop-items');
    let allItemsHTML = ''; 

    products.forEach(product => {
      const itemHTML = `
        <div class="items" data-id='${product.id}' data-name="${product.name}" data-price="${product.price}">
          <div id="${product.id}-image" class="images" style="background-image: url('${product.image}');"></div>
          <div class="descrip">
            <div class="name">${product.name}</div>
            <div class="info">${product.description}</div>
            <div class="purchase">
              <span>Price: $${product.price}</span>
              <button class="addCart">Cart</button>
            </div>
          </div>
        </div>
      `;
      allItemsHTML += itemHTML;
    });

    shopContainer.innerHTML = allItemsHTML;
  }

  //Rendering the Shop page
  renderShopItems();

  let shopPg = document.getElementById('shop-items');
  let cartPg = document.getElementById('cart');
  let payPg = document.getElementById('payment');

  let shopbtn = document.getElementById('toshop');
  let cartbtn = document.getElementById('tocart');
  let paybtn = document.getElementById('topayment');

  shopbtn.addEventListener('click',() => {
    shopPg.style.display = 'flex';
    cartPg.style.display = 'none';
    payPg.style.display = 'none';
  });
  cartbtn.addEventListener('click',() => {
    shopPg.style.display = 'none';
    cartPg.style.display = 'flex';
    payPg.style.display = 'none';
  });
  paybtn?.addEventListener('click',() => {
    shopPg.style.display = 'none';
    cartPg.style.display = 'none';
    payPg.style.display = 'flex';
  })

  // Cart JS

  function calculateTotal()
  {
    let sum = 0;
    let cartItems = document.getElementById('cart-items');
    Array.from(cartItems.children).forEach(item => {
      let price = parseInt(item.dataset.price);
      let noItems = parseInt(item.dataset.count);

      sum += price * noItems;
    });

    return sum;
  }

  function updateTotals(){
    let sum = calculateTotal();
    let cartPrice = document.getElementById('cart-price');
    let payPrice = document.getElementById('payment-price');
    if(cartPrice){
      cartPrice.innerText = sum.toString();
    }
    if(payPrice){
      payPrice.innerText = sum.toString();
    }

    let cartToShop = document.getElementById('cart-shop');
    let cartToPay = document.getElementById('cart-pay');

    if(sum === 0){
      cartToPay.style.display = 'none';
      cartToShop.style.display = 'flex';
    }
    else{
      cartToShop.style.display = 'none';
      cartToPay.style.display = 'flex';

    }
  }

  // Add to Cart Section
  let addToCart = document.getElementById('shop-items');
  addToCart.addEventListener('click', (event) => {
    const product = event.target.closest('.items');
    let button = event.target.closest('.addCart');  
    if(button){
      let cart = document.getElementById('cart-items');

      let items = Array.from(cart.children).map(child => child.id);
      let cartId = 'cart-'+product.dataset.id;

      if(items.includes(cartId)){
        let cartItem = document.getElementById(cartId);
        let currentCount = parseInt(cartItem.dataset.count);
        cartItem.dataset.count = (currentCount+1).toString();
        let counter = cart?.querySelector('#'+cartId+' .counter');
        counter.innerText = cartItem.dataset.count;
      }

      else {
        let newCart = product.cloneNode(true);

        newCart.querySelector('.addCart').remove();
        newCart.id = cartId;
        newCart.setAttribute('data-count',1);

        let rmBtn = document.createElement('button');
        rmBtn.id = newCart.id+'-rmbtn';
        rmBtn.classList.add('remove-btn');
        rmBtn.innerText = 'Remove';

        let count = document.createElement('div');
        count.classList.add('counter');
        count.innerText = newCart.dataset.count;

        let purSec = newCart.querySelector('.purchase');
        purSec.appendChild(rmBtn);
        purSec.appendChild(count);

        cart.appendChild(newCart);
      }
      updateTotals();
    }
  });

  // Remove from Cart Section
  let removeCart = document.getElementById('cart-items');
  removeCart?.addEventListener('click', (event) => {
    let rmBtn = event.target.closest('.remove-btn');

    if(rmBtn){
      let itemToRemove = event.target.closest('.items');
      let count = itemToRemove.querySelector('.counter');
      if(itemToRemove.dataset.count == 1){
        itemToRemove.remove();
      }
      else{
        itemToRemove.dataset.count--;
        count.innerText = itemToRemove.dataset.count;
      }
      updateTotals();
    }
  });

  let proceedToPay = document.getElementById('cart-pay');
  proceedToPay?.addEventListener('click', () => {
    cartPg.style.display = 'none';
    payPg.style.display = 'flex';
  });

  let shopItems = document.getElementById('cart-shop');
  shopItems?.addEventListener('click', () => {
    shopPg.style.display = 'flex';
    cartPg.style.display = 'none';

  });

  // Payment JS

  let payOptions = document.querySelectorAll('input[name="payMethod"]');
  let payDetails = document.getElementsByClassName('payDetails');

  Array.from(payOptions).forEach(option => {
    option.addEventListener('change', event => {
      Array.from(payDetails).forEach(detail => {
        detail.style.display = 'none';
      });
      let detailToShow = document.getElementById(event.target.value);
      if(detailToShow){
        detailToShow.style.display= 'flex';
      }
    });   
  });

  let Order = document.getElementById('Order');
  Order?.addEventListener('click', event => {
    event.preventDefault();
    console.log('Hello World');
    alert('Order Placed Successfully');
  });
});
