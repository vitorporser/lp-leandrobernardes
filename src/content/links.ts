const WA = 'https://wa.me/5516981168664?text='

export const whatsapp = {
  geral:
    WA +
    encodeURIComponent(
      'Olá, Leandro! Vi sua página e quero conversar sobre Facilities.',
    ),
  mentoria:
    WA +
    encodeURIComponent(
      'Olá, Leandro! Vi sua página e tenho interesse na Mentoria em Facilities.',
    ),
  consultoria:
    WA +
    encodeURIComponent(
      'Olá, Leandro! Minha empresa de terceirização está em expansão e quero conversar sobre a consultoria.',
    ),
  treinamentos:
    WA +
    encodeURIComponent(
      'Olá, Leandro! Quero saber mais sobre os Treinamentos Técnicos em Facilities para a minha equipe.',
    ),
  palestras:
    WA +
    encodeURIComponent(
      'Olá, Leandro! Quero conversar sobre a palestra sobre terceirização para o meu evento.',
    ),
  cafe:
    WA +
    encodeURIComponent(
      'Olá, Leandro! Vi sua página e quero marcar um café para conversar sobre Facilities.',
    ),
} as const

export const social = {
  linkedin: 'https://www.linkedin.com/in/leandro-bernardes-a1469b195',
  instagram: 'https://www.instagram.com/leandrodosantosbernardes',
} as const

export const phone = { display: '16 98116-8664', tel: 'tel:+5516981168664' }

export type WhatsAppService = keyof typeof whatsapp
