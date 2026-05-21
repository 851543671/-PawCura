const STORAGE_KEYS = {
  privacyAgreed: 'pawcura_privacy_agreed',
  pets: 'pawcura_pets',
  currentPetId: 'pawcura_current_pet_id',
  records: 'pawcura_records',
  lastResult: 'pawcura_last_result'
}

const DISCLAIMER = '本内容仅用于宠物日常健康管理和饮食参考，不能替代执业兽医的诊断、处方或治疗。若宠物出现呼吸困难、抽搐、持续呕吐腹泻、大量出血、精神明显变差、误食高风险食物等情况，请尽快联系线下宠物医院。'

const FOOD_DISCLAIMER = '食物建议仅用于日常喂养参考。若宠物有慢病、过敏、肥胖、胰腺炎、肾病或正在治疗，请先咨询执业兽医。'

const defaultPets = [
  {
    id: 'pet_tangyuan',
    name: '汤圆',
    species: 'dog',
    speciesText: '狗狗',
    breed: '柯基',
    gender: '男孩',
    ageText: '3 岁',
    weightKg: '8.2',
    neutered: '已绝育',
    vaccineStatus: '疫苗今年已完成',
    dewormStatus: '驱虫 2 月前',
    allergyHistory: '鸡肉轻微过敏',
    avatar: '/design/images/dog-avatar.svg'
  },
  {
    id: 'pet_mili',
    name: '米粒',
    species: 'cat',
    speciesText: '猫咪',
    breed: '英短',
    gender: '女孩',
    ageText: '1 岁',
    weightKg: '4.0',
    neutered: '未绝育',
    vaccineStatus: '疫苗待补齐',
    dewormStatus: '上月已驱虫',
    allergyHistory: '暂无',
    avatar: '/design/images/cat-avatar.svg'
  }
]

const defaultRecords = [
  {
    id: 'rec_skin_1',
    petId: 'pet_tangyuan',
    type: 'skin_photo',
    typeText: '皮肤',
    title: '后腿内侧红肿初筛',
    summary: '已保存照片、症状和建议动作',
    riskLevel: 'medium',
    riskText: '中风险',
    content: '最近抓挠变多，局部发红，没有明显出血。',
    createdAt: '05-20 09:28'
  },
  {
    id: 'rec_ai_1',
    petId: 'pet_tangyuan',
    type: 'ai_chat',
    typeText: 'AI',
    title: '耳朵频繁抓挠',
    summary: '建议 24 小时内咨询医生',
    riskLevel: 'medium',
    riskText: '中风险',
    content: '有一点异味，偶尔甩头，没有明显出血。',
    createdAt: '05-18 21:16'
  },
  {
    id: 'rec_deworm_1',
    petId: 'pet_tangyuan',
    type: 'deworm',
    typeText: '驱虫',
    title: '体外驱虫记录',
    summary: '下次提醒已设为 05-27',
    riskLevel: 'low',
    riskText: '已完成',
    content: '体外驱虫已完成。',
    createdAt: '04-01 10:02'
  },
  {
    id: 'rec_weight_1',
    petId: 'pet_tangyuan',
    type: 'manual',
    typeText: '体重',
    title: '体重手动记录',
    summary: '比上次增加 0.2kg',
    riskLevel: 'low',
    riskText: '8.2kg',
    content: '本次体重 8.2kg。',
    createdAt: '03-23 19:40'
  }
]

const recommendations = [
  {
    id: 'doc_lin',
    city: '上海',
    type: 'doctor',
    name: '林医生 · 线上咨询',
    specialties: '皮肤、耳道、过敏护理',
    contact: '图文咨询入口 · 信息需自行核实',
    image: '/design/images/vet-card.svg',
    tag: '可咨询'
  },
  {
    id: 'hospital_jingan',
    city: '上海',
    type: 'hospital',
    name: '静安安心宠物医院',
    specialties: '皮肤与常规内科',
    contact: '021-8888 1200',
    address: '上海市静安区 · 到店前建议预约',
    image: '/design/images/hospital-card.svg',
    tag: '2.4km'
  }
]

function read(key, fallback) {
  const value = wx.getStorageSync(key)
  return value === '' || value === undefined || value === null ? fallback : value
}

function write(key, value) {
  wx.setStorageSync(key, value)
}

