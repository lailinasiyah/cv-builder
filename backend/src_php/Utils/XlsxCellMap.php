<?php

declare(strict_types=1);

namespace App\Utils;

final class XlsxCellMap
{
    public const SHEET_NAME = '入力用_baru';

    public const PHOTO_RANGE = [
        'tl' => ['col' => 34, 'row' => 7],
        'br' => ['col' => 43, 'row' => 22],
    ];

    public const CELL_MAP = [
        ['meta.createdText', 'AH5'],
        ['biodata.furigana', 'F7'],
        ['biodata.fullName', 'F10'],
        ['biodata.birthYear', 'F15'],
        ['biodata.birthMonth', 'L15'],
        ['biodata.birthDay', 'Q15'],
        ['biodata.nationality', 'Z15'],
        ['biodata.religion', 'F18'],
        ['biodata.maritalStatus', 'R18'],
        ['biodata.gender', 'AB18'],
        ['biodata.placeOfBirth', 'F21'],
        ['biodata.address', 'V21'],
        ['biodata.nickname', 'AL23'],
        ['biodata.weight', 'F26'],
        ['biodata.height', 'N26'],
        ['biodata.ageWithUnit', 'V26'],
        ['biodata.bloodType', 'AD26'],
        ['biodata.entryYear', 'AL26'],
        ['biodata.entryMonth', 'AP26'],
        ['education.0.school', 'A35'],
        ['education.0.major', 'P35'],
        ['education.0.degree', 'Z35'],
        ['education.0.graduationYear', 'AH35'],
        ['education.0.graduationMonth', 'AL35'],
        ['education.1.school', 'A38'],
        ['education.1.major', 'P38'],
        ['education.1.degree', 'Z38'],
        ['education.1.graduationYear', 'AH38'],
        ['education.1.graduationMonth', 'AL38'],
        ['education.2.school', 'A41'],
        ['education.2.major', 'P41'],
        ['education.2.degree', 'Z41'],
        ['education.2.graduationYear', 'AH41'],
        ['education.2.graduationMonth', 'AL41'],
        ['qualifications.0.name', 'A50'],
        ['qualifications.0.acquiredYear', 'P50'],
        ['qualifications.0.acquiredMonth', 'T50'],
        ['languages.japanese.name', 'AB50'],
        ['languages.japanese.score', 'AH50'],
        ['languages.japanese.acquiredYear', 'AL50'],
        ['languages.japanese.acquiredMonth', 'AP50'],
        ['qualifications.1.name', 'A54'],
        ['qualifications.1.acquiredYear', 'P54'],
        ['qualifications.1.acquiredMonth', 'T54'],
        ['languages.english.name', 'AB54'],
        ['languages.english.score', 'AH54'],
        ['languages.english.acquiredYear', 'AL54'],
        ['languages.english.acquiredMonth', 'AP54'],
        ['clinical.medicalRecord', 'M112'],
        ['clinical.seriousInjury', 'AI112'],
        ['clinical.visionRight', 'F116'],
        ['clinical.visionLeft', 'F118'],
        ['clinical.alcohol', 'W116'],
        ['clinical.smoking', 'AM116'],
        ['other.strongPoints', 'F123'],
        ['other.weakPoints', 'F126'],
        ['other.hobby', 'AB123'],
        ['other.specialSkill', 'AB126'],
        ['other.achievement1', 'H129'],
        ['other.achievement2', 'H132'],
        ['other.achievement3', 'AA129'],
        ['other.achievement4', 'AA132'],
        ['other.purpose', 'F135'],
        ['selfPromotion', 'F141'],
        ['confirmations.acquaintancesInJapan', 'S150'],
        ['confirmations.pastEntry', 'S153'],
        ['confirmations.pastEntryTimes', 'Y156'],
        ['confirmations.latestEntryFrom', 'Y159'],
        ['confirmations.latestEntryTo', 'AI159'],
        ['confirmations.coeHistory', 'S162'],
        ['confirmations.coeTimes', 'Y159'],
        ['confirmations.coeNonIssuance', 'AC159'],
    ];

    public const WORK_ROWS = [
        ['startYear' => 'E84', 'startMonth' => 'I84', 'endYear' => 'M84', 'endMonth' => 'Q84', 'description' => 'W84', 'company' => 'E79', 'status' => 'W79', 'place' => 'AJ79'],
        ['startYear' => 'E94', 'startMonth' => 'I94', 'endYear' => 'M94', 'endMonth' => 'Q94', 'description' => 'W94', 'company' => 'E89', 'status' => 'W89', 'place' => 'AJ89'],
        ['startYear' => 'E104', 'startMonth' => 'I104', 'endYear' => 'M104', 'endMonth' => 'Q104', 'description' => 'W104', 'company' => 'E99', 'status' => 'W99', 'place' => 'AJ99'],
    ];

    public const FAMILY_ROWS = [
        ['relation' => 'A64', 'name' => 'J64', 'ageWithUnit' => 'Z64', 'livingTogether' => 'AE64', 'occupation' => 'AJ64'],
        ['relation' => 'A66', 'name' => 'J66', 'ageWithUnit' => 'Z66', 'livingTogether' => 'AE66', 'occupation' => 'AJ66'],
        ['relation' => 'A68', 'name' => 'J68', 'ageWithUnit' => 'Z68', 'livingTogether' => 'AE68', 'occupation' => 'AJ68'],
        ['relation' => 'A70', 'name' => 'J70', 'ageWithUnit' => 'Z70', 'livingTogether' => 'AE70', 'occupation' => 'AJ70'],
        ['relation' => 'A72', 'name' => 'J72', 'ageWithUnit' => 'Z72', 'livingTogether' => 'AE72', 'occupation' => 'AJ72'],
        ['relation' => 'A74', 'name' => 'J74', 'ageWithUnit' => 'Z74', 'livingTogether' => 'AE74', 'occupation' => 'AJ74'],
    ];
}
