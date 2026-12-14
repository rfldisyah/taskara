<?php

use App\Http\Controllers\ColumnController;
use App\Http\Controllers\DemoController;
use App\Http\Controllers\ExportController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\InboxController;
use App\Http\Controllers\OnboardingController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\SubtaskController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\TodayController;
use App\Http\Controllers\TrashController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

Route::post('/demo', [DemoController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('demo.store');

Route::get('/about', function () {
    return Inertia::render('StaticPage', [
        'title' => 'Tentang Taskara',
        'subtitle' => 'Kerja tertata, hidup lebih ringan.',
        'sections' => [
            [
                'heading' => 'Kenapa Taskara dibuat?',
                'body' => 'Taskara adalah aplikasi manajemen tugas pribadi yang dirancang agar hangat, cepat, dan tidak membuat kewalahan. Fokus utamanya adalah mencatat tugas secepat mungkin, tahu apa yang harus dikerjakan hari ini, dan merasa puas saat menyelesaikannya.',
            ],
            [
                'heading' => 'Gratis sepenuhnya',
                'body' => 'Tidak ada paket berbayar, tidak ada iklan, dan tidak ada batasan buatan. Seluruh data milikmu dan bisa diekspor atau dihapus kapan saja.',
            ],
            [
                'heading' => 'Teknologi di balik Taskara',
                'body' => 'Dibangun dengan Laravel 13, MySQL, React 19, Inertia.js, TypeScript, dan Tailwind CSS v4.',
            ],
        ],
    ]);
})->name('about');

Route::get('/privacy', function () {
    return Inertia::render('StaticPage', [
        'title' => 'Kebijakan Privasi',
        'subtitle' => 'Transparan, minimal, dan menghormati privasimu.',
        'sections' => [
            [
                'heading' => 'Data yang kami kumpulkan',
                'body' => 'Kami hanya menyimpan data yang diperlukan untuk menjalankan akunmu: nama, alamat email, kata sandi terenkripsi, serta proyek dan tugas yang kamu buat sendiri.',
            ],
            [
                'heading' => 'Tidak ada iklan atau penjualan data',
                'body' => 'Taskara tidak pernah menjual data pengguna, tidak menampilkan iklan, dan tidak membagikan isi tugasmu ke pihak ketiga.',
            ],
            [
                'heading' => 'Hak atas datamu',
                'body' => 'Kamu berhak mengakses, mengekspor, memperbaiki, dan menghapus akun beserta seluruh datamu kapan saja melalui halaman Pengaturan.',
            ],
        ],
    ]);
})->name('privacy');

Route::get('/terms', function () {
    return Inertia::render('StaticPage', [
        'title' => 'Syarat Layanan',
        'subtitle' => 'Aturan penggunaan sederhana dan jelas.',
        'sections' => [
            [
                'heading' => 'Penggunaan wajar',
                'body' => 'Taskara disediakan gratis untuk membantu produktivitas pribadi. Mohon gunakan layanan secara wajar dan tidak melakukan penyalahgunaan sistem atau spam.',
            ],
            [
                'heading' => 'Kepemilikan konten',
                'body' => 'Seluruh tugas, catatan, dan proyek yang kamu buat tetap menjadi milikmu sepenuhnya.',
            ],
        ],
    ]);
})->name('terms');

Route::middleware('auth')->group(function () {
    Route::get('/onboarding', [OnboardingController::class, 'show'])->name('onboarding.show');
    Route::post('/onboarding', [OnboardingController::class, 'store'])->name('onboarding.store');
    Route::post('/demo/convert', [DemoController::class, 'convert'])->name('demo.convert');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function (Request $request) {
        return $request->user()->onboarding_done
            ? redirect()->route('today.index')
            : redirect()->route('onboarding.show');
    })->name('dashboard');
    Route::get('/today', TodayController::class)->name('today.index');
    Route::get('/inbox', InboxController::class)->name('inbox.index');

    Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');
    Route::post('/tasks', [TaskController::class, 'store'])->name('tasks.store');
    Route::patch('/tasks/{task}', [TaskController::class, 'update'])->name('tasks.update');
    Route::post('/tasks/{task}/toggle', [TaskController::class, 'toggle'])->name('tasks.toggle');
    Route::post('/tasks/{task}/move', [TaskController::class, 'move'])->name('tasks.move');
    Route::delete('/tasks/{task}', [TaskController::class, 'destroy'])->name('tasks.destroy');
    Route::post('/tasks/{taskId}/restore', [TaskController::class, 'restore'])->name('tasks.restore');

    Route::get('/trash', [TrashController::class, 'index'])->name('trash.index');
    Route::delete('/tasks/{taskId}/force', [TrashController::class, 'forceDestroy'])->name('tasks.force-destroy');

    Route::post('/tasks/{task}/subtasks', [SubtaskController::class, 'store'])->name('subtasks.store');
    Route::post('/subtasks/{subtask}/toggle', [SubtaskController::class, 'toggle'])->name('subtasks.toggle');
    Route::delete('/subtasks/{subtask}', [SubtaskController::class, 'destroy'])->name('subtasks.destroy');

    Route::get('/export', ExportController::class)->name('export.download');
    Route::post('/feedback', [FeedbackController::class, 'store'])->name('feedback.store');

    Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
    Route::get('/projects/{project}', [ProjectController::class, 'show'])->name('projects.show');
    Route::patch('/projects/{project}', [ProjectController::class, 'update'])->name('projects.update');
    Route::delete('/projects/{project}', [ProjectController::class, 'destroy'])->name('projects.destroy');

    Route::post('/projects/{project}/columns', [ColumnController::class, 'store'])->name('columns.store');
    Route::patch('/columns/{column}', [ColumnController::class, 'update'])->name('columns.update');
    Route::delete('/columns/{column}', [ColumnController::class, 'destroy'])->name('columns.destroy');
});

require __DIR__.'/auth.php';
