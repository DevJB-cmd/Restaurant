$(document).ready(function () {
  chargerTaches();

  $('#formTache').submit(function (e) {
    e.preventDefault();
    const tache = $('input[name="tache"]').val().trim();

    if (tache === '') return;

    $.post('ajouter_tache.php', { tache: tache }, function () {
      $('input[name="tache"]').val('');
      chargerTaches();
    });
  });

  function chargerTaches() {
    $.get('lister_taches.php', function (data) {
      $('#listeTaches').html(data);
      $('#listeTaches li').click(function () {
        $(this).toggleClass('barre');
      });
    });
  }
});

