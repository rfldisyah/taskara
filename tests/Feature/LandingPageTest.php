<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class LandingPageTest extends TestCase
{
    public function test_landing_page_renders_successfully(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200)
            ->assertInertia(fn (Assert $page) => $page->component('Welcome'));
    }

    public function test_static_pages_render_successfully(): void
    {
        foreach (['/about', '/privacy', '/terms'] as $uri) {
            $this->get($uri)
                ->assertStatus(200)
                ->assertInertia(fn (Assert $page) => $page->component('StaticPage'));
        }
    }
}
