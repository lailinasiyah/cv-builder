<?php

declare(strict_types=1);

namespace App\Services;

use App\Utils\XlsxCellMap;
use DateTimeImmutable;
use PhpOffice\PhpSpreadsheet\IOFactory;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Worksheet\Drawing;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use RuntimeException;

final class XlsxGenerator
{
    private const EXCEL_PIXELS_PER_INCH = 96;
    private const PHOTO_WIDTH_INCHES = 2.2;
    private const PHOTO_HEIGHT_INCHES = 2.6;

    private const NO_WRAP_CELLS = [
        'F116', 'G116', 'H116', 'I116', 'J116',
        'F117', 'G117', 'H117', 'I117', 'J117',
        'F118', 'G118', 'H118', 'I118', 'J118',
        'F119', 'G119', 'H119', 'I119', 'J119',
    ];

    private const TEMPLATE_ALIGNMENT_CELLS = ['K116', 'L116', 'K117', 'L117', 'K118', 'L118', 'K119', 'L119'];

    private const STRIP_ZERO_CELLS = [
        'L15', 'Q15', 'AP26', 'AL35', 'AL38', 'AL41', 'T50', 'T54', 'AP50', 'AP54',
        'I84', 'I94', 'I104', 'Q84', 'Q94', 'Q104',
    ];

    private string $templatePath;

    public function __construct(?string $templatePath = null)
    {
        $this->templatePath = $templatePath ?: dirname(__DIR__, 3) . '/templete/!FORMAT CV LPK MSS NEW.xlsx';
    }

    public function generate(array $input): string
    {
        if (!is_file($this->templatePath)) {
            throw new RuntimeException('Template XLSX not found: ' . $this->templatePath);
        }

        $cv = $this->normalizeCv($input);
        $spreadsheet = IOFactory::load($this->templatePath);
        $worksheet = $spreadsheet->getSheetByName(XlsxCellMap::SHEET_NAME) ?? $spreadsheet->getSheet(0);

        $this->applyTemplateFixes($worksheet);
        $this->fillMappedCells($worksheet, $cv);
        $this->fillWorkRows($worksheet, $cv);
        $this->fillFamilyRows($worksheet, $cv);
        $this->addPhoto($worksheet, $cv);
        $this->restoreTemplateAlignment($worksheet);

        return $this->writeToString($spreadsheet);
    }

    private function normalizeCv(array $input): array
    {
        $cv = $input;
        $cv['biodata'] ??= [];
        $cv['meta'] ??= [];

        if (!empty($cv['biodata']['birthDate']) && empty($cv['biodata']['birthYear'])) {
            [$year, $month, $day] = array_pad(explode('-', (string) $cv['biodata']['birthDate']), 3, '');
            $cv['biodata']['birthYear'] = $year;
            $cv['biodata']['birthMonth'] = $month;
            $cv['biodata']['birthDay'] = $day;
        }

        $now = new DateTimeImmutable();

        // paksa selalu tanggal generate hari ini
        $cv['meta']['createdYear'] = $now->format('Y');
        $cv['meta']['createdMonth'] = $now->format('n');
        $cv['meta']['createdDay'] = $now->format('j');
        $cv['meta']['createdText'] = $now->format('Y年 n月 j日');

        $cv['biodata']['ageWithUnit'] = $this->withJapaneseAgeUnit($cv['biodata']['age'] ?? '');

        $cv['education'] = array_map(function (array $item): array {
            $graduation = $this->splitYearMonth($item['graduation'] ?? '');
            $item['graduationYear'] = $item['graduationYear'] ?? $graduation['year'];
            $item['graduationMonth'] = $item['graduationMonth'] ?? $graduation['month'];
            return $item;
        }, $cv['education'] ?? []);

        $cv['qualifications'] = array_map(function (array $item): array {
            $acquired = $this->splitYearMonth($item['acquired'] ?? '');
            $item['acquiredYear'] = $item['acquiredYear'] ?? $acquired['year'];
            $item['acquiredMonth'] = $item['acquiredMonth'] ?? $acquired['month'];
            return $item;
        }, $cv['qualifications'] ?? []);

        $cv['languages'] ??= [];
        foreach (['japanese', 'english'] as $language) {
            $cv['languages'][$language] ??= [];
            $acquired = $this->splitYearMonth($cv['languages'][$language]['acquired'] ?? '');
            $cv['languages'][$language]['acquiredYear'] = $cv['languages'][$language]['acquiredYear'] ?? $acquired['year'];
            $cv['languages'][$language]['acquiredMonth'] = $cv['languages'][$language]['acquiredMonth'] ?? $acquired['month'];
        }

        $cv['familyStructure'] = array_map(function (array $item): array {
            $item['ageWithUnit'] = $this->withJapaneseAgeUnit($item['age'] ?? '');
            return $item;
        }, $cv['familyStructure'] ?? []);

        return $cv;
    }

    private function fillMappedCells(Worksheet $worksheet, array $cv): void
    {
        foreach (XlsxCellMap::CELL_MAP as [$key, $address]) {
            $value = $this->getValue($cv, $key);
            if (in_array($address, self::STRIP_ZERO_CELLS, true)) {
                $value = $this->removeLeadingZero($value);
            }
            $this->setCell($worksheet, $address, $value);
        }
    }

