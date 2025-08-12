$(document).ready(function() {

  // Scroll suave
  $("nav a").click(function(e) {
    e.preventDefault();
    $("html, body").animate({
      scrollTop: $($(this).attr("href")).offset().top
    }, 500);
  });

  // Animar barras de habilidades
  $(window).scroll(function() {
    $('#habilidades .nivel').each(function() {
      let pos = $(this).offset().top;
      let scroll = $(window).scrollTop() + $(window).height();
      if (scroll > pos) {
        let porcentaje = $(this).data('porcentaje');
        $(this).animate({ width: porcentaje + '%' }, 1000);
      }
    });
  });

  // Validación de formulario
  $("#form-contacto").submit(function(e) {
    e.preventDefault();
    let nombre = $("#nombre").val().trim();
    let email = $("#email").val().trim();
    let mensaje = $("#mensaje").val().trim();

    if (nombre === "" || email === "" || mensaje === "") {
      $("#msg-form").text("Por favor, completa todos los campos.").css("color", "red");
    } else {
      $("#msg-form").text("Mensaje enviado correctamente.").css("color", "lightgreen");
      $(this).trigger("reset");
    }
  });

});
