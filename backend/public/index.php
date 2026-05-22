<?php

declare(strict_types=1);

use App\Services\XlsxGenerator;

require dirname(__DIR__) . '/vendor/autoload.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET' && $path === '/api/health') {
    jsonResponse(['ok' => true, 'service' => 'japan-cv-xlsx-backend-php']);
}

if ($method === 'POST' && $path === '/api/cv/generate') {
    try {
        $rawBody = file_get_contents('php://input') ?: '{}';
        $payload = json_decode($rawBody, true, 512, JSON_THROW_ON_ERROR);
        $bytes = (new XlsxGenerator())->generate($payload);

        header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        header('Content-Disposition: attachment; filename="japan-cv-template.xlsx"');
        header('Content-Length: ' . strlen($bytes));
        echo $bytes;
    } catch (Throwable $error) {
        jsonResponse(['message' => 'Failed to generate XLSX', 'detail' => $error->getMessage()], 500);
    }
    exit;
}

jsonResponse(['message' => 'Not found'], 404);

function jsonResponse(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES);
    exit;
}
