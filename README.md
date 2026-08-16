<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>BARK — Good Things for Good Dogs</title>

  <meta
    name="description"
    content="BARK — playful, beautiful and practical essentials for modern pets."
  >

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <link
    href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@600;700&display=swap"
    rel="stylesheet"
  >

  <link rel="stylesheet" href="style.css">
</head>

<body>

  <!-- TOP ANNOUNCEMENT -->
  <div class="announcement">
    FREE SHIPPING ON ORDERS OVER ₹1,999
    <span>•</span>
    MADE FOR HAPPY TAILS
  </div>

  <!-- NAVBAR -->
  <header class="navbar">

    <a href="#" class="logo">
      BARK<span>®</span>
    </a>

    <nav>
      <a href="#shop">Shop</a>
      <a href="#story">Our Story</a>
      <a href="#why">Why BARK</a>
    </nav>

    <button class="cart-button" id="cartOpen">
      Bag <span id="cartCount">0</span>
    </button>

  </header>


  <main>

    <!-- HERO -->
    <section class="hero">

      <div class="hero-content">

        <p class="eyebrow">
          GOOD THINGS FOR GOOD DOGS
        </p>

        <h1>
          Made for<br>
          <em>the goodest</em><br>
          days.
        </h1>

        <p class="hero-description">
          Playful essentials designed for modern pets —
          from cozy walks to very serious zoomies.
        </p>

        <a href="#shop" class="primary-button">
          Shop the collection →
        </a>

      </div>


      <div class="hero-art">

        <div class="sun"></div>

        <div class="hero-blob blob-orange"></div>
        <div class="hero-blob blob-green"></div>

        <div class="dog-card">

          <div class="dog-face">

            <span class="ear ear-left"></span>
            <span class="ear ear-right"></span>

            <span class="eye eye-left"></span>
            <span class="eye eye-right"></span>

            <span class="nose"></span>
            <span class="mouth"></span>

          </div>

          <div class="collar"></div>

          <span class="spark spark-one">✦</span>
          <span class="spark spark-two">✦</span>

        </div>

        <div class="sticker">
          BARK<br>
          <small>made with joy</small>
        </div>

      </div>

    </section>


    <!-- TICKER -->
    <div class="ticker">

      <span>PLAY MORE</span>
      <span>SNUGGLE MORE</span>
      <span>WAG MORE</span>
      <span>PLAY MORE</span>
      <span>SNUGGLE MORE</span>

    </div>


    <!-- SHOP -->
    <section class="section shop" id="shop">

      <div class="section-heading">

        <div>
          <p class="eyebrow">
            THE GOOD STUFF
          </p>

          <h2>
            Meet the collection.
          </h2>
        </div>

        <p>
          Small upgrades.<br>
          Big tail wags.
        </p>

      </div>

      <div class="products" id="products"></div>

    </section>


    <!-- STORY -->
    <section class="story section" id="story">

      <div class="story-art">

        <span>WOOF!</span>

        <div class="paw">
          🐾
        </div>

      </div>


      <div class="story-content">

        <p class="eyebrow">
          A LITTLE ABOUT BARK
        </p>

        <h2>
          Life's better<br>
          with a <em>little</em><br>
          mess.
        </h2>

        <p>
          We believe pet stuff should feel as joyful as pets do.
          BARK brings thoughtful design, soft textures and a whole
          lot of personality to everyday adventures.
        </p>

        <a href="#why" class="text-link">
          Why we do it →
        </a>

      </div>

    </section>


    <!-- WHY BARK -->
    <section class="why section" id="why">

      <p class="eyebrow">
        WHY BARK
      </p>

      <h2>
        Designed around<br>
        <em>real pet life.</em>
      </h2>


      <div class="features">

        <article>
          <span>01</span>
          <h3>Made to play</h3>

          <p>
            Durable, joyful designs built for everyday
            adventures and enthusiastic chewers.
          </p>
        </article>


        <article>
          <span>02</span>
          <h3>Easy on the eyes</h3>

          <p>
            Modern colors and thoughtful details that
            look good in your home too.
          </p>
        </article>


        <article>
          <span>03</span>
          <h3>Happy by design</h3>

          <p>
            Every product starts with one goal:
            make pets and their people a little happier.
          </p>
        </article>

      </div>

    </section>

  </main>


  <!-- FOOTER -->
  <footer>

    <div class="logo">
      BARK<span>®</span>
    </div>

    <p>
      Good things for good dogs.
    </p>

    <small>
      © 2026 BARK. Made with lots of treats.
    </small>

  </footer>


  <!-- CART OVERLAY -->
  <div class="overlay" id="overlay"></div>


  <!-- CART -->
  <aside class="cart" id="cart">

    <div class="cart-header">

      <h2>
        Your bag
      </h2>

      <button id="cartClose">
        ×
      </button>

    </div>


    <div class="cart-items" id="cartItems"></div>


    <div class="cart-bottom">

      <div class="subtotal">

        <span>
          Subtotal
        </span>

        <strong id="subtotal">
          ₹0
        </strong>

      </div>

      <p>
        Shipping calculated at checkout.
      </p>

      <button class="primary-button checkout" id="checkout">
        Checkout →
      </button>

    </div>

  </aside>


  <script src="script.js"></script>

</body>
</html>
