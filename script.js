$(document).ready(function () {

  // Mobile Menu Toggle
  $('.menu-toggle').on('click', function () {
    $(this).toggleClass('active');
    $('.nav-menu').toggleClass('active');
  });

  // Close menu after clicking a link
  $('.nav-menu a').on('click', function () {
    $('.nav-menu').removeClass('active');
    $('.menu-toggle').removeClass('active');
  });

  // Sticky Navbar
  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 80) {
      $('.navbar').addClass('scrolled');
    } else {
      $('.navbar').removeClass('scrolled');
    }
  });

  // Guest counter
  let guestCount = 1;

  $('.plus').click(function () {
    guestCount++;
    $('#guest-count').text(guestCount);
  });

  $('.minus').click(function () {
    if (guestCount > 1) {
      guestCount--;
      $('#guest-count').text(guestCount);
    }
  });

  // Booking submit demo
  $('.booking-form-ui').on('submit', function (e) {
    e.preventDefault();
    const checkin = $('#checkin').val();
    const checkout = $('#checkout').val();

    if (!checkin || !checkout) {
      alert('Please select check-in and check-out dates.');
      return;
    }

    alert(
      'Booking Details:\n' +
      'Guests: ' + guestCount + '\n' +
      'Check-in: ' + checkin + '\n' +
      'Check-out: ' + checkout
    );
  });

});


$(window).on("scroll", function () {
  $(".fade-up").each(function () {
    if ($(this).offset().top < $(window).scrollTop() + $(window).height() - 50) {
      $(this).addClass("show");
    }
  });
});
