/* Combines all English word bank parts into one Set. */
const englishWordBank = new Set([
    ...englishWordsPart1,
    ...englishWordsPart2,
    ...englishWordsPart3,
    ...englishWordsPart4,
    ...englishWordsPart5,
    ...englishWordsPart6
]);

function isNormalEnglishWord(word) {
    return englishWordBank.has(word.toUpperCase());
}
