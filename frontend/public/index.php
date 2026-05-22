<?php

declare(strict_types=1);

// $apiUrl = getenv('VITE_API_URL') ?: getenv('API_URL') ?: 'http://localhost:4000';
$apiUrl = 'https://cvjapan.lpkmss.com';


?><!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Japan CV Builder</title>
  <link rel="stylesheet" href="/assets/app.css">
</head>
<body>
  <main class="page">
    <header class="page-header">
      <div>
        <p class="eyebrow">Japan CV Template Candidate</p>
        <h1>CV Builder</h1>
      </div>
      <div class="actions">
        <button type="button" class="btn secondary" id="dummyBtn">Dummy Data</button>
        <button type="button" class="btn secondary" id="resetBtn">Reset</button>
        <button type="button" class="btn primary" id="generateBtn">Generate XLSX</button>
      </div>
    </header>

    <section class="status-bar">
      <span id="statusText">Draft saved locally</span>
      <div class="progress"><span id="progressFill"></span></div>
    </section>

    <div class="layout">
      <form id="cvForm" class="form-stack" autocomplete="off"></form>

      <aside class="preview-panel">
        <h2>XLSX Export</h2>
        <div id="exportBox" class="export-box">
          <div class="preview-head">
            <div>
              <p class="eyebrow">Japan Curriculum Vitae</p>
              <h3 id="previewName">Full Name</h3>
              <p id="previewFurigana">Furigana</p>
            </div>
            <div class="preview-photo" id="previewPhoto"></div>
          </div>
          <dl class="preview-list" id="previewList"></dl>
        </div>
      </aside>
    </div>
  </main>

  <script>
    window.APP_CONFIG = {
      apiUrl: <?= json_encode($apiUrl, JSON_UNESCAPED_SLASHES) ?>
    };
  </script>
  <script src="/assets/app.js"></script>
</body>
</html>
