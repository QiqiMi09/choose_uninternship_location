import { questions } from '../data/questions.js'

/** optionIndex: 0–4 → [field, hq] for a field-keyed item */
const FIELD_SCORES = [
  [0, 10],
  [2.5, 7.5],
  [5, 5],
  [7.5, 2.5],
  [10, 0],
]

/** optionIndex: 0–4 → [field, hq] for an hq-keyed item */
const HQ_SCORES = [
  [10, 0],
  [7.5, 2.5],
  [5, 5],
  [2.5, 7.5],
  [0, 10],
]

/**
 * @param {number[]} answers - length 10, each 0–4
 * @returns {{ fieldPercent: number, hqPercent: number, fieldSum: number, hqSum: number }}
 */
export function calculateResult(answers) {
  if (answers.length !== questions.length) {
    throw new Error(`需要 ${questions.length} 道题的答案`)
  }

  let fieldSum = 0
  let hqSum = 0

  questions.forEach((q, i) => {
    const optionIndex = answers[i]
    if (optionIndex < 0 || optionIndex > 4) {
      throw new Error(`第 ${i + 1} 题答案无效`)
    }
    const table = q.pole === 'field' ? FIELD_SCORES : HQ_SCORES
    const [field, hq] = table[optionIndex]
    fieldSum += field
    hqSum += hq
  })

  const total = fieldSum + hqSum
  const hqPercent = Math.round((hqSum / total) * 100)
  const fieldPercent = 100 - hqPercent

  return { fieldPercent, hqPercent, fieldSum, hqSum }
}

/**
 * @param {number} hqPercent
 * @returns {{ title: string, body: string, hint: string }}
 */
export function getInterpretation(hqPercent) {
  if (hqPercent >= 60) {
    return {
      title: '你更接近总部一侧',
      body: '工作方式与生活预期更贴近总部：分工细、全球议题、流程与多元文化环境。',
      hint: '本申请季可优先主投总部岗位，地办作为备选。',
    }
  }
  if (hqPercent >= 52) {
    return {
      title: '你略偏总部',
      body: '总部特征略多一些，但地办并非不合适。',
      hint: '建议两边都申，投递时总部优先、地办作 backup。',
    }
  }
  if (hqPercent >= 48) {
    return {
      title: '两边接近均衡',
      body: '总部与地办特征接近，没有明显单极。',
      hint: '适合双线投递，结合对照表里的生活成本、语言与产出类型做最终决定。',
    }
  }
  if (hqPercent >= 41) {
    return {
      title: '你略偏地办',
      body: '地办特征略多一些，但总部仍可尝试。',
      hint: '建议两边都申，投递时地办优先、总部作 backup。',
    }
  }
  return {
    title: '你更接近地办一侧',
    body: '工作方式与生活预期更贴近地办：小团队、全链路、本地议题、产出更可见。',
    hint: '本申请季可优先主投地区/国别办公室，总部作为备选。',
  }
}

export const RESULT_STORAGE_KEY = 'choose-uninternship-location-result'
