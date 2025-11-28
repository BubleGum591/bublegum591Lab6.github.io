<?php
header('Content-Type: application/json');

$input = file_get_contents('php://input');
$newItem = json_decode($input, true);
$file = '../data.json';

// Створення файлу, якщо немає
if (!file_exists($file)) {
    file_put_contents($file, json_encode([]));
}

$currentData = json_decode(file_get_contents($file), true);
if (!is_array($currentData)) {
    $currentData = [];
}

if ($newItem) {
    $currentData[] = $newItem;
    if (file_put_contents($file, json_encode($currentData, JSON_PRETTY_PRINT))) {
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Write failed"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "No data"]);
}
?>