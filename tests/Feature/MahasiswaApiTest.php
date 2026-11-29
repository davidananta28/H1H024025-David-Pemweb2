<?php

namespace Tests\Feature;

use App\Models\ProgramStudi;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class MahasiswaApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        // Buat program studi contoh
        ProgramStudi::factory()->create([
            'id'   => 1,
            'kode' => 'TK',
            'nama' => 'Teknik Komputer',
        ]);
    }

    /** @test */
    public function dapat_mengambil_daftar_mahasiswa()
    {
        $user = User::factory()->create([
            'email' => 'admin@example.com',
            'peran' => 'admin',
        ]);
        Sanctum::actingAs($user, ['mahasiswa:baca']);

        $response = $this->getJson('/api/mahasiswa');
        $response->assertStatus(200)
                 ->assertJsonStructure([
                     'data',
                     'meta',
                 ]);
    }

    /** @test */
    public function dapat_membuat_mahasiswa_baru()
    {
        $user = User::factory()->create([
            'email' => 'admin@example.com',
            'peran' => 'admin',
        ]);
        Sanctum::actingAs($user, ['mahasiswa:tulis']);

        $payload = [
            'program_studi_id' => 1,
            'nim'              => 'H1A2023001',
            'nama'             => 'Budi Test',
            'email'            => 'budi@test.com',
            'angkatan'         => 2024,
            'ipk'              => 3.75,
        ];

        $response = $this->postJson('/api/mahasiswa', $payload);
        $response->assertStatus(201)
                 ->assertJsonFragment([
                     'nim'  => 'H1A2023001',
                     'nama' => 'Budi Test',
                 ]);
    }

    /** @test */
    public function validasi_gagal_jika_data_tidak_lengkap()
    {
        $user = User::factory()->create([
            'email' => 'admin@example.com',
            'peran' => 'admin',
        ]);
        Sanctum::actingAs($user, ['mahasiswa:tulis']);

        $payload = [
            // hilangkan field penting
            'nim' => 'H1A2023002',
        ];

        $response = $this->postJson('/api/mahasiswa', $payload);
        $response->assertStatus(422)
                 ->assertJsonStructure(['message', 'errors']);
    }
}