    private function fillWorkRows(Worksheet $worksheet, array $cv): void
    {
        foreach (array_slice($cv['workExperience'] ?? [], 0, count(XlsxCellMap::WORK_ROWS)) as $index => $item) {
            foreach (XlsxCellMap::WORK_ROWS[$index] as $key => $address) {
                $value = $item[$key] ?? '';
                if (in_array($address, self::STRIP_ZERO_CELLS, true)) {
                    $value = $this->removeLeadingZero($value);
                }
                $this->setCell($worksheet, $address, $value);
            }
        }
    }

    private function fillFamilyRows(Worksheet $worksheet, array $cv): void
    {
        foreach (array_slice($cv['familyStructure'] ?? [], 0, count(XlsxCellMap::FAMILY_ROWS)) as $index => $item) {
            foreach (XlsxCellMap::FAMILY_ROWS[$index] as $key => $address) {
                $this->setCell($worksheet, $address, $item[$key] ?? '');
            }
        }
    }

    private function addPhoto(Worksheet $worksheet, array $cv): void
    {
        $dataUrl = $cv['photo']['dataUrl'] ?? '';
        if (!is_string($dataUrl) || !preg_match('/^data:image\/(png|jpeg|jpg);base64,(.+)$/', $dataUrl, $matches)) {
            return;
        }

        $extension = $matches[1] === 'png' ? 'png' : 'jpg';
        $bytes = base64_decode($matches[2], true);
        if ($bytes === false) {
            return;
        }

        $tempPath = tempnam(sys_get_temp_dir(), 'cv-photo-') . '.' . $extension;
        file_put_contents($tempPath, $bytes);

        $drawing = new Drawing();
        $drawing->setPath($tempPath);
        $drawing->setCoordinates('AH7');
        $drawing->setResizeProportional(false);
        $drawing->setWidthAndHeight($this->inchesToPixels(self::PHOTO_WIDTH_INCHES), $this->inchesToPixels(self::PHOTO_HEIGHT_INCHES));
        $drawing->setWorksheet($worksheet);
    }

    private function setCell(Worksheet $worksheet, string $address, mixed $value): void
    {
        $text = $this->safe($value);
        if ($text === '') {
            return;
        }

        if (in_array($address, self::NO_WRAP_CELLS, true)) {
            $text = preg_replace('/\s+/', ' ', $text) ?? $text;
        }

        $worksheet->setCellValue($address, $text);
        $this->applyCellAlignment($worksheet, $address);
    }

    private function applyTemplateFixes(Worksheet $worksheet): void
    {
        foreach (self::NO_WRAP_CELLS as $address) {
            $this->applyCellAlignment($worksheet, $address);
        }
    }

    private function restoreTemplateAlignment(Worksheet $worksheet): void
    {
        foreach (self::TEMPLATE_ALIGNMENT_CELLS as $address) {
            $worksheet->getStyle($address)->getAlignment()
                ->setHorizontal(Alignment::HORIZONTAL_CENTER)
                ->setVertical(Alignment::VERTICAL_CENTER);
        }
    }

    private function applyCellAlignment(Worksheet $worksheet, string $address): void
    {
        $noWrap = in_array($address, self::NO_WRAP_CELLS, true);
        $worksheet->getStyle($address)->getAlignment()
            ->setWrapText(!$noWrap)
            ->setShrinkToFit($noWrap)
            ->setVertical(Alignment::VERTICAL_CENTER)
            ->setHorizontal(Alignment::HORIZONTAL_CENTER);
    }

    private function splitYearMonth(mixed $value): array
    {
        $text = $this->safe($value);
        if ($text === '') {
            return ['year' => '', 'month' => ''];
        }

        if (preg_match('/^(\d{4})\D+(\d{1,2})/', $text, $matches)) {
            return ['year' => $matches[1], 'month' => str_pad($matches[2], 2, '0', STR_PAD_LEFT)];
        }

        return ['year' => $text, 'month' => ''];
    }

    private function withJapaneseAgeUnit(mixed $value): string
    {
        $text = $this->safe($value);
        if ($text === '') {
            return '';
        }

        return preg_match('/(歳|才)$/u', $text) ? $text : "{$text} 歳";
    }

    private function getValue(array $source, string $key): mixed
    {
        $value = $source;
        foreach (explode('.', $key) as $part) {
            if (!is_array($value) || !array_key_exists($part, $value)) {
                return '';
            }
            $value = $value[$part];
        }
        return $value;
    }

    private function removeLeadingZero(mixed $value): string
    {
        $text = $this->safe($value);
        return $text === '' ? '' : (preg_replace('/^0+(\d)/', '$1', $text) ?? $text);
    }

    private function datePart(mixed $value, string $fallback, bool $stripLeadingZero = false): string
    {
        $text = $this->safe($value);
        if ($text === '') {
            $text = $fallback;
        }

        return $stripLeadingZero ? $this->removeLeadingZero($text) : $text;
    }

    private function inchesToPixels(float $inches): int
    {
        return (int) round($inches * self::EXCEL_PIXELS_PER_INCH);
    }

    private function safe(mixed $value): string
    {
        return trim((string) ($value ?? ''));
    }

    private function writeToString(Spreadsheet $spreadsheet): string
    {
        $writer = new Xlsx($spreadsheet);
        ob_start();
        $writer->save('php://output');
        return (string) ob_get_clean();
    }
}
