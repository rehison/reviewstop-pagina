<?php
require_once './vendor/autoload.php';

use CoinbaseCommerce\ApiClient;
use CoinbaseCommerce\Resources\Charge;

// Configurar la clave API de Coinbase
// Nota: la librería espera una cadena con la API key
// Reemplaza 'tu_api_key_aqui' por tu clave real antes de usar en producción
ApiClient::init('tu_api_key_aqui');

// Datos que vienen del frontend (POST)
$clientName = isset($_POST['clientName']) ? sanitizeInput($_POST['clientName']) : '';
$businessName = isset($_POST['businessName']) ? sanitizeInput($_POST['businessName']) : '';
$businessLink = isset($_POST['businessLink']) ? sanitizeInput($_POST['businessLink']) : '';
$amount = isset($_POST['amount']) ? floatval($_POST['amount']) : 0;
$currency = isset($_POST['currency']) ? sanitizeInput($_POST['currency']) : 'USD';
$paymentMethod = isset($_POST['paymentMethod']) ? sanitizeInput($_POST['paymentMethod']) : 'CRYPTO';

// Validar datos
if (empty($clientName) || empty($businessName) || $amount <= 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Datos incompletos o inválidos']);
    exit;
}

// Crear descripción del cargo
$description = "Reseñas para: {$businessName} | Cliente: {$clientName}";

try {
    // Crear el cargo
    $charge = Charge::create([
        'name' => $businessName,
        'description' => $description,
        'pricing_type' => 'fixed_price',
        'local_price' => [
            'amount' => number_format($amount, 2, '.', ''),
            'currency' => $currency
        ],
        'metadata' => [
            'clientName' => $clientName,
            'businessName' => $businessName,
            'businessLink' => $businessLink,
            'paymentMethod' => $paymentMethod
        ]
    ]);

    // Respuesta exitosa
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'chargeId' => $charge->id,
        'chargeCode' => $charge->code,
        'hostedUrl' => $charge->hosted_url,
        'amount' => $amount,
        'currency' => $currency,
        'clientName' => $clientName,
        'businessName' => $businessName
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Error al crear el cargo: ' . $e->getMessage()
    ]);
}

// Función para sanitizar entrada
function sanitizeInput($input) {
    return htmlspecialchars(stripslashes(trim($input)), ENT_QUOTES, 'UTF-8');
}
?>
