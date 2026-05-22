# Japan CV Template XLSX Generator

Aplikasi web fullstack untuk input data CV Jepang, upload foto, save draft otomatis, dan generate file Excel memakai template asli.

## Tech Stack

- Frontend: PHP 8, HTML/CSS, browser JavaScript
- Backend: PHP 8, built-in PHP server
- XLSX: PhpSpreadsheet
- State: browser JavaScript dan localStorage

## Struktur

```text
frontend/
  public/
    index.php
    assets/
backend/
  public/
    index.php
  src_php/
    Services/
    Utils/
templete/
  !FORMAT CV LPK MSS NEW.xlsx
```

## Install

```bash
composer run install:all
```

Perintah ini menginstall dependency backend PHP dengan Composer. Frontend tidak membutuhkan Node.js.

## Run Development

```bash
composer run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

## Fitur

- Form CV lengkap sesuai template Excel
- Work Experience dan Family Structure dinamis
- Upload photo masuk ke area `PHOTO`
- Save draft otomatis ke localStorage
- Dummy data untuk testing cepat
- Generate dan download `.xlsx`
- Layout, tabel, garis, merge cell, dan styling mengikuti template asli

## Endpoint Backend

- `GET /api/health`
- `POST /api/cv/generate` untuk generate XLSX dari data CV

## Template XLSX

Template yang digunakan:

```text
templete/!FORMAT CV LPK MSS NEW.xlsx
```

Backend memuat workbook template tersebut dan mengisi data ke cell absolut melalui mapping di:

```text
backend/src_php/Utils/XlsxCellMap.php
```

Sheet utama yang diisi:

```text
入力用_baru
```
