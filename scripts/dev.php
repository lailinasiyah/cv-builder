<?php

declare(strict_types=1);

$root = dirname(__DIR__);
$php = PHP_BINARY;

$servers = [
    [
        'name' => 'backend',
        'cwd' => $root . DIRECTORY_SEPARATOR . 'backend',
        'command' => [$php, '-S', 'localhost:4000', '-t', 'public', 'public/index.php'],
        'url' => 'http://localhost:4000/api/health',
    ],
    [
        'name' => 'frontend',
        'cwd' => $root . DIRECTORY_SEPARATOR . 'frontend',
        'command' => [$php, '-S', 'localhost:5173', '-t', 'public', 'public/index.php'],
        'url' => 'http://localhost:5173',
    ],
];

$processes = [];

foreach ($servers as $server) {
    $process = proc_open(
        $server['command'],
        [
            ['file', 'php://stdin', 'r'],
            ['file', 'php://stdout', 'w'],
            ['file', 'php://stderr', 'w'],
        ],
        $pipes,
        $server['cwd']
    );
    if (!is_resource($process)) {
        fwrite(STDERR, "Failed to start {$server['name']}\n");
        exit(1);
    }
    $processes[] = $process;
    echo "Started {$server['name']}: {$server['url']}\n";
}

echo "Press Ctrl+C to stop.\n";

while (true) {
    foreach ($processes as $process) {
        $status = proc_get_status($process);
        if (!$status['running']) {
            foreach ($processes as $runningProcess) {
                proc_terminate($runningProcess);
            }
            exit($status['exitcode'] === -1 ? 1 : $status['exitcode']);
        }
    }
    sleep(1);
}
