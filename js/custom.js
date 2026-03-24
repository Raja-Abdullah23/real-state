$(document).ready(function () {

  $(window).scroll(function() {
    if ($(this).scrollTop() > 1){  
        $('header').addClass("sticky");
      }
      else{
        $('header').removeClass("sticky");
      }
    });

    
  // $("#toggle").click(function() {
  //   $(this).toggleClass("on");
  //   $("#menu").slideToggle();
  // });

  $('.cards-slider').slick({
      slidesToShow: 3,
      slidesToScroll: 2,
      dots: true,
      arrows: false,
      Infinity: true,
      // autoplay: true,
      // autoplaySpeed: 2000,
      responsive: [
          {
            breakpoint: 1199,
            settings: {
              slidesToShow: 2,
            }
          },
          {
            breakpoint: 767,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 4,
            }
          }
        ]

        
  });

  // $('.card').click(function() {
  //   // Remove 'active' class from all .card-header elements
  //   $('.card').removeClass('active');
    
  //   // Add 'active' class to the clicked element
  //   $(this).addClass('active');
  // });
  // $("#accordion").on("hide.bs.collapse show.bs.collapse", e => {
  //   $(e.target)
  //     .prev()
  //     .find("i:last-child")
  //     .toggleClass("fa fa-plus fa fa-minus");
  // });
  
})


