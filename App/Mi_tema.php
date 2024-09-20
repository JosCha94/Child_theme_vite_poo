<?php
namespace Mi_tema\App;


class Mi_tema
{
  public function __construct()
  {
    add_action('wp_enqueue_scripts', [$this, 'add_assets']);
  }

  public function add_assets()
  {
    // wp_enqueue_style('mi-tema', get_stylesheet_uri());
    wp_enqueue_script('mi-tema_main_scripts', get_stylesheet_directory_uri() . '/dist/js/main-script.js', ['jquery'], '0.0.1');
    wp_enqueue_style('mi-tema_main_style', get_stylesheet_directory_uri() . '/dist/css/main-style.css', [], '0.0.1');
  }
}