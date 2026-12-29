$(document).ready(function () {
  // Mobile menu toggle
  $('.nav-toggle').on('click', function () {
    const $btn = $(this);
    const $menu = $('#nav-menu');
    const isExpanded = $btn.attr('aria-expanded') === 'true';
    $btn.attr('aria-expanded', !isExpanded);
    $menu.toggleClass('open');
  });

  // Active nav link highlighting
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-links a').each(function () {
    const linkPage = $(this).attr('href');
    if (linkPage === currentPage) {
      $(this).addClass('active').attr('aria-current', 'page');
    }
  });

  // Expandable project detail drawers
  $('.toggle-details').on('click', function () {
    const $btn = $(this);
    const $details = $btn.next('.project-details');
    const isExpanded = $btn.attr('aria-expanded') === 'true';

    $details.stop(true, true).slideToggle(220);
    $btn.attr('aria-expanded', !isExpanded);
    $btn.text(isExpanded ? 'View Details' : 'Hide Details');
  });

  // Print / Save as PDF trigger
  $('.print-btn').on('click', function () {
    window.print();
  });
});