function nowLabel() {
  const date = new Date()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  return `${month}-${day} ${hour}:${minute}`
}

function createId(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`
}

function ensureSeedData() {
  if (!wx.getStorageSync(STORAGE_KEYS.pets)) {
    write(STORAGE_KEYS.pets, defaultPets)
  }
  if (!wx.getStorageSync(STORAGE_KEYS.currentPetId)) {
    write(STORAGE_KEYS.currentPetId, defaultPets[0].id)
  }
  if (!wx.getStorageSync(STORAGE_KEYS.records)) {
    write(STORAGE_KEYS.records, defaultRecords)
  }
}

function hasAgreedPrivacy() {
  return Boolean(read(STORAGE_KEYS.privacyAgreed, false))
}

function setPrivacyAgreed() {
  write(STORAGE_KEYS.privacyAgreed, true)
}

function hasStoredPets() {
  const pets = wx.getStorageSync(STORAGE_KEYS.pets)
  return Array.isArray(pets) && pets.length > 0
}

function getPets() {
  ensureSeedData()
  return read(STORAGE_KEYS.pets, defaultPets)
}

function getCurrentPet() {
  const pets = getPets()
  const currentPetId = read(STORAGE_KEYS.currentPetId, pets[0] && pets[0].id)
  return pets.find((pet) => pet.id === currentPetId) || pets[0]
}

function setCurrentPet(petId) {
  write(STORAGE_KEYS.currentPetId, petId)
}

function addPet(pet) {
  const storedPets = wx.getStorageSync(STORAGE_KEYS.pets)
  const pets = Array.isArray(storedPets) ? storedPets : []
  const nextPet = {
    ...pet,
    id: createId('pet'),
    avatar: pet.species === 'cat' ? '/design/images/cat-avatar.svg' : '/design/images/dog-avatar.svg'
  }
  write(STORAGE_KEYS.pets, [nextPet, ...pets])
  setCurrentPet(nextPet.id)
  return nextPet
}

function getRecords() {
  ensureSeedData()
  const currentPet = getCurrentPet()
  return read(STORAGE_KEYS.records, defaultRecords).filter((record) => record.petId === currentPet.id)
}

function addRecord(record) {
  const records = read(STORAGE_KEYS.records, defaultRecords)
  const pet = getCurrentPet()
  const nextRecord = {
    id: createId('rec'),
    petId: pet.id,
    createdAt: nowLabel(),
    ...record
  }
  write(STORAGE_KEYS.records, [nextRecord, ...records])
  return nextRecord
}

function getResultRecordMeta(result) {
  const map = {
    image: { type: 'skin_photo', typeText: '皮肤' },
    food: { type: 'food_check', typeText: '食品' },
    text: { type: 'ai_chat', typeText: 'AI' }
  }
  return map[result && result.inputType] || map.text
}

function saveResultRecord(result, overrides = {}) {
  if (!result) return null
  if (result.savedRecordId) {
    const existing = read(STORAGE_KEYS.records, defaultRecords).find((record) => record.id === result.savedRecordId)
    if (existing) return existing
  }

  const meta = getResultRecordMeta(result)
  const record = addRecord({
    type: meta.type,
    typeText: meta.typeText,
    title: result.question || result.title || '宠物健康建议',
    summary: result.observationWindow || result.title || '已生成宠物健康建议',
    riskLevel: result.riskLevel || 'low',
    riskText: result.riskText || '已记录',
    content: result.reasoningSummary || result.observationWindow || '',
    ...overrides
  })
  saveLastResult({
    ...result,
    savedRecordId: record.id
  })
  return record
}

function deleteRecord(recordId) {
  const records = read(STORAGE_KEYS.records, defaultRecords)
  write(STORAGE_KEYS.records, records.filter((record) => record.id !== recordId))
}

function getRiskMeta(riskLevel) {
  const map = {
    low: { text: '低风险', badgeText: '可观察', className: 'low' },
    medium: { text: '中风险', badgeText: '建议咨询', className: 'medium' },
    high: { text: '高风险', badgeText: '尽快就医', className: 'high' }
  }
  return map[riskLevel] || map.low
}

function classifyQuestion(question) {
  const text = question || ''
  if (/呼吸|抽搐|大量出血|站不稳|昏迷|中毒|巧克力|葡萄|洋葱/.test(text)) {
    return 'high'
  }
  if (/挠|红|肿|吐|腹泻|异味|分泌物|不吃|瘙痒|掉毛|结痂/.test(text)) {
    return 'medium'
  }
  return 'low'
}

function parseWeightKg(value) {
  const weight = Number(value)
  return Number.isFinite(weight) && weight > 0 ? weight : 5
}

function estimateDailyKibble(pet) {
  const weightKg = parseWeightKg(pet.weightKg)
  const rer = 70 * Math.pow(weightKg, 0.75)
  const ageText = pet.ageText || ''
  const isYoung = /月|幼|0\./.test(ageText)
  const isSenior = /老|高龄|1[0-9]/.test(ageText)
  const factor = isYoung ? 2 : isSenior ? 1.2 : pet.neutered === '已绝育' ? 1.4 : 1.6
  const calories = Math.round(rer * factor)
  const grams = Math.round(calories / 3.6)
  return {
    calories,
    min: Math.max(20, Math.round(grams * 0.9)),
    max: Math.max(30, Math.round(grams * 1.1))
  }
}

const foodProfiles = [
  {
    id: 'chicken',
    pattern: /鸡胸肉|鸡肉|鸡腿肉/,
    name: '鸡胸肉',
    fit: '猫狗通常可少量吃',
    title: '低脂高蛋白，适合少量做熟辅食',
    nutrition: ['优质蛋白', '低脂', '适口性较好'],
    benefits: '鸡胸肉脂肪较低、蛋白质较高，煮熟不加调味时，适合多数健康猫狗少量搭配主粮。',
    feedTips: ['水煮或蒸熟后撕小块。', '不加盐、油、酱料、葱姜蒜。', '先从一小口开始，观察 24 小时。'],
    avoidTips: ['有鸡肉过敏史时不建议喂。', '不要替代完整主粮。', '呕吐、腹泻或皮肤瘙痒时先暂停。']
  },
  {
    id: 'beef',
    pattern: /牛肉|牛腱|瘦牛肉/,
    name: '牛肉',
    fit: '猫狗通常可少量吃',
    title: '能补充蛋白、铁和锌，但不能替代均衡饮食',
    nutrition: ['优质蛋白', '铁', '锌'],
    benefits: '牛肉能提供蛋白质、铁和锌，可作为少量熟制辅食。增肌和骨骼健康主要取决于整体饮食、运动、年龄和健康状态，不能只靠单一食物。',
    feedTips: ['选择瘦肉，彻底煮熟。', '切小块，少量搭配主粮。', '第一次尝试先少量观察。'],
    avoidTips: ['不要喂肥肉、卤牛肉、牛肉干。', '胰腺炎、肾病或肥胖宠物先问医生。', '出现软便或呕吐应停止。']
  },
  {
    id: 'pumpkin',
    pattern: /南瓜|贝贝南瓜/,
    name: '南瓜',
    fit: '猫狗通常可少量吃',
    title: '温和膳食纤维，可少量搭配',
    nutrition: ['膳食纤维', '碳水', '少量维生素'],
    benefits: '熟南瓜能提供温和膳食纤维，少量搭配主粮时，有助于观察粪便状态。',
    feedTips: ['蒸熟压泥，不加糖和调味。', '少量搭配主粮。', '第一次喂后观察便便和食欲。'],
    avoidTips: ['腹泻或便秘持续时不要只靠食物处理。', '糖尿病、肥胖宠物先问医生。', '不要喂南瓜派、甜品或调味南瓜。']
  },
  {
    id: 'egg',
    pattern: /鸡蛋|蛋黄|蛋白/,
    name: '鸡蛋',
    fit: '猫狗可少量吃熟鸡蛋',
    title: '熟鸡蛋可少量补充蛋白和脂肪',
    nutrition: ['蛋白质', '脂肪', '卵磷脂'],
    benefits: '熟鸡蛋营养密度较高，可少量作为辅食，但热量也不低。',
    feedTips: ['必须煮熟，不喂生鸡蛋。', '小型宠物从少量蛋黄或蛋白开始。', '搭配主粮，不长期大量喂。'],
    avoidTips: ['肥胖、胰腺炎或肠胃敏感宠物先问医生。', '不要加盐、酱油或油煎。', '出现软便应暂停。']
  },
  {
    id: 'salmon',
    pattern: /三文鱼|鲑鱼|鱼肉/,
    name: '三文鱼',
    fit: '猫狗可少量吃熟制鱼肉',
    title: '熟制鱼肉可补充蛋白和脂肪酸',
    nutrition: ['蛋白质', '脂肪酸', '适口性较好'],
    benefits: '熟制三文鱼可少量作为蛋白来源，但要注意鱼刺、油脂和新鲜度。',
    feedTips: ['彻底煮熟，挑净鱼刺。', '不加盐、油和调味料。', '少量搭配主粮。'],
    avoidTips: ['不要喂生鱼、烟熏鱼或重盐鱼。', '胰腺炎、肥胖或肠胃敏感宠物先问医生。', '变质鱼肉不能喂。']
  }
]

const dangerFoods = [
  {
    pattern: /巧克力|可可/,
    name: '巧克力',
    reason: '巧克力中的可可碱和咖啡因对猫狗有中毒风险。'
  },
  {
    pattern: /葡萄|提子|葡萄干/,
    name: '葡萄',
    reason: '葡萄和葡萄干可能引发犬猫严重中毒风险，少量误食也需要重视。'
  },
  {
    pattern: /洋葱|葱|大蒜|蒜|韭菜/,
    name: '洋葱/葱蒜类',
    reason: '葱蒜类可能损伤犬猫红细胞，不建议喂食。'
  },
  {
    pattern: /木糖醇|口香糖/,
    name: '木糖醇',
    reason: '木糖醇对狗狗尤其危险，可能造成低血糖等急性风险。'
  },
  {
    pattern: /咖啡|酒|酒精/,
    name: '咖啡/酒精',
    reason: '咖啡因和酒精对宠物有明显风险，不应喂食。'
  }
]

const cautionFoods = [
  {
    pattern: /牛奶/,
    name: '牛奶',
    reason: '不少猫狗乳糖不耐，喝牛奶后可能软便、腹泻或胀气。'
  },
  {
    pattern: /骨头|鸡骨|鱼刺/,
    name: '骨头',
    reason: '骨头可能划伤消化道、卡住或造成便秘，熟骨尤其不建议喂。'
  },
  {
    pattern: /生肉|生食/,
    name: '生肉',
    reason: '生肉有寄生虫和细菌风险，家庭日常喂养不建议随意尝试。'
  },
  {
    pattern: /坚果|夏威夷果/,
    name: '坚果',
    reason: '坚果脂肪高，部分坚果对宠物有中毒风险。'
  }
]

function getFoodProfile(query) {
  return foodProfiles.find((item) => item.pattern.test(query))
}

function getFoodRisk(query) {
  const danger = dangerFoods.find((item) => item.pattern.test(query))
  if (danger) {
    return {
      level: 'high',
      matched: danger
    }
  }
  const caution = cautionFoods.find((item) => item.pattern.test(query))
  if (caution) {
    return {
      level: 'medium',
      matched: caution
    }
  }
  return {
    level: 'low',
    matched: null
  }
}

function hasFoodAllergy(pet, profile, query) {
  const allergy = pet.allergyHistory || ''
  if (!allergy || allergy === '暂无') return false
  return profile
    ? profile.pattern.test(allergy)
    : query && allergy.includes(query)
}

function buildAiResult(question) {
  const pet = getCurrentPet()
  const riskLevel = classifyQuestion(question)
  const risk = getRiskMeta(riskLevel)
  const isHigh = riskLevel === 'high'
  const isMedium = riskLevel === 'medium'
  const possibleDirections = isHigh
    ? ['可能存在急性或快速恶化风险，需要尽快由医生判断。', '请重点记录出现时间、持续多久、是否伴随精神变差。']
    : isMedium
      ? ['可能与局部刺激、炎症、过敏或寄生虫相关。', '如果出现疼痛、出血、精神变差或症状扩大，需要尽快咨询医生。']
      : ['暂未看到明显紧急信号，更像日常护理或短期观察问题。', '仍建议持续记录食欲、精神、排便和症状变化。']

  const suggestedActions = isHigh
    ? ['尽快联系线下宠物医院或执业兽医。', '不要自行用处方药、催吐或按偏方处理。', '带上宠物档案、症状时间线和照片给医生查看。']
    : isMedium
      ? ['先避免自行用处方类药物。', '记录症状频率、颜色、气味、持续时间和是否加重。', '建议 24 小时内咨询执业兽医。']
      : ['继续观察 24-48 小时。', '保持饮食、饮水和作息稳定。', '如果症状持续或加重，再咨询医生。']

  return {
    id: createId('ai'),
    inputType: 'text',
    petName: pet.name,
    question,
    riskLevel,
    riskText: risk.text,
    badgeText: risk.badgeText,
    className: risk.className,
    title: `${risk.text}${isHigh ? '，请尽快就医' : isMedium ? '，需要留意加重' : '，可先观察'}`,
    reasoningSummary: `已结合${pet.name}的年龄、体重、过敏史和你的描述做初步风险分级。`,
    possibleDirections,
    suggestedActions,
    observationWindow: isHigh ? '建议立即联系线下宠物医院。' : isMedium ? '建议 24 小时内获得医生意见。' : '建议观察 24-48 小时。',
    shouldSeeVet: isHigh || isMedium,
    disclaimer: DISCLAIMER
  }
}

function buildFoodResult(foodName) {
  const query = foodName || '鸡胸肉'
  const pet = getCurrentPet()
  const riskCheck = getFoodRisk(query)
  const profile = getFoodProfile(query)
  const allergic = hasFoodAllergy(pet, profile, query)
  const amount = estimateDailyKibble(pet)
  const asksAmount = /狗粮|猫粮|每天|多少|喂.*克|吃.*克/.test(query)
  const riskLevel = asksAmount ? 'low' : allergic ? 'medium' : profile ? riskCheck.level : riskCheck.level === 'low' ? 'medium' : riskCheck.level
  const risk = getRiskMeta(riskLevel)
  const highRisk = riskLevel === 'high'
  const feedingAmountText = `${pet.name}体重 ${pet.weightKg}kg，按普通成年${pet.speciesText}估算，每日干粮约 ${amount.min}-${amount.max}g，可分 2 餐喂。`
  const unknownFoodText = `暂不能确认“${query}”是否适合${pet.speciesText}。先不要喂，或把配料表发给兽医/营养顾问确认。`
  const cautionReason = riskCheck.matched && riskCheck.matched.reason
  const canEatText = asksAmount
    ? '可以先按体重估算主粮量'
    : highRisk
      ? '不建议喂食'
      : allergic
        ? `不建议给${pet.name}喂`
        : profile
          ? profile.fit
          : '暂不能确认安全'
  const title = highRisk
    ? `${riskCheck.matched.name}不建议喂食`
    : asksAmount
      ? '已按宠物档案估算主粮量'
      : allergic
        ? `${pet.name}有相关过敏史，先不要喂`
        : profile
          ? profile.title
          : '暂不能确认安全，建议先不要喂'
  const whyText = asksAmount
    ? feedingAmountText
    : highRisk
      ? cautionReason
      : allergic
        ? `${pet.name}的档案里记录了“${pet.allergyHistory}”，这类食物需要优先避开。`
        : profile
          ? profile.benefits
          : unknownFoodText
  const feedTips = asksAmount
    ? [`先按每日 ${amount.min}-${amount.max}g 作为起点。`, '分 2 餐喂，连续 1-2 周观察体重、便便和精神。', '包装建议量应优先参考，再结合体态微调。']
    : highRisk
      ? ['不要继续喂食。', '不要自行催吐或用偏方处理。', '保存误食时间、重量、宠物体重，尽快咨询医生。']
      : allergic
        ? ['先暂停这类食物。', '选择不过敏的蛋白来源时，从少量开始观察。', '如果已经吃了并出现瘙痒、呕吐或腹泻，请咨询医生。']
        : profile
          ? profile.feedTips
          : ['先不要喂不确定配料的食物。', '确认是否含盐、糖、油、香辛料、葱蒜、木糖醇。', '如需尝试，先咨询医生或选择明确安全的宠物食品。']
  const avoidTips = asksAmount
    ? ['幼宠、孕期、慢病或肥胖宠物不要只按公式喂。', '体重连续变化或便便异常时需要重新评估。']
    : highRisk
      ? ['不要等待明显症状再处理。', '不要自行催吐。', '不要继续喂同类食物。']
      : allergic
        ? ['不要用“少量试试”测试过敏。', '不要把过敏食物混在主粮或零食里。']
        : profile
          ? profile.avoidTips
          : ['不要喂含复杂配料的人类加工食品。', '不要把未知食物当作奖励零食。']

  return {
    id: createId('food'),
    inputType: 'food',
    petName: pet.name,
    question: asksAmount ? `${pet.name}每天应该吃多少主粮？` : `${pet.speciesText}适合吃${query}吗？`,
    riskLevel,
    riskText: risk.text,
    badgeText: risk.badgeText,
    className: risk.className,
    title,
    canEatText,
    nutritionTags: profile ? profile.nutrition : asksAmount ? ['体重估算', '主粮参考'] : ['需要确认配料'],
    whyText,
    feedTips,
    avoidTips,
    reasoningSummary: asksAmount ? feedingAmountText : whyText,
    possibleDirections: highRisk
      ? [`${query}对${pet.speciesText}有明显风险，不建议喂食。`, '如果已经误食，应尽快联系宠物医院，并说明重量、种类和误食时间。']
      : asksAmount
        ? [feedingAmountText, '不同品牌狗粮热量密度不同，包装建议量应优先参考，再结合体态微调。']
        : [whyText, allergic ? '有过敏史时不要用少量试喂。' : '如果有慢病、过敏或正在治疗，建议先问医生。'],
    suggestedActions: feedTips,
    observationWindow: highRisk ? '误食后建议尽快联系医生。' : allergic ? '若已经吃了，建议观察 24 小时内是否有瘙痒、呕吐或腹泻。' : '建议观察 24 小时内是否有异常。',
    shouldSeeVet: highRisk || allergic,
    feedingAmountText: asksAmount ? feedingAmountText : '',
    disclaimer: FOOD_DISCLAIMER
  }
}

function buildSkinResult(options) {
  const pet = getCurrentPet()
  const symptoms = options.symptoms || []
  const riskySymptoms = symptoms.filter((name) => ['红肿', '渗出', '结痂', '掉毛'].includes(name))
  const riskLevel = riskySymptoms.length >= 2 ? 'medium' : 'low'
  const risk = getRiskMeta(riskLevel)
  return {
    id: createId('skin'),
    inputType: 'image',
    petName: pet.name,
    question: `${pet.name}${options.location || '局部皮肤'}照片参考`,
    riskLevel,
    riskText: risk.text,
    badgeText: risk.badgeText,
    className: risk.className,
    title: riskLevel === 'medium' ? '中风险，建议咨询皮肤方向医生' : '低风险，可先护理观察',
    reasoningSummary: `已结合图片、${symptoms.join('、') || '未选择明显症状'}、持续时间和部位做初步判断。`,
    possibleDirections: [
      '可能与局部摩擦、过敏刺激、真菌或细菌感染方向有关。',
      '图片初筛不能替代伍德灯、刮片或医生触诊。'
    ],
    suggestedActions: [
      '保持患处干燥，避免反复舔咬和抓挠。',
      '不要自行涂抹人用药或处方药。',
      '如果范围扩大、渗出、明显疼痛或精神变差，请尽快就医。'
    ],
    observationWindow: riskLevel === 'medium' ? '建议 24-48 小时内咨询医生。' : '建议观察 24-48 小时。',
    shouldSeeVet: riskLevel === 'medium',
    image: options.image || '/design/images/skin-sample.svg',
    disclaimer: DISCLAIMER
  }
}

function saveLastResult(result) {
  write(STORAGE_KEYS.lastResult, result)
}

function getLastResult() {
  return read(STORAGE_KEYS.lastResult, null)
}

function getRecommendations() {
  return recommendations
}

module.exports = {
  DISCLAIMER,
  ensureSeedData,
  hasAgreedPrivacy,
  setPrivacyAgreed,
  hasStoredPets,
  getPets,
  getCurrentPet,
  setCurrentPet,
  addPet,
  getRecords,
  addRecord,
  getResultRecordMeta,
  saveResultRecord,
  deleteRecord,
  buildAiResult,
  buildFoodResult,
  buildSkinResult,
  saveLastResult,
  getLastResult,
  getRecommendations
}
