const textExample1 = 'Slow and steady wins the race'
const textExample2 = 'You can say that again'

function letterFrequency (line, symbol) {
  let result = 0
  for (const ch of line) {
    if (ch.toLowerCase() === symbol.toLowerCase()) {
      result++
    }
  }
  return result
}

function pickBetterLine (a, b, sym = 'a') {
  const scoreA = letterFrequency(a, sym)
  const scoreB = letterFrequency(b, sym)
  return scoreA >= scoreB ? a : b
}

function launchTextTool () {
  const inp1 = prompt('Введіть перший рядок:', textExample1)
  const inp2 = prompt('Введіть другий рядок:', textExample2)
  const symbol = prompt('Вкажіть букву для підрахунку:', 'a')

  const answer = pickBetterLine(inp1, inp2, symbol)
  alert(`Більше символів "${symbol}" у рядку:\n${answer}`)
}

function phoneFormatter (raw) {
  let onlyNums = raw.replace(/\D/g, '')

  if (onlyNums.startsWith('380') && onlyNums.length === 12) {
    onlyNums = '+' + onlyNums
  } else if (onlyNums.startsWith('80') && onlyNums.length === 11) {
    onlyNums = '+3' + onlyNums
  } else if (onlyNums.startsWith('0') && onlyNums.length === 10) {
    onlyNums = '+38' + onlyNums
  } else if (onlyNums.startsWith('380') && onlyNums.length === 13) {
    onlyNums = '+' + onlyNums
  } else {
    return 'Формат телефону невірний'
  }

  const opCode = onlyNums.substring(3, 6)
  const p1 = onlyNums.substring(6, 9)
  const p2 = onlyNums.substring(9, 11)
  const p3 = onlyNums.substring(11, 13)

  return `+38 (${opCode}) ${p1}-${p2}-${p3}`
}

function launchPhoneTool () {
  const phoneInput = prompt('Введіть номер телефону (+380..., 380..., 0...)')
  const formatted = phoneFormatter(phoneInput)
  alert(`Ваш номер:\n${formatted}`)
}
